import { computed, ref } from 'vue';
import type { QForm } from 'quasar';
import { translate, translation } from '@horizon/i18n/presentation/translation';
import type { HorizonSelectOption } from '@horizon/shared/components/select/horizon_select';
import { SportModalityEntity } from '@horizon/tenant/domain/entities/sport_modality_entity';
import type { SportModalitySlug } from '@horizon/tenant/domain/entities/sport_modality_entity';
import { inviteFirstAthleteFormRules } from '@horizon/tenant/presentation/utils/invite_first_athlete_form_rules';
import { formatWhatsapp } from '@horizon/tenant/presentation/utils/whatsapp_mask';

export type InviteDeliveryMethod = 'whatsapp' | 'email';

export type InviteFirstAthleteForm = {
  athleteName: string;
  email: string;
  phone: string;
  modality: SportModalitySlug | null;
  customMessage: string;
  deliveryMethod: InviteDeliveryMethod;
};

import { HorizonIcon } from '@horizon/shared/components/icon/horizon_icons';

export type InviteDeliveryOption = {
  method: InviteDeliveryMethod;
  icon: HorizonIcon;
  title: string;
  description: string;
};

export function useInviteFirstAthlete() {
  const formRef = ref<QForm | null>(null);
  const loading = ref(false);
  const deliveryMethod = ref<InviteDeliveryMethod>('whatsapp');

  const form = ref<InviteFirstAthleteForm>({
    athleteName: '',
    email: '',
    phone: '',
    modality: null,
    customMessage: '',
    deliveryMethod: 'whatsapp',
  });

  const rules = inviteFirstAthleteFormRules;

  const stepLabel = computed(() => {
    void translation.currentLocale.value;
    return translate('inviteFirstAthlete.stepLabel');
  });

  const formTitle = computed(() => {
    void translation.currentLocale.value;
    return translate('inviteFirstAthlete.formTitle');
  });

  const formDescription = computed(() => {
    void translation.currentLocale.value;
    return translate('inviteFirstAthlete.formDescription');
  });

  const deliverySectionTitle = computed(() => {
    void translation.currentLocale.value;
    return translate('inviteFirstAthlete.delivery.title');
  });

  const deliveryOptions = computed<InviteDeliveryOption[]>(() => {
    void translation.currentLocale.value;

    return [
      {
        method: 'whatsapp',
        icon: HorizonIcon.Chat,
        title: translate('inviteFirstAthlete.delivery.whatsapp.title'),
        description: translate('inviteFirstAthlete.delivery.whatsapp.description'),
      },
      {
        method: 'email',
        icon: HorizonIcon.Mail,
        title: translate('inviteFirstAthlete.delivery.email.title'),
        description: translate('inviteFirstAthlete.delivery.email.description'),
      },
    ];
  });

  const modalityOptions = computed<HorizonSelectOption<SportModalitySlug>[]>(() => {
    void translation.currentLocale.value;

    return SportModalityEntity.availableModalities().map((modality) => ({
      value: modality.slug,
      label: translate(`focusAssessment.modalities.${modality.slug}.title`),
    }));
  });

  const nameRules = computed(() => [rules.required]);

  const emailRules = computed(() => [rules.required, rules.email]);

  const phoneRules = computed(() => {
    if (deliveryMethod.value === 'whatsapp') {
      return [rules.required, rules.whatsapp];
    }

    return [rules.whatsapp];
  });

  const modalityRules = computed(() => [rules.requiredValue]);

  function isDeliverySelected(method: InviteDeliveryMethod): boolean {
    return deliveryMethod.value === method;
  }

  function onDeliverySelected(method: InviteDeliveryMethod, selected: boolean) {
    if (selected) {
      deliveryMethod.value = method;
      form.value.deliveryMethod = method;
    }
  }

  function onPhoneInput(value: string | number | null) {
    form.value.phone = formatWhatsapp(String(value ?? ''));
  }

  async function submit() {
    const isValid = await formRef.value?.validate();
    if (!isValid) {
      return;
    }

    loading.value = true;

    try {
      // Ready for API integration via use case + repository.
      // form.value holds the invite payload.
    } finally {
      loading.value = false;
    }
  }

  function skip() {
    // Ready for navigation to the next onboarding step.
  }

  return {
    formRef,
    form,
    loading,
    rules,
    deliveryMethod,
    stepLabel,
    formTitle,
    formDescription,
    deliverySectionTitle,
    deliveryOptions,
    modalityOptions,
    nameRules,
    emailRules,
    phoneRules,
    modalityRules,
    isDeliverySelected,
    onDeliverySelected,
    onPhoneInput,
    submit,
    skip,
  };
}
