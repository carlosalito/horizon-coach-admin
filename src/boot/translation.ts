import { boot } from 'quasar/wrappers';
import { AppLocale } from '@horizon/i18n/domain/entities/app_locale';
import { getStoredLocale } from '@horizon/i18n/presentation/composables/use_locale';
import { translation } from '@horizon/i18n/presentation/translation';

export default boot(async () => {
  const locale = getStoredLocale() ?? AppLocale.ptBr;
  await translation.load(locale);
});
