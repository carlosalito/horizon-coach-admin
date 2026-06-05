<template>
  <div class="horizon-input">
    <label v-if="label" class="horizon-input__label" :for="inputId">{{ label }}</label>
    <q-input
      :id="inputId"
      :model-value="modelValue"
      outlined
      dense
      hide-bottom-space
      class="horizon-input__control"
      :type="resolvedType"
      :placeholder="placeholder"
      :rules="rules"
      :maxlength="maxlength"
      @update:model-value="onUpdate"
    >
      <template v-if="icon" #prepend>
        <q-icon :name="icon" />
      </template>
      <template v-if="passwordToggle" #append>
        <q-btn
          flat
          round
          dense
          :icon="showPassword ? 'visibility_off' : 'visibility'"
          tabindex="-1"
          @click="showPassword = !showPassword"
        />
      </template>
    </q-input>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import type { ValidationRule } from 'quasar';

export type HorizonInputProps = {
  modelValue: string;
  id?: string;
  label?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'password';
  icon?: string;
  maxlength?: string | number;
  rules?: ValidationRule[];
  passwordToggle?: boolean;
};

const props = withDefaults(defineProps<HorizonInputProps>(), {
  type: 'text',
  passwordToggle: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const showPassword = ref(false);

const inputId = computed(() => props.id ?? undefined);

const resolvedType = computed(() => {
  if (props.type !== 'password' || !props.passwordToggle) {
    return props.type;
  }

  return showPassword.value ? 'text' : 'password';
});

function onUpdate(value: string | number | null): void {
  emit('update:modelValue', value == null ? '' : String(value));
}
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
  font-weight: 600;
  color: #374151;
}

.horizon-input__control :deep(.q-field__control),
.horizon-input__control :deep(.q-field__marginal) {
  height: 40px;
  min-height: 40px;
}

.horizon-input__control :deep(.q-field__control-container) {
  padding-top: 0;
  padding-bottom: 0;
}

.horizon-input__control :deep(.q-field__native) {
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
