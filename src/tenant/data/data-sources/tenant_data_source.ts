import type { TenantEntity } from '@horizon/tenant/domain/entities/tenant_entity';

export const tenantDataSourceToken = Symbol('TenantDataSource');

export abstract class TenantDataSource {
  abstract create(tenant: TenantEntity): Promise<TenantEntity>;
}
