import { computed } from 'vue';
import {
  resolveHorizonIconGlyph,
  type HorizonIconName,
} from '@horizon/shared/components/icon/horizon_icons';

export type HorizonIconProps = {
  name: HorizonIconName;
  size?: string;
};

type ResolvedHorizonIconProps = {
  readonly name: HorizonIconName;
  readonly size: string | undefined;
};

export function useHorizonIcon(props: ResolvedHorizonIconProps) {
  const glyph = computed(() => resolveHorizonIconGlyph(props.name));

  const sizeStyle = computed(() => {
    if (!props.size) {
      return undefined;
    }

    return { fontSize: props.size };
  });

  return { glyph, sizeStyle };
}
