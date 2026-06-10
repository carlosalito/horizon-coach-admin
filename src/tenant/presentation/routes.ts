import type { RouteRecordRaw } from 'vue-router';

export const tenantRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('layouts/AuthLayout.vue'),
    children: [
      {
        path: '',
        name: 'create-tenant',
        component: () => import('@horizon/tenant/presentation/pages/CreateTenantPage.vue'),
      },
      {
        path: 'onboarding/focus',
        name: 'onboarding-focus',
        component: () => import('@horizon/tenant/presentation/pages/FocusAssessmentPage.vue'),
      },
      {
        path: 'onboarding/invite',
        name: 'onboarding-invite',
        component: () => import('@horizon/tenant/presentation/pages/InviteFirstAthletePage.vue'),
      },
      {
        path: 'login',
        name: 'login',
        component: () => import('pages/auth/LoginPage.vue'),
      },
    ],
  },
  {
    path: '/auth/create-tenant',
    redirect: { name: 'create-tenant' },
  },
];
