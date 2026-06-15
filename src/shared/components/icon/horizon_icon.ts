import { computed } from 'vue';
import { resolveHorizonIconGlyph } from '@horizon/shared/components/icon/horizon_icons';
import type { HorizonIcon } from '@horizon/shared/components/icon/horizon_icons';

export type HorizonIconProps = {
  name: HorizonIcon;
  size?: string;
};

type ResolvedHorizonIconProps = {
  readonly name: HorizonIcon;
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
