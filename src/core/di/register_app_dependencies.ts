import { registerCoreDependencies } from '@horizon/core/di/register_core_dependencies';
import { registerTenantDependencies } from '@horizon/tenant/di/register_tenant_dependencies';

export function registerAppDependencies(): void {
  registerCoreDependencies();
  registerTenantDependencies();
}
