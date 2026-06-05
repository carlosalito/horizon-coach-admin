import { computed } from 'vue';
import { translate, translation } from '@horizon/i18n/presentation/translation';

export function useFocusAssessmentPersonalizationFooter() {
  const footerTitle = computed(() => {
    void translation.currentLocale.value;
    return translate('focusAssessment.marketing.footer.title');
  });

  const footerDescription = computed(() => {
    void translation.currentLocale.value;
    return translate('focusAssessment.marketing.footer.description');
  });

  const footerItems = computed(() => {
    void translation.currentLocale.value;

    return [
      translate('focusAssessment.marketing.footer.items.indicators'),
      translate('focusAssessment.marketing.footer.items.dashboards'),
      translate('focusAssessment.marketing.footer.items.changeLater'),
    ];
  });

  return {
    footerTitle,
    footerDescription,
    footerItems,
  };
}
