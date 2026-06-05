import type { Ref } from 'vue';
import { ref } from 'vue';
import { AppLocale } from '@horizon/i18n/domain/entities/app_locale';

export class TranslationService {
  public currentLocale = ref<AppLocale>(AppLocale.ptBr);

  public readonly messages: Ref<Record<string, unknown>> = ref({});
  private readonly messagesMap: Record<
    AppLocale,
    () => Promise<{ default: Record<string, unknown> }>
  > = {
    pt_BR: () => import('assets/i18n/pt_BR.json'),
    en_US: () => import('assets/i18n/en_US.json'),
    es_ES: () => import('assets/i18n/es_ES.json'),
  };

  async load(locale: AppLocale): Promise<void> {
    try {
      const msgs = await this.messagesMap[locale]();
      this.messages.value = msgs.default;
      this.currentLocale.value = locale;
    } catch (error) {
      console.error('load locale error', error);
    }
  }

  translate(key: string, params?: Record<string, string> | null): string {
    const keys = key.split('.');
    let result: unknown = this.messages.value;

    for (const k of keys) {
      if (result && typeof result === 'object' && k in result) {
        result = (result as Record<string, unknown>)[k];
      } else {
        return key;
      }
    }

    if (typeof result !== 'string') {
      return key;
    }

    return result.replace(/\{(\w+)}/g, (_, paramKey) => {
      return params?.[paramKey] ?? `{${paramKey}}`;
    });
  }
}
