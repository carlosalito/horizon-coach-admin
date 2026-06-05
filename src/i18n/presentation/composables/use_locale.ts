import { AppLocale } from '@horizon/i18n/domain/entities/app_locale';
import { translate, translation } from '@horizon/i18n/presentation/translation';

const LOCALE_STORAGE_KEY = 'horizon.locale';

export type LocaleOption = {
  locale: AppLocale;
  label: string;
  ariaLabelKey: string;
};

export function useLocale() {
  const options: LocaleOption[] = [
    { locale: AppLocale.ptBr, label: 'PT', ariaLabelKey: 'locale.ptBr' },
    { locale: AppLocale.enUs, label: 'EN', ariaLabelKey: 'locale.enUs' },
    { locale: AppLocale.esEs, label: 'ES', ariaLabelKey: 'locale.esEs' },
  ];

  async function changeLocale(locale: AppLocale): Promise<void> {
    if (translation.currentLocale.value === locale) {
      return;
    }

    await translation.load(locale);
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  }

  function isActive(locale: AppLocale): boolean {
    return translation.currentLocale.value === locale;
  }

  return {
    currentLocale: translation.currentLocale,
    options,
    changeLocale,
    isActive,
    translate,
  };
}

export function getStoredLocale(): AppLocale | null {
  const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
  if (!stored) {
    return null;
  }

  if (Object.values(AppLocale).includes(stored as AppLocale)) {
    return stored as AppLocale;
  }

  return null;
}
