import { computed } from 'vue';
import logoHorizontal from '@horizon/assets/images/logo_horizontal.png';
import { translate, translation } from '@horizon/i18n/presentation/translation';
import { HorizonIcon } from '@horizon/shared/components/icon/horizon_icons';

export type CreateTenantMarketingBenefit = {
  icon: HorizonIcon;
  title: string;
  description: string;
};

export type CreateTenantMarketingMicrobenefit = {
  icon: HorizonIcon;
  text: string;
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
        icon: HorizonIcon.UsersThree,
        title: translate('createAdvisory.marketing.benefits.community.title'),
        description: translate('createAdvisory.marketing.benefits.community.description'),
      },
      {
        icon: HorizonIcon.Analytics,
        title: translate('createAdvisory.marketing.benefits.analytics.title'),
        description: translate('createAdvisory.marketing.benefits.analytics.description'),
      },
      {
        icon: HorizonIcon.CalendarCheck,
        title: translate('createAdvisory.marketing.benefits.management.title'),
        description: translate('createAdvisory.marketing.benefits.management.description'),
      },
    ];
  });

  const microbenefits = computed<CreateTenantMarketingMicrobenefit[]>(() => {
    void translation.currentLocale.value;

    return [
      {
        icon: HorizonIcon.LockKey,
        text: translate('createAdvisory.marketing.microbenefits.trial'),
      },
      {
        icon: HorizonIcon.CreditCard,
        text: translate('createAdvisory.marketing.microbenefits.noCard'),
      },
      {
        icon: HorizonIcon.Lightning,
        text: translate('createAdvisory.marketing.microbenefits.setup'),
      },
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
