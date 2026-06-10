import { computed, ref } from 'vue';
import { useQuasar } from 'quasar';
import { translate } from '@horizon/i18n/presentation/translation';
import { AppExceptions } from '@horizon/core/domain/entities/error/app_exceptions';
import { ServiceError } from '@horizon/core/domain/entities/error/service_error';
import { container } from '@horizon/core/di/container';
import type { DashboardEntity } from '@horizon/dashboard/domain/entities/dashboard_entity';
import { GetDashboardUseCase } from '@horizon/dashboard/domain/use-cases/get_dashboard_use_case';

export function useDashboard() {
  const $q = useQuasar();
  const loading = ref(false);
  const dashboard = ref<DashboardEntity | null>(null);
  const getDashboardUseCase = container.resolve(GetDashboardUseCase);

  const welcomeTitle = computed(() => {
    if (!dashboard.value) {
      return '';
    }

    return translate('dashboard.welcome', { name: dashboard.value.userName });
  });

  async function load(): Promise<void> {
    loading.value = true;

    try {
      dashboard.value = await getDashboardUseCase.call();
    } catch (error) {
      if (error instanceof ServiceError && error.message === AppExceptions.dashboardLoadFailed) {
        $q.notify({
          type: 'negative',
          message: translate(`apiErrorResponse.${error.message}`),
        });
        return;
      }

      $q.notify({ type: 'negative', message: translate('generalError.unexpected') });
      throw error;
    } finally {
      loading.value = false;
    }
  }

  return {
    loading,
    dashboard,
    welcomeTitle,
    load,
  };
}
