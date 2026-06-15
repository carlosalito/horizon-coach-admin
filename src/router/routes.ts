import type { RouteRecordRaw } from 'vue-router';
import { athleteRoutes } from '@horizon/athlete/presentation/routes';
import { coachRoutes } from '@horizon/coach/presentation/routes';
import { dashboardRoutes } from '@horizon/dashboard/presentation/routes';
import { hubRoutes } from '@horizon/hub/presentation/routes';
import { tenantRoutes } from '@horizon/tenant/presentation/routes';

const routes: RouteRecordRaw[] = [
  ...tenantRoutes,
  ...dashboardRoutes,
  ...athleteRoutes,
  ...coachRoutes,
  ...hubRoutes,

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
