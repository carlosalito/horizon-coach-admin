<template>
  <div class="horizon-table-skeleton-shimmer" aria-hidden="true">
    <div class="horizon-table-skeleton-shimmer__header horizon-table-skeleton-shimmer__shimmer" />
    <div
      v-for="index in rowCount"
      :key="index"
      class="horizon-table-skeleton-shimmer__row horizon-table-skeleton-shimmer__shimmer"
    >
      <span class="horizon-table-skeleton-shimmer__avatar" />
      <span class="horizon-table-skeleton-shimmer__lines">
        <span class="horizon-table-skeleton-shimmer__line" />
        <span
          class="horizon-table-skeleton-shimmer__line horizon-table-skeleton-shimmer__line--short"
        />
      </span>
      <span
        class="horizon-table-skeleton-shimmer__line horizon-table-skeleton-shimmer__line--cell"
      />
      <span
        class="horizon-table-skeleton-shimmer__line horizon-table-skeleton-shimmer__line--cell"
      />
      <span class="horizon-table-skeleton-shimmer__pill" />
    </div>
    <div v-if="showPagination" class="horizon-table-skeleton-shimmer__footer">
      <span
        class="horizon-table-skeleton-shimmer__line horizon-table-skeleton-shimmer__line--label horizon-table-skeleton-shimmer__shimmer"
      />
      <span class="horizon-table-skeleton-shimmer__pagination horizon-table-skeleton-shimmer__shimmer" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { HorizonTableSkeletonShimmerProps } from '@horizon/shared/components/table/horizon_table_skeleton_shimmer';

withDefaults(defineProps<HorizonTableSkeletonShimmerProps>(), {
  showPagination: true,
});
</script>

<style scoped>
.horizon-table-skeleton-shimmer {
  overflow: hidden;
  border: 1px solid var(--horizon-card-border);
  border-radius: 0.75rem;
  background: var(--horizon-surface);
}

.horizon-table-skeleton-shimmer__shimmer {
  position: relative;
  overflow: hidden;
  background: var(--horizon-surface-container-high);
}

.horizon-table-skeleton-shimmer__shimmer::after {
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
  animation: horizon-table-skeleton-shimmer-sweep 1.35s ease-in-out infinite;
}

.horizon-table-skeleton-shimmer__header {
  height: 3rem;
  border-bottom: 1px solid var(--horizon-card-border);
}

.horizon-table-skeleton-shimmer__row {
  display: flex;
  align-items: center;
  gap: 1rem;
  height: 4.5rem;
  padding: 0 1.5rem;
  border-bottom: 1px solid var(--horizon-card-border);
}

.horizon-table-skeleton-shimmer__row:last-of-type {
  border-bottom: none;
}

.horizon-table-skeleton-shimmer__avatar {
  flex-shrink: 0;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 9999px;
  background: color-mix(in srgb, var(--horizon-text) 8%, var(--horizon-surface-container-high));
}

.horizon-table-skeleton-shimmer__lines {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.375rem;
  min-width: 0;
}

.horizon-table-skeleton-shimmer__line {
  display: block;
  height: 0.625rem;
  border-radius: 9999px;
  background: color-mix(in srgb, var(--horizon-text) 8%, var(--horizon-surface-container-high));
}

.horizon-table-skeleton-shimmer__line--short {
  width: 55%;
}

.horizon-table-skeleton-shimmer__line--cell {
  display: none;
  width: 4.5rem;
  flex-shrink: 0;
}

.horizon-table-skeleton-shimmer__pill {
  display: none;
  flex-shrink: 0;
  width: 4rem;
  height: 1.5rem;
  border-radius: 9999px;
  background: color-mix(in srgb, var(--horizon-text) 8%, var(--horizon-surface-container-high));
}

.horizon-table-skeleton-shimmer__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 0.5rem 0;
}

.horizon-table-skeleton-shimmer__line--label {
  width: 9rem;
  height: 0.875rem;
}

.horizon-table-skeleton-shimmer__pagination {
  width: 8.5rem;
  height: 2rem;
  border-radius: 0.5rem;
}

@media (min-width: 1025px) {
  .horizon-table-skeleton-shimmer__line--cell,
  .horizon-table-skeleton-shimmer__pill {
    display: block;
  }
}

@keyframes horizon-table-skeleton-shimmer-sweep {
  100% {
    transform: translateX(100%);
  }
}
</style>
