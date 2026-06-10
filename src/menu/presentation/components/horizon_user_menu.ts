import { computed, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';
import type { AppLocale } from '@horizon/i18n/domain/entities/app_locale';
import { useLocale } from '@horizon/i18n/presentation/composables/use_locale';
import { translate } from '@horizon/i18n/presentation/translation';
import type { UserMenuItemEntity } from '@horizon/menu/domain/entities/user_menu_item_entity';
import { UserMenuAction } from '@horizon/menu/domain/entities/user_menu_item_entity';
import {
  isHorizonIconName,
  type HorizonIconName,
} from '@horizon/shared/components/icon/horizon_icons';
import { useAuthenticatedUserStore } from '@horizon/stores/authenticated_user_store';

export function useHorizonUserMenu() {
  const router = useRouter();
  const authStore = useAuthenticatedUserStore();
  const { user, userInitials, userMenuItems } = storeToRefs(authStore);
  const { options: localeOptions, changeLocale, isActive: isLocaleActive } = useLocale();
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

  function labelForItem(item: UserMenuItemEntity): string {
    return translate(item.labelKey);
  }

  function horizonIconName(item: UserMenuItemEntity): HorizonIconName | null {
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
    if (item.action === UserMenuAction.language) {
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
    labelForItem,
    horizonIconName,
    materialIconName,
    onMenuItemClick,
    onLocaleSelect,
    translate,
  };
}
