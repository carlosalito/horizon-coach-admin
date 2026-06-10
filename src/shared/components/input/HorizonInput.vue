<template>
  <div class="horizon-input">
    <label v-if="label" class="horizon-input__label" :for="inputId">
      <span class="horizon-input__label-text">
        {{ label }}
        <span v-if="required" class="horizon-input__required" aria-hidden="true">*</span>
      </span>
      <span v-if="showOptionalLabel" class="horizon-input__optional">{{ optionalLabel }}</span>
    </label>
    <q-input
      :id="inputId"
      :model-value="modelValue"
      outlined
      dense
      hide-bottom-space
      class="horizon-input__control"
      :class="{ 'horizon-input__control--multiline': multiline }"
      :type="resolvedType"
      :rows="textareaRows"
      :placeholder="placeholder"
      :rules="rules"
      :maxlength="maxlength"
      :required="required"
      @update:model-value="onUpdate"
    >
      <template v-if="icon" #prepend>
        <HorizonIcon v-if="horizonIconName" :name="horizonIconName" size="20px" />
        <q-icon v-else-if="icon" :name="icon" />
      </template>
      <template v-if="passwordToggle && !multiline" #append>
        <q-btn flat round dense tabindex="-1" @click="togglePasswordVisibility">
          <HorizonIcon :name="showPassword ? 'eye-off' : 'eye'" size="20px" />
        </q-btn>
      </template>
    </q-input>
  </div>
</template>

<script setup lang="ts">
import {
  useHorizonInput,
  type HorizonInputProps,
} from '@horizon/shared/components/input/horizon_input';
import HorizonIcon from '@horizon/shared/components/icon/HorizonIcon.vue';

const props = withDefaults(defineProps<HorizonInputProps>(), {
  type: 'text',
  passwordToggle: false,
  required: false,
  showOptionalLabel: false,
  multiline: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const {
  showPassword,
  inputId,
  optionalLabel,
  resolvedType,
  textareaRows,
  onUpdate,
  togglePasswordVisibility,
  horizonIconName,
} = useHorizonInput(props, emit);
</script>

<style scoped>
.horizon-input {
  --horizon-input-bg: #ffffff;
  --horizon-input-border: #d8dee3;
  --horizon-input-focus: #35c84a;
  --horizon-input-icon: #9ca3af;

  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.horizon-input__label {
  font-family: var(--font-body);
  font-size: 0.8125rem;
  color: #374151;
}

.horizon-input__label-text {
  font-weight: 600;
}

.horizon-input__required {
  margin-left: 0.125rem;
  color: #dc2626;
}

.horizon-input__optional {
  margin-left: 0.25rem;
  font-weight: 400;
}

.horizon-input__control :deep(.q-field__control),
.horizon-input__control :deep(.q-field__marginal) {
  height: 40px;
  min-height: 40px;
}

.horizon-input__control--multiline :deep(.q-field__control),
.horizon-input__control--multiline :deep(.q-field__marginal) {
  height: auto;
  min-height: 0;
}

.horizon-input__control--multiline :deep(.q-field__control) {
  align-items: flex-start;
}

.horizon-input__control--multiline :deep(.q-field__prepend) {
  padding-top: 0.625rem;
}

.horizon-input__control--multiline :deep(.q-field__control-container) {
  padding: 0.625rem 0.75rem 0.625rem 0;
}

.horizon-input__control--multiline:not(:has(.q-field__prepend)) :deep(.q-field__control-container) {
  padding-left: 0.75rem;
}

.horizon-input__control--multiline :deep(.q-field__native) {
  min-height: 0;
  padding: 0;
  font-family: var(--font-body);
  line-height: 1.4;
  resize: none;
  overflow-y: auto;
}

.horizon-input__control:not(.horizon-input__control--multiline) :deep(.q-field__control-container) {
  padding-top: 0;
  padding-bottom: 0;
}

.horizon-input__control:not(.horizon-input__control--multiline) :deep(.q-field__native) {
  min-height: 0;
  padding: 0;
  font-family: var(--font-body);
  line-height: 1.25;
}

.horizon-input__control :deep(.q-field__control) {
  border-radius: 10px;
  background: var(--horizon-input-bg);
}

.horizon-input__control :deep(.q-field--outlined .q-field__control::before) {
  border-color: var(--horizon-input-border);
}

.horizon-input__control :deep(.q-field--outlined .q-field__control::after) {
  border-width: 1px;
}

.horizon-input__control :deep(.q-field--outlined.q-field--highlighted .q-field__control::before) {
  border-color: transparent;
}

.horizon-input__control :deep(.q-field--outlined.q-field--highlighted .q-field__control::after) {
  border-width: 1px;
}

.horizon-input__control :deep(.q-field--outlined.q-field--focused) {
  color: var(--horizon-input-focus);
}

.horizon-input__control :deep(.q-field--outlined.q-field--error) {
  color: var(--q-negative);
}

.horizon-input__control :deep(.q-field__prepend) {
  color: var(--horizon-input-icon);
}

.horizon-input__control :deep(.q-field) {
  padding-bottom: 0;
}

.horizon-input__control :deep(.q-field__bottom) {
  position: absolute;
  top: 100%;
  right: 0;
  left: 0;
  min-height: 0;
  padding: 0;
  transform: none !important;
}

.horizon-input__control :deep(.q-field__messages) {
  line-height: 1.2;
  font-size: 0.6875rem;
}
</style>
