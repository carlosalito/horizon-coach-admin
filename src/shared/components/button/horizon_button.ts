import { computed } from 'vue';
import type { RouteLocationRaw } from 'vue-router';
import { isHorizonIconName } from '@horizon/shared/components/icon/horizon_icons';

export type HorizonButtonVariant = 'default' | 'large' | 'outlined' | 'outlined-large' | 'link';

export type HorizonButtonProps = {
  label: string;
  variant?: HorizonButtonVariant;
  active?: boolean;
  icon?: string;
  loading?: boolean;
  disable?: boolean;
  type?: 'button' | 'submit' | 'reset';
  to?: string | RouteLocationRaw;
};

type ResolvedHorizonButtonProps = {
  readonly label: string;
  readonly variant: HorizonButtonVariant;
  readonly active: boolean | undefined;
  readonly icon: string | undefined;
  readonly loading: boolean;
  readonly disable: boolean;
  readonly type: 'button' | 'submit' | 'reset';
  readonly to: string | RouteLocationRaw | undefined;
};

export function useHorizonButton(props: ResolvedHorizonButtonProps) {
  const variantClass = computed(() => {
    switch (props.variant) {
      case 'large':
        return 'horizon-button--large';
      case 'outlined':
        return 'horizon-button--outlined';
      case 'outlined-large':
        return 'horizon-button--outlined-large';
      case 'link':
        return 'horizon-button--link';
      default:
        return 'horizon-button--default';
    }
  });

  const activeClass = computed(() => {
    if (props.variant !== 'default') {
      return undefined;
    }

    if (props.active === true) {
      return 'horizon-button--active';
    }

    if (props.active === false) {
      return 'horizon-button--inactive';
    }

    return undefined;
  });

  const isIconOnly = computed(() => props.label.trim().length === 0);

  const iconOnlyClass = computed(() =>
    isIconOnly.value ? 'horizon-button--icon-only' : undefined,
  );

  const horizonIconName = computed(() => {
    if (!props.icon || !isHorizonIconName(props.icon)) {
      return undefined;
    }

    return props.icon;
  });

  const activeStyle = computed(() => {
    if (props.variant !== 'default' || props.active !== true) {
      return undefined;
    }

    return {
      backgroundColor: 'var(--horizon-brand-emphasis-bg)',
      color: 'var(--horizon-brand-emphasis-fg)',
    };
  });

  return { variantClass, activeClass, activeStyle, iconOnlyClass, isIconOnly, horizonIconName };
}
