import type { RouteRecordRaw } from 'vue-router';

export const coachRoutes: RouteRecordRaw[] = [
  {
    path: '/coaches',
    component: () => import('layouts/AuthenticatedLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'coaches',
        component: () => import('@horizon/coach/presentation/pages/CoachesPage.vue'),
      },
    ],
  },
];
