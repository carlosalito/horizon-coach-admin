import { translate } from '@horizon/i18n/presentation/translation';

export const inviteFirstAthleteFormRules = {
  required: (value: string | null | undefined) =>
    !!value?.trim() || translate('inviteFirstAthlete.validation.required'),
  requiredValue: (value: string | number | boolean | symbol | null | undefined) =>
    (value != null && value !== '') || translate('inviteFirstAthlete.validation.required'),
  email: (value: string) => {
    if (!value?.trim()) {
      return true;
    }

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(value) || translate('inviteFirstAthlete.validation.email');
  },
  whatsapp: (value: string) => {
    if (!value?.trim()) {
      return true;
    }

    const digits = value.replace(/\D/g, '');
    return (
      (digits.length >= 10 && digits.length <= 11) ||
      translate('inviteFirstAthlete.validation.whatsapp')
    );
  },
};
