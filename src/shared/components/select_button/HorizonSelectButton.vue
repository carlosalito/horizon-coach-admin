<template>
  <button
    type="button"
    class="horizon-select-button"
    :class="[variantClass, { 'horizon-select-button--selected': selected }]"
    :aria-pressed="selected"
    @click="onToggle"
  >
    <span v-if="selected" class="horizon-select-button__check" aria-hidden="true">
      <q-icon name="check" size="14px" />
    </span>

    <span class="horizon-select-button__icon" aria-hidden="true">
      <HorizonIcon v-if="horizonIconName" :name="horizonIconName" size="28px" />
      <q-icon v-else :name="icon" size="28px" />
    </span>

    <span class="horizon-select-button__content">
      <span class="horizon-select-button__title">{{ title }}</span>
      <span class="horizon-select-button__description">{{ description }}</span>
    </span>
  </button>
</template>

<script setup lang="ts">
import HorizonIcon from '@horizon/shared/components/icon/HorizonIcon.vue';
import {
  useHorizonSelectButton,
  type HorizonSelectButtonProps,
} from '@horizon/shared/components/select_button/horizon_select_button';

const props = withDefaults(defineProps<HorizonSelectButtonProps>(), {
  variant: 'default',
});

const emit = defineEmits<{
  'update:selected': [value: boolean];
}>();

const { variantClass, horizonIconName, onToggle } = useHorizonSelectButton(props, emit);
</script>

<style scoped>
.horizon-select-button {
  position: relative;
  display: flex;
  align-items: flex-start;
  width: 100%;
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

.horizon-select-button--default {
  flex-direction: column;
  gap: 0.375rem;
  min-height: 120px;
  padding: 1.25rem 1rem 1rem;
}

.horizon-select-button--condensed {
  flex-direction: row;
  gap: 0.875rem;
  min-height: auto;
  padding: 1rem;
}

.horizon-select-button:hover {
  border-color: #9ca3af;
}

.horizon-select-button--selected {
  border-color: #35c84a;
  background: rgba(53, 200, 74, 0.08);
  box-shadow: 0 0 0 1px rgba(53, 200, 74, 0.15);
}

.horizon-select-button__check {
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

.horizon-select-button__icon {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: #f3f4f6;
  color: #6b7280;
}

.horizon-select-button--default .horizon-select-button__icon {
  margin-bottom: 0.25rem;
}

.horizon-select-button--selected .horizon-select-button__icon {
  background: rgba(53, 200, 74, 0.15);
  color: #0f8f32;
}

.horizon-select-button__content {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
}

.horizon-select-button--condensed .horizon-select-button__content {
  flex: 1;
  padding-right: 1.75rem;
}

.horizon-select-button__title {
  font-family: var(--font-heading);
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.3;
  color: #111827;
}

.horizon-select-button__description {
  font-family: var(--font-body);
  font-size: 0.8125rem;
  line-height: 1.4;
  color: #6b7280;
}

.horizon-select-button--selected .horizon-select-button__description {
  color: #4b5563;
}
</style>
