import { BaseEntity } from '@horizon/core/domain/base_entity';

export enum UserMenuAction {
  profile = 'profile',
  settings = 'settings',
  language = 'language',
  theme = 'theme',
  logout = 'logout',
}

type UserMenuItemEntityData = {
  labelKey: string;
  action: UserMenuAction;
  icon?: string;
  route?: string;
  name?: string;
  permissions?: string[];
};

export class UserMenuItemEntity extends BaseEntity {
  labelKey: string;
  action: UserMenuAction;
  icon?: string;
  route?: string;
  name?: string;
  permissions?: string[];

  constructor(data: UserMenuItemEntityData) {
    super();
    this.labelKey = data.labelKey;
    this.action = data.action;

    if (data.icon !== undefined) {
      this.icon = data.icon;
    }

    if (data.route !== undefined) {
      this.route = data.route;
    }

    if (data.name !== undefined) {
      this.name = data.name;
    }

    if (data.permissions !== undefined) {
      this.permissions = data.permissions;
    }
  }

  static fromJson(json: Record<string, unknown>): UserMenuItemEntity {
    const data: UserMenuItemEntityData = {
      labelKey: (json['labelKey'] as string | undefined) ?? '',
      action: (json['action'] as UserMenuAction | undefined) ?? UserMenuAction.profile,
    };

    if (json['icon'] !== undefined) {
      data.icon = json['icon'] as string;
    }

    if (json['route'] !== undefined) {
      data.route = json['route'] as string;
    }

    if (json['name'] !== undefined) {
      data.name = json['name'] as string;
    }

    if (Array.isArray(json['permissions'])) {
      data.permissions = json['permissions'] as string[];
    }

    return new UserMenuItemEntity(data);
  }

  static authenticatedItems(): UserMenuItemEntity[] {
    return [
      new UserMenuItemEntity({
        labelKey: 'navigation.userMenu.profile',
        action: UserMenuAction.profile,
        icon: 'person',
        route: '/profile',
      }),
      new UserMenuItemEntity({
        labelKey: 'navigation.userMenu.settings',
        action: UserMenuAction.settings,
        icon: 'settings',
        route: '/settings',
      }),
      new UserMenuItemEntity({
        labelKey: 'navigation.userMenu.language',
        action: UserMenuAction.language,
        icon: 'language',
      }),
      new UserMenuItemEntity({
        labelKey: 'navigation.userMenu.theme',
        action: UserMenuAction.theme,
        icon: 'palette',
      }),
      new UserMenuItemEntity({
        labelKey: 'navigation.userMenu.logout',
        action: UserMenuAction.logout,
        icon: 'logout',
      }),
    ];
  }

  static filterByPermissions(
    items: UserMenuItemEntity[],
    userPermissions: string[],
  ): UserMenuItemEntity[] {
    return items.filter((item) => item.isVisibleFor(userPermissions));
  }

  isVisibleFor(userPermissions: string[]): boolean {
    if (!this.permissions?.length) {
      return true;
    }

    return this.permissions.some((permission) => userPermissions.includes(permission));
  }
}
