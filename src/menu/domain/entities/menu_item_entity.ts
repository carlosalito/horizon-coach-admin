import { BaseEntity } from '@horizon/core/domain/base_entity';

type MenuItemEntityData = {
  labelKey: string;
  icon?: string;
  route?: string;
  name?: string;
  permissions?: string[];
  children?: MenuItemEntity[];
};

export class MenuItemEntity extends BaseEntity {
  labelKey: string;
  icon?: string;
  route?: string;
  name?: string;
  permissions?: string[];
  children?: MenuItemEntity[];

  constructor(data: MenuItemEntityData) {
    super();
    this.labelKey = data.labelKey;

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

    if (data.children !== undefined) {
      this.children = data.children;
    }
  }

  static fromJson(json: Record<string, unknown>): MenuItemEntity {
    const data: MenuItemEntityData = {
      labelKey: (json['labelKey'] as string | undefined) ?? '',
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

    if (Array.isArray(json['children'])) {
      data.children = json['children'].map((child) =>
        MenuItemEntity.fromJson(child as Record<string, unknown>),
      );
    }

    return new MenuItemEntity(data);
  }

  static authenticatedItems(): MenuItemEntity[] {
    return [
      new MenuItemEntity({
        labelKey: 'navigation.menu.dashboard',
        icon: 'dashboard',
        route: '/dashboard',
      }),
      new MenuItemEntity({
        labelKey: 'navigation.menu.athletes',
        icon: 'users',
        route: '/athletes',
      }),
      new MenuItemEntity({
        labelKey: 'navigation.menu.coaches',
        icon: 'coaching',
        route: '/coaches',
      }),
      new MenuItemEntity({
        labelKey: 'navigation.menu.hubs',
        icon: 'building',
        route: '/hubs',
      }),
      new MenuItemEntity({
        labelKey: 'navigation.menu.workouts',
        icon: 'fitness_center',
        children: [
          new MenuItemEntity({
            labelKey: 'navigation.menu.workoutsLibrary',
            route: '/workouts/library',
          }),
        ],
      }),
    ];
  }

  static filterByPermissions(
    items: MenuItemEntity[],
    userPermissions: string[],
  ): MenuItemEntity[] {
    const filtered: MenuItemEntity[] = [];

    for (const item of items) {
      if (!item.isVisibleFor(userPermissions)) {
        continue;
      }

      const children = item.children
        ? MenuItemEntity.filterByPermissions(item.children, userPermissions)
        : undefined;

      if (children && children.length === 0 && !item.route) {
        continue;
      }

      filtered.push(item.withChildren(children));
    }

    return filtered;
  }

  isVisibleFor(userPermissions: string[]): boolean {
    if (!this.permissions?.length) {
      return true;
    }

    return this.permissions.some((permission) => userPermissions.includes(permission));
  }

  withChildren(children?: MenuItemEntity[]): MenuItemEntity {
    const data: MenuItemEntityData = {
      labelKey: this.labelKey,
    };

    if (this.icon !== undefined) {
      data.icon = this.icon;
    }

    if (this.route !== undefined) {
      data.route = this.route;
    }

    if (this.name !== undefined) {
      data.name = this.name;
    }

    if (this.permissions !== undefined) {
      data.permissions = this.permissions;
    }

    if (children !== undefined) {
      data.children = children;
    }

    return new MenuItemEntity(data);
  }
}
