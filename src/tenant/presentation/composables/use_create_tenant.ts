import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useQuasar } from 'quasar';
import type { QForm } from 'quasar';
import { translate } from '@horizon/i18n/presentation/translation';
import { AppExceptions } from '@horizon/core/domain/entities/error/app_exceptions';
import { ServiceError } from '@horizon/core/domain/entities/error/service_error';
import { ValidationError } from '@horizon/core/domain/errors/validation_error';
import { container } from '@horizon/core/di/container';
import { TenantEntity } from '@horizon/tenant/domain/entities/tenant_entity';
import { CreateTenantUseCase } from '@horizon/tenant/domain/use-cases/create_tenant_use_case';
import { createTenantFormRules } from '@horizon/tenant/presentation/utils/create_tenant_form_rules';
import { formatWhatsapp } from '@horizon/tenant/presentation/utils/whatsapp_mask';

export function useCreateTenant() {
  const router = useRouter();
  const $q = useQuasar();
  const formRef = ref<QForm | null>(null);
  const loading = ref(false);
  const form = ref(new TenantEntity());
  const createdTenant = ref<TenantEntity | null>(null);

  const createTenant = container.resolve(CreateTenantUseCase);
  const rules = createTenantFormRules;

  function onWhatsappInput(value: string | number | null) {
    form.value.whatsapp = formatWhatsapp(String(value ?? ''));
  }

  async function submit() {
    const isValid = await formRef.value?.validate();
    if (!isValid) {
      return;
    }

    loading.value = true;

    try {
      const entity = new TenantEntity({
        companyName: form.value.companyName.trim(),
        adminName: form.value.adminName.trim(),
        whatsapp: form.value.whatsapp,
        email: form.value.email.trim(),
        password: form.value.password,
      });
      const result = await createTenant.call(entity);
      createdTenant.value = result;
      await router.push({ name: 'onboarding-focus' });
    } catch (error) {
      if (error instanceof ValidationError) {
        $q.notify({ type: 'negative', message: error.message });
        return;
      }

      if (error instanceof ServiceError && error.message === AppExceptions.tenantCreateFailed) {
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
    formRef,
    form,
    loading,
    createdTenant,
    rules,
    onWhatsappInput,
    submit,
  };
}
