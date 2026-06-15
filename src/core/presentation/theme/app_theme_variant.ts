import { AppColors, type HorizonColorPalette } from '@horizon/core/presentation/theme/app_colors';

export enum AppThemeVariant {
  Blue = 'blue',
  BlueDark = 'blue-dark',
  Gold = 'gold',
  GoldDark = 'gold-dark',
  Red = 'red',
  RedDark = 'red-dark',
  Green = 'green',
  GreenDark = 'green-dark',
}

const DEFAULT_THEME = AppThemeVariant.Green;

const BACKEND_VALUES: Record<AppThemeVariant, string> = {
  [AppThemeVariant.Blue]: 'blue',
  [AppThemeVariant.BlueDark]: 'blue-dark',
  [AppThemeVariant.Gold]: 'gold',
  [AppThemeVariant.GoldDark]: 'gold-dark',
  [AppThemeVariant.Red]: 'red',
  [AppThemeVariant.RedDark]: 'red-dark',
  [AppThemeVariant.Green]: 'green',
  [AppThemeVariant.GreenDark]: 'green-dark',
};

const PALETTES: Record<AppThemeVariant, HorizonColorPalette> = {
  [AppThemeVariant.Blue]: AppColors.blueLight,
  [AppThemeVariant.BlueDark]: AppColors.blueDark,
  [AppThemeVariant.Gold]: AppColors.goldLight,
  [AppThemeVariant.GoldDark]: AppColors.goldDark,
  [AppThemeVariant.Red]: AppColors.redLight,
  [AppThemeVariant.RedDark]: AppColors.redDark,
  [AppThemeVariant.Green]: AppColors.greenLight,
  [AppThemeVariant.GreenDark]: AppColors.greenDark,
};

const DARK_VARIANTS = new Set<AppThemeVariant>([
  AppThemeVariant.BlueDark,
  AppThemeVariant.GoldDark,
  AppThemeVariant.RedDark,
  AppThemeVariant.GreenDark,
]);

const LIGHT_VARIANTS: Record<AppThemeVariant, AppThemeVariant> = {
  [AppThemeVariant.Blue]: AppThemeVariant.Blue,
  [AppThemeVariant.BlueDark]: AppThemeVariant.Blue,
  [AppThemeVariant.Gold]: AppThemeVariant.Gold,
  [AppThemeVariant.GoldDark]: AppThemeVariant.Gold,
  [AppThemeVariant.Red]: AppThemeVariant.Red,
  [AppThemeVariant.RedDark]: AppThemeVariant.Red,
  [AppThemeVariant.Green]: AppThemeVariant.Green,
  [AppThemeVariant.GreenDark]: AppThemeVariant.Green,
};

export function appThemeVariantFromString(value?: string | null): AppThemeVariant {
  if (!value) {
    return DEFAULT_THEME;
  }

  const normalized = value.trim().toLowerCase();
  const match = (Object.entries(BACKEND_VALUES) as [AppThemeVariant, string][]).find(
    ([, backendValue]) => backendValue === normalized,
  );

  return match?.[0] ?? DEFAULT_THEME;
}

export function getAppThemeBackendValue(variant: AppThemeVariant): string {
  return BACKEND_VALUES[variant];
}

export function getAppThemePalette(variant: AppThemeVariant): HorizonColorPalette {
  return PALETTES[variant];
}

export function isAppThemeDark(variant: AppThemeVariant): boolean {
  return DARK_VARIANTS.has(variant);
}

export function getAppThemeLightVariant(variant: AppThemeVariant): AppThemeVariant {
  return LIGHT_VARIANTS[variant];
}
