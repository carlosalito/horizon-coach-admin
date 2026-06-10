import type { DashboardEntity } from '@horizon/dashboard/domain/entities/dashboard_entity';

export const dashboardRepositoryToken = Symbol('DashboardRepository');

export abstract class DashboardRepository {
  abstract getDashboard(): Promise<DashboardEntity>;
}
