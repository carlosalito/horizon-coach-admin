export enum AppLocale {
  enUs = 'en_US',
  ptBr = 'pt_BR',
  esEs = 'es_ES',
}

export function localeFromString(input: string): AppLocale {
  if (!input) return AppLocale.ptBr;

  const normalized = input.toLowerCase().replace(/[-_]/g, '');

  switch (normalized) {
    case 'ptbr':
      return AppLocale.ptBr;
    case 'enus':
      return AppLocale.enUs;
    case 'eses':
      return AppLocale.esEs;
    default:
      return AppLocale.ptBr;
  }
}

export function localeToTag(locale: AppLocale): string {
  switch (locale) {
    case AppLocale.ptBr:
      return 'pt-BR';
    case AppLocale.enUs:
      return 'en-US';
    case AppLocale.esEs:
      return 'es-ES';
    default:
      return 'pt-BR';
  }
}
