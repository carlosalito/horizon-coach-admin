import { computed } from 'vue';
import logoHorizontal from '@horizon/assets/images/logo_horizontal.png';
import { translate, translation } from '@horizon/i18n/presentation/translation';

export type FocusAssessmentMarketingBenefit = {
  icon: string;
  title: string;
  description: string;
};

export function useFocusAssessmentMarketing() {
  const headline = computed(() => {
    void translation.currentLocale.value;
    return translate('focusAssessment.marketing.headline');
  });

  const headlineHighlight = computed(() => {
    void translation.currentLocale.value;
    return translate('focusAssessment.marketing.headlineHighlight');
  });

  const subheadline = computed(() => {
    void translation.currentLocale.value;
    return translate('focusAssessment.marketing.subheadline');
  });

  const subheadlineDetail = computed(() => {
    void translation.currentLocale.value;
    return translate('focusAssessment.marketing.subheadlineDetail');
  });

  const benefits = computed<FocusAssessmentMarketingBenefit[]>(() => {
    void translation.currentLocale.value;

    return [
      {
        icon: 'groups',
        title: translate('focusAssessment.marketing.benefits.community.title'),
        description: translate('focusAssessment.marketing.benefits.community.description'),
      },
      {
        icon: 'insights',
        title: translate('focusAssessment.marketing.benefits.analytics.title'),
        description: translate('focusAssessment.marketing.benefits.analytics.description'),
      },
      {
        icon: 'dashboard',
        title: translate('focusAssessment.marketing.benefits.management.title'),
        description: translate('focusAssessment.marketing.benefits.management.description'),
      },
    ];
  });

  return {
    logoHorizontal,
    headline,
    headlineHighlight,
    subheadline,
    subheadlineDetail,
    benefits,
  };
}
