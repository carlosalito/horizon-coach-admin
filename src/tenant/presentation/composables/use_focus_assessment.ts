import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { translate, translation } from '@horizon/i18n/presentation/translation';
import { SportModalityEntity } from '@horizon/tenant/domain/entities/sport_modality_entity';
import type { SportModalitySlug } from '@horizon/tenant/domain/entities/sport_modality_entity';

export type FocusAssessmentModalityOption = {
  slug: SportModalitySlug;
  icon: string;
  title: string;
  description: string;
};

export function useFocusAssessment() {
  const router = useRouter();
  const selectedSlugs = ref<SportModalitySlug[]>([]);
  const loading = ref(false);
  const showValidationError = ref(false);

  const modalities = computed<FocusAssessmentModalityOption[]>(() => {
    void translation.currentLocale.value;

    return SportModalityEntity.availableModalities().map((modality) => ({
      slug: modality.slug,
      icon: modality.icon,
      title: translate(`focusAssessment.modalities.${modality.slug}.title`),
      description: translate(`focusAssessment.modalities.${modality.slug}.description`),
    }));
  });

  const stepLabel = computed(() => {
    void translation.currentLocale.value;
    return translate('focusAssessment.stepLabel');
  });

  const selectionTitle = computed(() => {
    void translation.currentLocale.value;
    return translate('focusAssessment.selectionTitle');
  });

  const selectionHint = computed(() => {
    void translation.currentLocale.value;
    return translate('focusAssessment.selectionHint');
  });

  function isSelected(slug: SportModalitySlug): boolean {
    return selectedSlugs.value.includes(slug);
  }

  function onModalitySelected(slug: SportModalitySlug, selected: boolean) {
    if (selected) {
      if (!isSelected(slug)) {
        selectedSlugs.value = [...selectedSlugs.value, slug];
      }
    } else {
      selectedSlugs.value = selectedSlugs.value.filter((item) => item !== slug);
    }

    if (selectedSlugs.value.length > 0) {
      showValidationError.value = false;
    }
  }

  async function submit() {
    if (selectedSlugs.value.length === 0) {
      showValidationError.value = true;
      return;
    }

    loading.value = true;

    try {
      // Ready for API integration via use case + repository.
      // selectedSlugs.value holds the payload for the next onboarding step.
      await router.push({ name: 'onboarding-invite' });
    } finally {
      loading.value = false;
    }
  }

  return {
    selectedSlugs,
    loading,
    showValidationError,
    modalities,
    stepLabel,
    selectionTitle,
    selectionHint,
    isSelected,
    onModalitySelected,
    submit,
  };
}
