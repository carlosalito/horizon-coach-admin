import { computed } from 'vue';
import logoHorizontal from '@horizon/assets/images/logo_horizontal.png';
import { translate, translation } from '@horizon/i18n/presentation/translation';

export type CreateTenantMarketingBenefit = {
  icon: string;
  title: string;
  description: string;
};

export function useCreateTenantMarketing() {
  const badge = computed(() => {
    void translation.currentLocale.value;
    return translate('createAdvisory.marketing.badge');
  });

  const headline = computed(() => {
    void translation.currentLocale.value;
    return translate('createAdvisory.marketing.headline');
  });

  const headlineHighlight = computed(() => {
    void translation.currentLocale.value;
    return translate('createAdvisory.marketing.headlineHighlight');
  });

  const subheadline = computed(() => {
    void translation.currentLocale.value;
    return translate('createAdvisory.marketing.subheadline');
  });

  const benefits = computed<CreateTenantMarketingBenefit[]>(() => {
    void translation.currentLocale.value;

    return [
      {
        icon: 'groups',
        title: translate('createAdvisory.marketing.benefits.community.title'),
        description: translate('createAdvisory.marketing.benefits.community.description'),
      },
      {
        icon: 'insights',
        title: translate('createAdvisory.marketing.benefits.analytics.title'),
        description: translate('createAdvisory.marketing.benefits.analytics.description'),
      },
      {
        icon: 'school',
        title: translate('createAdvisory.marketing.benefits.management.title'),
        description: translate('createAdvisory.marketing.benefits.management.description'),
      },
    ];
  });

  const microbenefits = computed(() => {
    void translation.currentLocale.value;

    return [
      translate('createAdvisory.marketing.microbenefits.trial'),
      translate('createAdvisory.marketing.microbenefits.noCard'),
      translate('createAdvisory.marketing.microbenefits.setup'),
    ];
  });

  return {
    logoHorizontal,
    badge,
    headline,
    headlineHighlight,
    subheadline,
    benefits,
    microbenefits,
  };
}
