import { translate } from '@horizon/i18n/presentation/translation';

export const createTenantFormRules = {
  required: (value: string | null | undefined) =>
    !!value?.trim() || translate('createAdvisory.validation.required'),
  email: (value: string) => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(value) || translate('createAdvisory.validation.email');
  },
  password: (value: string) =>
    value.length >= 8 || translate('createAdvisory.validation.password'),
  whatsapp: (value: string) => {
    const digits = value.replace(/\D/g, '');
    return (
      (digits.length >= 10 && digits.length <= 11) ||
      translate('createAdvisory.validation.whatsapp')
    );
  },
};
