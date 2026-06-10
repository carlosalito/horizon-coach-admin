import { rethrowAsServiceError } from '@horizon/core/domain/entities/error/rethrow_as_service_error';
import {
  dashboardDataSourceToken,
  type DashboardDataSource,
} from '@horizon/dashboard/data/data_sources/dashboard_data_source';
import type { DashboardEntity } from '@horizon/dashboard/domain/entities/dashboard_entity';
import { DashboardRepository } from '@horizon/dashboard/domain/repositories/dashboard_repository';
import { inject, injectable } from 'tsyringe';

const DASHBOARD_ERROR_ORIGIN = 'dashboard_error';

@injectable()
export class DashboardRepositoryImpl extends DashboardRepository {
  constructor(@inject(dashboardDataSourceToken) private readonly dataSource: DashboardDataSource) {
    super();
  }

  async getDashboard(): Promise<DashboardEntity> {
    try {
      return await this.dataSource.getDashboard();
    } catch (error) {
      rethrowAsServiceError({ origin: DASHBOARD_ERROR_ORIGIN, error });
    }
  }
}
