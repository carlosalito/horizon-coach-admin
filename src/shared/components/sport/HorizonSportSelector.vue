<template>
  <button
    type="button"
    class="horizon-sport-selector"
    :class="{ 'horizon-sport-selector--selected': selected }"
    :aria-pressed="selected"
    @click="onToggle"
  >
    <span v-if="selected" class="horizon-sport-selector__check" aria-hidden="true">
      <q-icon name="check" size="14px" />
    </span>

    <span class="horizon-sport-selector__icon" aria-hidden="true">
      <q-icon :name="icon" size="28px" />
    </span>

    <span class="horizon-sport-selector__title">{{ title }}</span>
    <span class="horizon-sport-selector__description">{{ description }}</span>
  </button>
</template>

<script setup lang="ts">
import {
  useHorizonSportSelector,
  type HorizonSportSelectorProps,
} from '@horizon/shared/components/sport/horizon_sport_selector';

const props = defineProps<HorizonSportSelectorProps>();
const emit = defineEmits<{
  'update:selected': [value: boolean];
}>();

const { onToggle } = useHorizonSportSelector(props, emit);
</script>

<style scoped>
.horizon-sport-selector {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.375rem;
  width: 100%;
  min-height: 120px;
  padding: 1.25rem 1rem 1rem;
  border: 1.5px solid #e5e7eb;
  border-radius: 16px;
  background: #ffffff;
  color: #111827;
  text-align: left;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    background 0.2s ease,
    box-shadow 0.2s ease;
}

.horizon-sport-selector:hover {
  border-color: #9ca3af;
}

.horizon-sport-selector--selected {
  border-color: #35c84a;
  background: rgba(53, 200, 74, 0.08);
  box-shadow: 0 0 0 1px rgba(53, 200, 74, 0.15);
}

.horizon-sport-selector__check {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #35c84a;
  color: #ffffff;
}

.horizon-sport-selector__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: #f3f4f6;
  color: #6b7280;
  margin-bottom: 0.25rem;
}

.horizon-sport-selector--selected .horizon-sport-selector__icon {
  background: rgba(53, 200, 74, 0.15);
  color: #0f8f32;
}

.horizon-sport-selector__title {
  font-family: var(--font-heading);
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.3;
  color: #111827;
}

.horizon-sport-selector__description {
  font-family: var(--font-body);
  font-size: 0.8125rem;
  line-height: 1.4;
  color: #6b7280;
}

.horizon-sport-selector--selected .horizon-sport-selector__description {
  color: #4b5563;
}
</style>
