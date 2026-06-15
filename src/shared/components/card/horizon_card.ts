import { computed } from 'vue';

export type HorizonCardVariant = 'default' | 'primary';

export type HorizonCardPadding = 'none' | 'md';

export type HorizonCardProps = {
  variant?: HorizonCardVariant;
  centered?: boolean;
  padding?: HorizonCardPadding;
  tag?: 'article' | 'div' | 'section';
};

type ResolvedHorizonCardProps = {
  readonly variant: HorizonCardVariant;
  readonly centered: boolean;
  readonly padding: HorizonCardPadding;
  readonly tag: 'article' | 'div' | 'section';
};

export function useHorizonCard(props: ResolvedHorizonCardProps) {
  const variantClass = computed(() =>
    props.variant === 'primary' ? 'horizon-card--primary' : undefined,
  );

  const centeredClass = computed(() =>
    props.centered ? 'horizon-card--centered' : undefined,
  );

  const paddingClass = computed(() =>
    props.padding === 'none' ? 'horizon-card--padding-none' : undefined,
  );

  return { variantClass, centeredClass, paddingClass };
}
