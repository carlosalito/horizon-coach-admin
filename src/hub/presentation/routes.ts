import type { RouteRecordRaw } from 'vue-router';

export const hubRoutes: RouteRecordRaw[] = [
  {
    path: '/hubs',
    component: () => import('layouts/AuthenticatedLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'hubs',
        component: () => import('@horizon/hub/presentation/pages/HubsPage.vue'),
      },
    ],
  },
];
