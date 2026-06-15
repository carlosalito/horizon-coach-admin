import { computed, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';
import { AppThemeVariant } from '@horizon/core/presentation/theme/app_theme_variant';
import { useThemeManager } from '@horizon/core/presentation/theme/use_theme_manager';
import type { AppLocale } from '@horizon/i18n/domain/entities/app_locale';
import { useLocale } from '@horizon/i18n/presentation/composables/use_locale';
import { translate } from '@horizon/i18n/presentation/translation';
import type { UserMenuItemEntity } from '@horizon/menu/domain/entities/user_menu_item_entity';
import { UserMenuAction } from '@horizon/menu/domain/entities/user_menu_item_entity';
import { isHorizonIconName } from '@horizon/shared/components/icon/horizon_icons';
import type { HorizonIcon } from '@horizon/shared/components/icon/horizon_icons';
import { useAuthenticatedUserStore } from '@horizon/stores/authenticated_user_store';

const THEME_VARIANTS: AppThemeVariant[] = [
  AppThemeVariant.Green,
  AppThemeVariant.GreenDark,
  AppThemeVariant.Blue,
  AppThemeVariant.BlueDark,
  AppThemeVariant.Red,
  AppThemeVariant.RedDark,
  AppThemeVariant.Gold,
  AppThemeVariant.GoldDark,
];

const THEME_SHORT_LABELS: Record<AppThemeVariant, string> = {
  [AppThemeVariant.Green]: 'GRN',
  [AppThemeVariant.GreenDark]: 'GRN·D',
  [AppThemeVariant.Blue]: 'BLU',
  [AppThemeVariant.BlueDark]: 'BLU·D',
  [AppThemeVariant.Red]: 'RED',
  [AppThemeVariant.RedDark]: 'RED·D',
  [AppThemeVariant.Gold]: 'GLD',
  [AppThemeVariant.GoldDark]: 'GLD·D',
};

export type ThemeOption = {
  variant: AppThemeVariant;
  label: string;
  labelKey: string;
};

const themeOptions: ThemeOption[] = THEME_VARIANTS.map((variant) => ({
  variant,
  label: THEME_SHORT_LABELS[variant],
  labelKey: `navigation.userMenu.themes.${variant}`,
}));

export function useHorizonUserMenu() {
  const router = useRouter();
  const authStore = useAuthenticatedUserStore();
  const { user, userInitials, userMenuItems } = storeToRefs(authStore);
  const { options: localeOptions, changeLocale, isActive: isLocaleActive } = useLocale();
  const { currentTheme, setTheme } = useThemeManager();
  const triggerRef = ref<HTMLElement | null>(null);
  const menuOpen = ref(false);  
  const changingLocale = ref<AppLocale | null>(null);

  const userName = computed(() => user.value.name);
  const planLabel = computed(() => translate(user.value.planLabelKey));

  const primaryMenuItems = computed(() =>
    userMenuItems.value.filter((item) => item.action !== UserMenuAction.logout),
  );

  const footerMenuItems = computed(() =>
    userMenuItems.value.filter((item) => item.action === UserMenuAction.logout),
  );

  const currentLocaleCode = computed(() => {
    const activeOption = localeOptions.find((option) => isLocaleActive(option.locale));
    return activeOption?.label ?? localeOptions[0]?.label ?? '';
  });

  const currentThemeLabel = computed(() => {
    const activeOption = themeOptions.find((option) => option.variant === currentTheme.value);
    return activeOption?.label ?? themeOptions[0]?.label ?? '';
  });

  function labelForItem(item: UserMenuItemEntity): string {
    return translate(item.labelKey);
  }

  function horizonIconName(item: UserMenuItemEntity): HorizonIcon | null {
    if (item.icon && isHorizonIconName(item.icon)) {
      return item.icon;
    }

    return null;
  }

  function materialIconName(item: UserMenuItemEntity): string | null {
    if (item.icon && !isHorizonIconName(item.icon)) {
      return item.icon;
    }

    return null;
  }

  function closeMenu(): void {
    menuOpen.value = false;
  }

  function onMenuItemClick(item: UserMenuItemEntity): void {
    if (item.action === UserMenuAction.language || item.action === UserMenuAction.theme) {
      return;
    }

    closeMenu();

    if (item.action === UserMenuAction.logout) {
      authStore.clearUser();
      void router.push({ name: 'login' });
      return;
    }

    if (item.name) {
      void router.push({ name: item.name });
      return;
    }

    if (item.route) {
      void router.push(item.route);
    }
  }

  async function onLocaleSelect(locale: AppLocale): Promise<void> {
    changingLocale.value = locale;

    try {
      await changeLocale(locale);
    } finally {
      changingLocale.value = null;
    }
  }

  function isThemeActive(variant: AppThemeVariant): boolean {
    return currentTheme.value === variant;
  }

  function onThemeSelect(variant: AppThemeVariant): void {
    setTheme(variant);
  }

  return {
    UserMenuAction,
    triggerRef,
    menuOpen,
    changingLocale,
    user,
    userInitials,
    userName,
    planLabel,
    primaryMenuItems,
    footerMenuItems,
    localeOptions,
    currentLocaleCode,
    isLocaleActive,
    themeOptions,
    currentThemeLabel,
    isThemeActive,
    onThemeSelect,
    labelForItem,
    horizonIconName,
    materialIconName,
    onMenuItemClick,
    onLocaleSelect,
    translate,
  };
}
