import { BaseEntity } from '@horizon/core/domain/base_entity';

export class UserTeamSummaryEntity extends BaseEntity {
  activeCount = 0;
  inactiveCount = 0;
  newEnrollmentsThisMonth = 0;
  growthPercentage = 0;

  constructor(data?: Partial<UserTeamSummaryEntity>) {
    super();
    Object.assign(this, data);
  }

  static fromJson(json: Record<string, unknown>): UserTeamSummaryEntity {
    return new UserTeamSummaryEntity({
      activeCount: (json['active_count'] as number | undefined) ?? (json['activeCount'] as number | undefined) ?? 0,
      inactiveCount: (json['inactive_count'] as number | undefined) ?? (json['inactiveCount'] as number | undefined) ?? 0,
      newEnrollmentsThisMonth:
        (json['new_enrollments_this_month'] as number | undefined) ??
        (json['newEnrollmentsThisMonth'] as number | undefined) ??
        0,
      growthPercentage:
        (json['growth_percentage'] as number | undefined) ??
        (json['growthPercentage'] as number | undefined) ??
        0,
    });
  }

  getTotalCount(): number {
    return this.activeCount + this.inactiveCount;
  }

  getActivePercentage(): number {
    const total = this.getTotalCount();

    if (total === 0) {
      return 0;
    }

    return Math.round((this.activeCount / total) * 100);
  }

  getInactivePercentage(): number {
    const total = this.getTotalCount();

    if (total === 0) {
      return 0;
    }

    return Math.round((this.inactiveCount / total) * 100);
  }
}
