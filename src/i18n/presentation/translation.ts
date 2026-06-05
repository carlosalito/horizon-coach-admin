import { TranslationService } from '@horizon/i18n/data/service/translation_service';

export const translation = new TranslationService();

export function translate(key: string, params?: Record<string, string> | null): string {
  void translation.currentLocale.value;
  void translation.messages.value;

  return translation.translate(key, params);
}
