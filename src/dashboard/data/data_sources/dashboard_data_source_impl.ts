import { ApiClient } from '@horizon/core/api/api_client';
import { AppExceptions } from '@horizon/core/domain/entities/error/app_exceptions';
import { ServiceError } from '@horizon/core/domain/entities/error/service_error';
import { DashboardDataSource } from '@horizon/dashboard/data/data_sources/dashboard_data_source';
import { DashboardEntity } from '@horizon/dashboard/domain/entities/dashboard_entity';
import { inject, injectable } from 'tsyringe';

const DASHBOARD_ERROR_ORIGIN = 'dashboard_error';

@injectable()
export class DashboardDataSourceImpl extends DashboardDataSource {
  constructor(@inject(ApiClient) private readonly api: ApiClient) {
    super();
  }

  async getDashboard(): Promise<DashboardEntity> {
    try {
      const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

      if (apiBaseUrl) {
        const response = await this.api.get<Record<string, unknown>>('/dashboard');
        return DashboardEntity.fromJson(response);
      }

      // Local simulation until VITE_API_BASE_URL is configured.
      await new Promise((resolve) => setTimeout(resolve, 300));

      return DashboardEntity.fromJson({
        userName: 'Carlos Alito',
      });
    } catch (error) {
      if (error instanceof ServiceError) {
        throw error;
      }

      console.error('[DashboardDataSourceImpl.getDashboard]', error);

      throw new ServiceError({
        origin: DASHBOARD_ERROR_ORIGIN,
        message: AppExceptions.dashboardLoadFailed,
        statusCode: 500,
        error,
      });
    }
  }
}
