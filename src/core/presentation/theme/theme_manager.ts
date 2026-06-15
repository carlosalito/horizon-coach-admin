import { ref, type Ref } from 'vue';
import { Dark, setCssVar } from 'quasar';
import {
  AppThemeVariant,
  appThemeVariantFromString,
  getAppThemeBackendValue,
  getAppThemePalette,
  getAppThemeLightVariant,
  isAppThemeDark,
} from '@horizon/core/presentation/theme/app_theme_variant';
import type { HorizonColorPalette } from '@horizon/core/presentation/theme/app_colors';

export const currentThemeVariant: Ref<AppThemeVariant> = ref(AppThemeVariant.Green);

function applySemanticTokens(
  root: HTMLElement,
  palette: HorizonColorPalette,
  isDark: boolean,
  theme: AppThemeVariant,
): void {
  root.style.setProperty('--horizon-primary', palette.primary);
  root.style.setProperty('--horizon-primary-light', palette.primaryFixedDim);
  root.style.setProperty('--horizon-primary-dark', palette.primaryContainer);
  root.style.setProperty('--horizon-text', palette.onSurface);
  root.style.setProperty('--horizon-text-muted', palette.onSurfaceVariant);
  root.style.setProperty('--horizon-bg', palette.background);
  root.style.setProperty('--horizon-bg-soft', palette.surfaceContainerLow);
  root.style.setProperty('--horizon-surface', palette.surface);
  root.style.setProperty('--horizon-card', palette.surfaceContainerLow);
  root.style.setProperty('--horizon-card-border', palette.outlineVariant);
  root.style.setProperty('--horizon-surface-container-high', palette.surfaceContainerHigh);
  root.style.setProperty('--horizon-on-primary', palette.onPrimary);
  root.style.setProperty('--horizon-on-primary-container', palette.onPrimaryContainer);
  root.style.setProperty('--horizon-on-inverse-surface', palette.onInverseSurface);
  root.style.setProperty('--horizon-sidebar-bg', '#182033');
  root.style.setProperty('--horizon-page-bg', isDark ? '#0B1425' : palette.surfaceContainerLow);
  root.style.setProperty('--horizon-sidebar-text', isDark ? palette.onSurface : palette.onInverseSurface);
  root.style.setProperty('--horizon-sidebar-text-muted', isDark ? palette.onSurfaceVariant : palette.outline);
  root.style.setProperty('--horizon-sidebar-icon', palette.primaryFixedDim);
  root.style.setProperty('--horizon-sidebar-item-hover-bg', `${palette.primaryFixedDim}14`);
  root.style.setProperty('--horizon-sidebar-trigger-hover-bg', `${isDark ? palette.onSurface : palette.onInverseSurface}0D`);
  root.style.setProperty('--horizon-sidebar-border', `${palette.primaryFixedDim}33`);
  root.style.setProperty(
    '--horizon-sidebar-edge-border',
    isDark ? 'transparent' : `${palette.primaryFixedDim}33`,
  );
  root.style.setProperty('--horizon-sidebar-menu-bg', isDark ? palette.surfaceContainerLow : palette.inverseSurface);
  root.style.setProperty('--horizon-sidebar-menu-text', isDark ? palette.onSurface : palette.onInverseSurface);
  root.style.setProperty('--horizon-sidebar-menu-item-text', isDark ? palette.onSurface : palette.onInverseSurface);
  root.style.setProperty('--horizon-sidebar-avatar-bg', palette.primaryContainer);
  root.style.setProperty('--horizon-sidebar-danger', palette.error);
  root.style.setProperty('--horizon-input-bg', palette.surfaceContainerLowest);
  root.style.setProperty('--horizon-input-border', palette.outlineVariant);
  root.style.setProperty('--horizon-input-focus', palette.primary);
  root.style.setProperty('--horizon-input-icon', palette.onSurfaceVariant);
  root.style.setProperty('--horizon-select-bg', palette.surfaceContainerLowest);
  root.style.setProperty('--horizon-select-border', palette.outlineVariant);
  root.style.setProperty('--horizon-select-focus', palette.primary);
  root.style.setProperty('--horizon-select-placeholder', palette.onSurfaceVariant);
  root.style.setProperty('--horizon-button-primary', palette.primary);
  root.style.setProperty('--horizon-button-primary-dark', palette.primaryContainer);
  root.style.setProperty('--horizon-button-primary-soft', `${palette.primary}14`);

  const lightPalette = getAppThemePalette(getAppThemeLightVariant(theme));
  root.style.setProperty('--horizon-brand-emphasis-bg', lightPalette.primary);
  root.style.setProperty('--horizon-brand-emphasis-fg', lightPalette.onPrimary);

  // Backward-compatible aliases used by existing screens.
  root.style.setProperty('--horizon-green', palette.primary);
  root.style.setProperty('--horizon-green-light', palette.primaryFixedDim);
  root.style.setProperty('--horizon-green-dark', palette.primaryContainer);
}

function applyQuasarTokens(palette: HorizonColorPalette): void {
  setCssVar('primary', palette.primary);
  setCssVar('secondary', palette.secondary);
  setCssVar('accent', palette.tertiary);
  setCssVar('dark', palette.inverseSurface);
  setCssVar('dark-page', palette.background);
  setCssVar('positive', palette.primary);
  setCssVar('negative', palette.error);
  setCssVar('info', palette.tertiaryContainer);
  setCssVar('warning', palette.secondaryFixedDim);
}

class ThemeManager {
  get currentTheme(): AppThemeVariant {
    return currentThemeVariant.value;
  }

  get isDark(): boolean {
    return isAppThemeDark(currentThemeVariant.value);
  }

  get backendValue(): string {
    return getAppThemeBackendValue(currentThemeVariant.value);
  }

  get palette(): HorizonColorPalette {
    return getAppThemePalette(currentThemeVariant.value);
  }

  apply(theme: AppThemeVariant = currentThemeVariant.value): void {
    const palette = getAppThemePalette(theme);
    const isDark = isAppThemeDark(theme);
    const root = document.documentElement;

    root.dataset.theme = getAppThemeBackendValue(theme);
    root.dataset.themeMode = isDark ? 'dark' : 'light';
    root.classList.toggle('body--dark', isDark);
    root.classList.toggle('body--light', !isDark);

    applySemanticTokens(root, palette, isDark, theme);
    applyQuasarTokens(palette);
    Dark.set(isDark);
  }

  setTheme(theme: AppThemeVariant): void {
    if (currentThemeVariant.value === theme) {
      return;
    }

    currentThemeVariant.value = theme;
    this.apply(theme);
  }

  setThemeFromString(value?: string | null): void {
    this.setTheme(appThemeVariantFromString(value));
  }
}

export const themeManager = new ThemeManager();
