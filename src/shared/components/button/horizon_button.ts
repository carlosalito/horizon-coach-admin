import { computed } from 'vue';
import type { RouteLocationRaw } from 'vue-router';
import { isHorizonIconName } from '@horizon/shared/components/icon/horizon_icons';

export type HorizonButtonVariant = 'default' | 'outlined';

export type HorizonButtonProps = {
  label: string;
  variant?: HorizonButtonVariant;
  icon?: string;
  loading?: boolean;
  disable?: boolean;
  type?: 'button' | 'submit' | 'reset';
  to?: string | RouteLocationRaw;
};

type ResolvedHorizonButtonProps = {
  readonly label: string;
  readonly variant: HorizonButtonVariant;
  readonly icon: string | undefined;
  readonly loading: boolean;
  readonly disable: boolean;
  readonly type: 'button' | 'submit' | 'reset';
  readonly to: string | RouteLocationRaw | undefined;
};

export function useHorizonButton(props: ResolvedHorizonButtonProps) {
  const variantClass = computed(() =>
    props.variant === 'outlined' ? 'horizon-button--outlined' : 'horizon-button--default',
  );

  const horizonIconName = computed(() => {
    if (!props.icon || !isHorizonIconName(props.icon)) {
      return undefined;
    }

    return props.icon;
  });

  return { variantClass, horizonIconName };
}
