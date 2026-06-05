import type { TenantEntity } from '@horizon/tenant/domain/entities/tenant_entity';

export const tenantRepositoryToken = Symbol('TenantRepository');

export abstract class TenantRepository {
  abstract create(tenant: TenantEntity): Promise<TenantEntity>;
}
