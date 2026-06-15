<template>
  <div
    class="horizon-card-skeleton-shimmer"
    :style="minHeight ? { minHeight } : undefined"
    aria-hidden="true"
  />
</template>

<script setup lang="ts">
import type { HorizonCardSkeletonShimmerProps } from '@horizon/shared/components/card/horizon_card_skeleton_shimmer';

withDefaults(defineProps<HorizonCardSkeletonShimmerProps>(), {});
</script>

<style scoped>
.horizon-card-skeleton-shimmer {
  position: relative;
  overflow: hidden;
  width: 100%;
  min-width: 0;
  min-height: 7rem;
  border: 1px solid var(--horizon-card-border);
  border-radius: 0.75rem;
  background: var(--horizon-surface-container-high);
}

.horizon-card-skeleton-shimmer::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent 0%,
    color-mix(in srgb, var(--horizon-surface) 55%, white) 45%,
    color-mix(in srgb, var(--horizon-surface) 20%, white) 50%,
    color-mix(in srgb, var(--horizon-surface) 55%, white) 55%,
    transparent 100%
  );
  transform: translateX(-100%);
  animation: horizon-card-skeleton-shimmer-sweep 1.35s ease-in-out infinite;
}

@keyframes horizon-card-skeleton-shimmer-sweep {
  100% {
    transform: translateX(100%);
  }
}
</style>
