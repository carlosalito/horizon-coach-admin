<template>
  <div class="horizon-select">
    <label v-if="label" class="horizon-select__label" :for="selectId">
      <span class="horizon-select__label-text">
        {{ label }}
        <span v-if="required" class="horizon-select__required" aria-hidden="true">*</span>
      </span>
      <span v-if="showOptionalLabel" class="horizon-select__optional">{{ optionalLabel }}</span>
    </label>
    <q-select
      :id="selectId"
      :model-value="modelValue"
      :options="options"
      option-label="label"
      option-value="value"
      emit-value
      map-options
      outlined
      dense
      hide-bottom-space
      class="horizon-select__control"
      :clearable="clearable"
      :rules="rules"
      :required="required"
      @update:model-value="onUpdate"
      @clear="onClear"
    >
      <template v-if="isEmpty" #selected>
        <span class="text-grey-6">{{ placeholder }}</span>
      </template>
    </q-select>
  </div>
</template>

<script setup lang="ts" generic="T extends HorizonSelectValue">
import {
  useHorizonSelect,
  type HorizonSelectEmits,
  type HorizonSelectProps,
  type HorizonSelectValue,
} from '@horizon/shared/components/select/horizon_select';

const props = withDefaults(defineProps<HorizonSelectProps<T>>(), {
  clearable: false,
  required: false,
  showOptionalLabel: false,
});

const emit = defineEmits<HorizonSelectEmits<T>>();

const {
  selectId,
  optionalLabel,
  placeholder,
  isEmpty,
  onUpdate,
  onClear,
} = useHorizonSelect(props, emit);
</script>

<style scoped>
.horizon-select {
  --horizon-select-bg: #ffffff;
  --horizon-select-border: #d8dee3;
  --horizon-select-focus: #35c84a;
  --horizon-select-placeholder: #9ca3af;

  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.horizon-select__label {
  font-family: var(--font-body);
  font-size: 0.8125rem;
  color: #374151;
}

.horizon-select__label-text {
  font-weight: 600;
}

.horizon-select__required {
  margin-left: 0.125rem;
  color: #dc2626;
}

.horizon-select__optional {
  margin-left: 0.25rem;
  font-weight: 400;
}

.horizon-select__control :deep(.q-field__control),
.horizon-select__control :deep(.q-field__marginal) {
  height: 40px;
  min-height: 40px;
}

.horizon-select__control :deep(.q-field__control-container) {
  padding-top: 0;
  padding-bottom: 0;
}

.horizon-select__control :deep(.q-field__native) {
  min-height: 0;
  padding: 0;
  font-family: var(--font-body);
  line-height: 1.25;
}

.horizon-select__control :deep(.q-field__control) {
  border-radius: 10px;
  background: var(--horizon-select-bg);
}

.horizon-select__control :deep(.q-field--outlined .q-field__control::before) {
  border-color: var(--horizon-select-border);
}

.horizon-select__control :deep(.q-field--outlined .q-field__control::after) {
  border-width: 1px;
}

.horizon-select__control :deep(.q-field--outlined.q-field--highlighted .q-field__control::before) {
  border-color: transparent;
}

.horizon-select__control :deep(.q-field--outlined.q-field--highlighted .q-field__control::after) {
  border-width: 1px;
}

.horizon-select__control :deep(.q-field--outlined.q-field--focused) {
  color: var(--horizon-select-focus);
}

.horizon-select__control :deep(.q-field--outlined.q-field--error) {
  color: var(--q-negative);
}

.horizon-select__control :deep(.q-field) {
  padding-bottom: 0;
}

.horizon-select__control :deep(.q-field__bottom) {
  position: absolute;
  top: 100%;
  right: 0;
  left: 0;
  min-height: 0;
  padding: 0;
  transform: none !important;
}

.horizon-select__control :deep(.q-field__messages) {
  line-height: 1.2;
  font-size: 0.6875rem;
}

.horizon-select__control :deep(.q-field__native > span) {
  color: inherit;
}

.horizon-select__control :deep(.q-field__native > span.text-grey-6) {
  color: var(--horizon-select-placeholder);
}
</style>
