import { computed } from 'vue';
import {
  AppThemeVariant,
  getAppThemePalette,
} from '@horizon/core/presentation/theme/app_theme_variant';
import {
  currentThemeVariant,
  themeManager,
} from '@horizon/core/presentation/theme/theme_manager';

export function useThemeManager() {
  const currentTheme = computed(() => currentThemeVariant.value);
  const isDark = computed(() => themeManager.isDark);
  const backendValue = computed(() => themeManager.backendValue);
  const palette = computed(() => getAppThemePalette(currentThemeVariant.value));

  function setTheme(theme: AppThemeVariant): void {
    themeManager.setTheme(theme);
  }

  function setThemeFromString(value?: string | null): void {
    themeManager.setThemeFromString(value);
  }

  return {
    AppThemeVariant,
    currentTheme,
    isDark,
    backendValue,
    palette,
    setTheme,
    setThemeFromString,
  };
}
