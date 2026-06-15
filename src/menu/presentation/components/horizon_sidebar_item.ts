import { computed, ref, watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import { useSidebarExpandedState } from '@horizon/menu/presentation/composables/use_sidebar_expanded_state';
import { translate } from '@horizon/i18n/presentation/translation';
import { isHorizonIconName } from '@horizon/shared/components/icon/horizon_icons';
import type { HorizonIcon } from '@horizon/shared/components/icon/horizon_icons';
import type { MenuItemEntity } from '@horizon/menu/domain/entities/menu_item_entity';

export type HorizonSidebarItemProps = {
  item: MenuItemEntity;
  depth?: number;
};

type ResolvedHorizonSidebarItemProps = {
  readonly item: MenuItemEntity;
  readonly depth: number;
};

function routeMatchesItem(routePath: string, item: MenuItemEntity): boolean {
  if (item.route && (routePath === item.route || routePath.startsWith(`${item.route}/`))) {
    return true;
  }

  return item.children?.some((child) => routeMatchesItem(routePath, child)) ?? false;
}

export function useHorizonSidebarItem(props: ResolvedHorizonSidebarItemProps) {
  const route = useRoute();
  const { readExpandedState, persistExpandedState } = useSidebarExpandedState({
    itemKey: props.item.labelKey,
  });

  const hasChildren = computed(() => (props.item.children?.length ?? 0) > 0);
  const label = computed(() => translate(props.item.labelKey));
  const horizonIconName = computed<HorizonIcon | undefined>(() => {
    if (!props.item.icon || !isHorizonIconName(props.item.icon)) {
      return undefined;
    }

    return props.item.icon;
  });
  const isExpanded = ref(readExpandedState());

  const isActive = computed(() => routeMatchesItem(route.path, props.item));

  const isChildActive = computed(() => {
    if (!hasChildren.value) {
      return false;
    }

    return props.item.children?.some((child) => routeMatchesItem(route.path, child)) ?? false;
  });

  if (hasChildren.value && (isChildActive.value || isActive.value)) {
    isExpanded.value = true;
  }

  watchEffect(() => {
    if (hasChildren.value && isChildActive.value) {
      isExpanded.value = true;
      persistExpandedState(true);
    }
  });

  function toggleExpanded(): void {
    if (!hasChildren.value) {
      return;
    }

    isExpanded.value = !isExpanded.value;
    persistExpandedState(isExpanded.value);
  }

  return {
    hasChildren,
    label,
    horizonIconName,
    isExpanded,
    isActive,
    toggleExpanded,
  };
}
