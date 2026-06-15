import type { RouteRecordRaw } from 'vue-router';

export const athleteRoutes: RouteRecordRaw[] = [
  {
    path: '/athletes',
    component: () => import('layouts/AuthenticatedLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'athletes',
        component: () => import('@horizon/athlete/presentation/pages/AthletesPage.vue'),
      },
    ],
  },
];
