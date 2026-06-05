import { rethrowAsServiceError } from '@horizon/core/domain/entities/error/rethrow_as_service_error';
import {
  tenantDataSourceToken,
  type TenantDataSource,
} from '@horizon/tenant/data/data-sources/tenant_data_source';
import type { TenantEntity } from '@horizon/tenant/domain/entities/tenant_entity';
import { TenantRepository } from '@horizon/tenant/domain/repositories/tenant_repository';
import { inject, injectable } from 'tsyringe';

const TENANT_ERROR_ORIGIN = 'tenant_error';

@injectable()
export class TenantRepositoryImpl extends TenantRepository {
  constructor(@inject(tenantDataSourceToken) private readonly dataSource: TenantDataSource) {
    super();
  }

  async create(tenant: TenantEntity): Promise<TenantEntity> {
    try {
      return await this.dataSource.create(tenant);
    } catch (error) {
      rethrowAsServiceError({ origin: TENANT_ERROR_ORIGIN, error });
    }
  }
}
