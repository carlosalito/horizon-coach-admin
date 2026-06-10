import { container } from '@horizon/core/di/container';
import { tenantDataSourceToken } from '@horizon/tenant/data/data_sources/tenant_data_source';
import { TenantDataSourceImpl } from '@horizon/tenant/data/data_sources/tenant_data_source_impl';
import { TenantRepositoryImpl } from '@horizon/tenant/data/repositories/tenant_repository_impl';
import { tenantRepositoryToken } from '@horizon/tenant/domain/repositories/tenant_repository';
import { CreateTenantUseCase } from '@horizon/tenant/domain/use-cases/create_tenant_use_case';

export function registerTenantDependencies(): void {
  container.register(tenantDataSourceToken, TenantDataSourceImpl);
  container.register(tenantRepositoryToken, TenantRepositoryImpl);
  container.register(CreateTenantUseCase, CreateTenantUseCase);
}
