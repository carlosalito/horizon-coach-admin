import { container } from '@horizon/core/di/container';
import { dashboardDataSourceToken } from '@horizon/dashboard/data/data_sources/dashboard_data_source';
import { DashboardDataSourceImpl } from '@horizon/dashboard/data/data_sources/dashboard_data_source_impl';
import { DashboardRepositoryImpl } from '@horizon/dashboard/data/repositories/dashboard_repository_impl';
import { dashboardRepositoryToken } from '@horizon/dashboard/domain/repositories/dashboard_repository';
import { GetDashboardUseCase } from '@horizon/dashboard/domain/use-cases/get_dashboard_use_case';

export function registerDashboardDependencies(): void {
  container.register(dashboardDataSourceToken, DashboardDataSourceImpl);
  container.register(dashboardRepositoryToken, DashboardRepositoryImpl);
  container.register(GetDashboardUseCase, GetDashboardUseCase);
}
