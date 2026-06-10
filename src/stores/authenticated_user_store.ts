import { acceptHMRUpdate, defineStore } from 'pinia';
import { container } from '@horizon/core/di/container';
import type { MenuItemEntity } from '@horizon/menu/domain/entities/menu_item_entity';
import type { UserMenuItemEntity } from '@horizon/menu/domain/entities/user_menu_item_entity';
import { GetAuthenticatedMenuUseCase } from '@horizon/menu/domain/use-cases/get_authenticated_menu_use_case';

export type AuthenticatedUserState = {
  name: string;
  planLabelKey: string;
  avatarUrl?: string;
  permissions: string[];
};

export const useAuthenticatedUserStore = defineStore('authenticatedUser', {
  state: (): AuthenticatedUserState => ({
    name: 'Carlos Alito',
    planLabelKey: 'navigation.userMenu.planTrial',
    permissions: [],
  }),

  getters: {
    user: (state): AuthenticatedUserState => {
      const user: AuthenticatedUserState = {
        name: state.name,
        planLabelKey: state.planLabelKey,
        permissions: state.permissions,
      };

      if (state.avatarUrl !== undefined) {
        user.avatarUrl = state.avatarUrl;
      }

      return user;
    },

    userInitials: (state): string => {
      const parts = state.name.trim().split(/\s+/).filter(Boolean);

      if (parts.length === 0) {
        return '?';
      }

      if (parts.length === 1) {
        return parts[0]!.slice(0, 2).toUpperCase();
      }

      return `${parts[0]![0] ?? ''}${parts[parts.length - 1]![0] ?? ''}`.toUpperCase();
    },

    menuItems(): MenuItemEntity[] {
      return container.resolve(GetAuthenticatedMenuUseCase).call({
        userPermissions: this.permissions,
      }).menuItems;
    },

    userMenuItems(): UserMenuItemEntity[] {
      return container.resolve(GetAuthenticatedMenuUseCase).call({
        userPermissions: this.permissions,
      }).userMenuItems;
    },
  },

  actions: {
    setUser(user: Partial<AuthenticatedUserState>): void {
      if (user.name !== undefined) {
        this.name = user.name;
      }

      if (user.planLabelKey !== undefined) {
        this.planLabelKey = user.planLabelKey;
      }

      if (user.avatarUrl !== undefined) {
        this.avatarUrl = user.avatarUrl;
      }

      if (user.permissions !== undefined) {
        this.permissions = user.permissions;
      }
    },

    clearUser(): void {
      this.name = '';
      this.planLabelKey = '';
      this.permissions = [];
      delete this.avatarUrl;
    },
  },
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useAuthenticatedUserStore, import.meta.hot));
}
