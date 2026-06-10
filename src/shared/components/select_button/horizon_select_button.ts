import { computed } from 'vue';
import { isHorizonIconName } from '@horizon/shared/components/icon/horizon_icons';

export type HorizonSelectButtonVariant = 'default' | 'condensed';

export type HorizonSelectButtonProps = {
  title: string;
  description: string;
  icon: string;
  value: string;
  selected: boolean;
  variant?: HorizonSelectButtonVariant;
};

type ResolvedHorizonSelectButtonProps = {
  readonly title: string;
  readonly description: string;
  readonly icon: string;
  readonly value: string;
  readonly selected: boolean;
  readonly variant: HorizonSelectButtonVariant;
};

export function useHorizonSelectButton(
  props: ResolvedHorizonSelectButtonProps,
  emit: (event: 'update:selected', value: boolean) => void,
) {
  const variantClass = computed(() =>
    props.variant === 'condensed'
      ? 'horizon-select-button--condensed'
      : 'horizon-select-button--default',
  );

  const horizonIconName = computed(() => {
    if (!isHorizonIconName(props.icon)) {
      return undefined;
    }

    return props.icon;
  });

  function onToggle() {
    emit('update:selected', !props.selected);
  }

  return { variantClass, horizonIconName, onToggle };
}
