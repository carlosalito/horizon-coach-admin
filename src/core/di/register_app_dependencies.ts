import { registerUserDependencies } from '@horizon/user/di/register_user_dependencies';
import { registerCoreDependencies } from '@horizon/core/di/register_core_dependencies';
import { registerDashboardDependencies } from '@horizon/dashboard/di/register_dashboard_dependencies';
import { registerMenuDependencies } from '@horizon/menu/di/register_menu_dependencies';
import { registerTenantDependencies } from '@horizon/tenant/di/register_tenant_dependencies';

export function registerAppDependencies(): void {
  registerCoreDependencies();
  registerDashboardDependencies();
  registerMenuDependencies();
  registerTenantDependencies();
  registerUserDependencies();
}
