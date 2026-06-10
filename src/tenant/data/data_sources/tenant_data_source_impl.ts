import { ApiClient } from '@horizon/core/api/api_client';
import { AppExceptions } from '@horizon/core/domain/entities/error/app_exceptions';
import { ServiceError } from '@horizon/core/domain/entities/error/service_error';
import { TenantDataSource } from '@horizon/tenant/data/data_sources/tenant_data_source';
import { TenantEntity } from '@horizon/tenant/domain/entities/tenant_entity';
import { inject, injectable } from 'tsyringe';

const TENANT_ERROR_ORIGIN = 'tenant_error';

@injectable()
export class TenantDataSourceImpl extends TenantDataSource {
  constructor(@inject(ApiClient) private readonly api: ApiClient) {
    super();
  }

  async create(tenant: TenantEntity): Promise<TenantEntity> {
    try {
      const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

      if (apiBaseUrl) {
        const response = await this.api.post<Record<string, unknown>>('/tenants', {
          companyName: tenant.companyName,
          adminName: tenant.adminName,
          whatsapp: tenant.whatsapp,
          email: tenant.email,
          password: tenant.password,
        });

        return TenantEntity.fromJson(response);
      }

      // Local simulation until VITE_API_BASE_URL is configured.
      await new Promise((resolve) => setTimeout(resolve, 1500));

      return TenantEntity.fromJson({
        id: crypto.randomUUID(),
        companyName: tenant.companyName,
        adminName: tenant.adminName,
        whatsapp: tenant.whatsapp,
        email: tenant.email,
      });
    } catch (error) {
      if (error instanceof ServiceError) {
        throw error;
      }

      console.error('[TenantDataSourceImpl.create]', error);

      throw new ServiceError({
        origin: TENANT_ERROR_ORIGIN,
        message: AppExceptions.tenantCreateFailed,
        statusCode: 500,
        error,
      });
    }
  }
}
