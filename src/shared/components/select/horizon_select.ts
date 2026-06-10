import { computed } from 'vue';
import type { ValidationRule } from 'quasar';
import { translate } from '@horizon/i18n/presentation/translation';

export type HorizonSelectValue = string | number | boolean | symbol;

export type HorizonSelectOption<T extends HorizonSelectValue = HorizonSelectValue> = {
  label: string;
  value: T;
};

export type HorizonSelectProps<T extends HorizonSelectValue = HorizonSelectValue> = {
  modelValue: T | null;
  options: HorizonSelectOption<T>[];
  id?: string;
  label?: string;
  clearable?: boolean;
  required?: boolean;
  showOptionalLabel?: boolean;
  rules?: ValidationRule[];
};

export type HorizonSelectEmits<T extends HorizonSelectValue = HorizonSelectValue> = {
  'update:modelValue': [value: T | null];
  clear: [];
};

type ResolvedHorizonSelectProps<T extends HorizonSelectValue = HorizonSelectValue> = {
  readonly modelValue: T | null;
  readonly options: HorizonSelectOption<T>[];
  readonly id: string | undefined;
  readonly label: string | undefined;
  readonly clearable: boolean;
  readonly required: boolean;
  readonly showOptionalLabel: boolean;
  readonly rules: ValidationRule[] | undefined;
};

export function useHorizonSelect<T extends HorizonSelectValue = HorizonSelectValue>(
  props: ResolvedHorizonSelectProps<T>,
  emit: {
    (event: 'update:modelValue', value: T | null): void;
    (event: 'clear'): void;
  },
) {
  const selectId = computed(() => props.id ?? undefined);

  const optionalLabel = computed(() => translate('common.optional'));

  const placeholder = computed(() => translate('common.selectPlaceholder'));

  const isEmpty = computed(() => props.modelValue == null);

  function onUpdate(value: T | null): void {
    emit('update:modelValue', value ?? null);
  }

  function onClear(): void {
    emit('clear');
  }

  return {
    selectId,
    optionalLabel,
    placeholder,
    isEmpty,
    onUpdate,
    onClear,
  };
}
