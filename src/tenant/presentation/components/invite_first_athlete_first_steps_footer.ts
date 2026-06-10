import { computed } from 'vue';
import { translate, translation } from '@horizon/i18n/presentation/translation';

export function useInviteFirstAthleteFirstStepsFooter() {
  const footerTitle = computed(() => {
    void translation.currentLocale.value;
    return translate('inviteFirstAthlete.marketing.firstSteps.title');
  });

  const footerItems = computed(() => {
    void translation.currentLocale.value;

    return [
      translate('inviteFirstAthlete.marketing.firstSteps.items.invite'),
      translate('inviteFirstAthlete.marketing.firstSteps.items.workout'),
      translate('inviteFirstAthlete.marketing.firstSteps.items.dashboards'),
    ];
  });

  return { footerTitle, footerItems };
}
