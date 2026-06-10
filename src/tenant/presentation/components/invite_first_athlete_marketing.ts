import { computed } from 'vue';
import logoHorizontal from '@horizon/assets/images/logo_horizontal.png';
import { translate, translation } from '@horizon/i18n/presentation/translation';

export type InviteFirstAthleteMarketingBenefit = {
  icon: string;
  title: string;
  description: string;
};

export function useInviteFirstAthleteMarketing() {
  const headline = computed(() => {
    void translation.currentLocale.value;
    return translate('inviteFirstAthlete.marketing.headline');
  });

  const subheadline = computed(() => {
    void translation.currentLocale.value;
    return translate('inviteFirstAthlete.marketing.subheadline');
  });

  const benefits = computed<InviteFirstAthleteMarketingBenefit[]>(() => {
    void translation.currentLocale.value;

    return [
      {
        icon: 'chat',
        title: translate('inviteFirstAthlete.marketing.benefits.communication.title'),
        description: translate('inviteFirstAthlete.marketing.benefits.communication.description'),
      },
      {
        icon: 'users-three',
        title: translate('inviteFirstAthlete.marketing.benefits.engagement.title'),
        description: translate('inviteFirstAthlete.marketing.benefits.engagement.description'),
      },
      {
        icon: 'rocket',
        title: translate('inviteFirstAthlete.marketing.benefits.quickStart.title'),
        description: translate('inviteFirstAthlete.marketing.benefits.quickStart.description'),
      },
    ];
  });

  return { logoHorizontal, headline, subheadline, benefits };
}
