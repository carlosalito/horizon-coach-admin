import { BaseEntity } from '@horizon/core/domain/base_entity';

type DashboardEntityData = {
  userName: string;
};

export class DashboardEntity extends BaseEntity {
  userName: string;

  constructor(data: DashboardEntityData) {
    super();
    this.userName = data.userName;
  }

  static fromJson(json: Record<string, unknown>): DashboardEntity {
    const user = json['user'];

    const userName =
      (json['userName'] as string | undefined) ??
      (user && typeof user === 'object'
        ? ((user as Record<string, unknown>)['name'] as string | undefined)
        : undefined) ??
      '';

    return new DashboardEntity({ userName });
  }
}
