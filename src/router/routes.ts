import type { RouteRecordRaw } from 'vue-router';
import { dashboardRoutes } from '@horizon/dashboard/presentation/routes';
import { tenantRoutes } from '@horizon/tenant/presentation/routes';

const routes: RouteRecordRaw[] = [
  ...tenantRoutes,
  ...dashboardRoutes,

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
