import type { DashboardEntity } from '@horizon/dashboard/domain/entities/dashboard_entity';

export const dashboardDataSourceToken = Symbol('DashboardDataSource');

export abstract class DashboardDataSource {
  abstract getDashboard(): Promise<DashboardEntity>;
}
