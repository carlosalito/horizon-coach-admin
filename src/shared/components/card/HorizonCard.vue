<template>
  <component
    :is="tag"
    class="horizon-card"
    :class="[variantClass, centeredClass, paddingClass]"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
import {
  useHorizonCard,
  type HorizonCardProps,
} from '@horizon/shared/components/card/horizon_card';

const props = withDefaults(defineProps<HorizonCardProps>(), {
  variant: 'default',
  centered: false,
  padding: 'md',
  tag: 'article',
});

const { variantClass, centeredClass, paddingClass } = useHorizonCard(props);
</script>

<style scoped>
.horizon-card {
  --horizon-card-foreground: var(--horizon-text);
  position: relative;
  overflow: hidden;
  padding: 1.5rem;
  border-radius: 0.75rem;
  background: var(--horizon-surface);
  border: 1px solid var(--horizon-card-border);
  box-shadow: 0 1px 3px color-mix(in srgb, var(--horizon-text) 4%, transparent);
}

.horizon-card--padding-none {
  padding: 0;
}

.horizon-card--primary {
  --horizon-card-foreground: var(--horizon-brand-emphasis-fg);
  border: none;
  background: var(--horizon-brand-emphasis-bg);
  box-shadow: 0 8px 24px color-mix(in srgb, var(--horizon-brand-emphasis-bg) 25%, transparent);
}

.horizon-card--centered {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

:deep(.horizon-card__label) {
  margin: 0 0 0.25rem;
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: color-mix(in srgb, var(--horizon-card-foreground) 80%, transparent);
}

:deep(.horizon-card__label--muted) {
  margin-bottom: 1rem;
  color: var(--horizon-text-muted);
}

:deep(.horizon-card__title) {
  margin: 0 0 1rem;
  font-family: var(--font-heading);
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 2rem;
  color: var(--horizon-card-foreground);
}

:deep(.horizon-card__subtitle) {
  margin: 0 0 0.5rem;
  font-family: var(--font-body);
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--horizon-text);
}

:deep(.horizon-card__text) {
  margin: 0 0 1rem;
  font-family: var(--font-body);
  font-size: 0.875rem;
  color: var(--horizon-text-muted);
}

:deep(.horizon-card__icon-badge) {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  margin-bottom: 0.75rem;
  border-radius: 9999px;
  background: color-mix(in srgb, var(--horizon-primary-light) 40%, var(--horizon-bg-soft));
  color: var(--horizon-primary);
}

:deep(.horizon-card__decoration) {
  position: absolute;
  right: -2rem;
  bottom: -2rem;
  opacity: 0.1;
  color: var(--horizon-card-foreground);
  transition: transform 0.7s ease;
}

.horizon-card--primary:hover :deep(.horizon-card__decoration) {
  transform: scale(1.1);
}
</style>
