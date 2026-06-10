import { computed, ref } from 'vue';
import type { ValidationRule } from 'quasar';
import { translate } from '@horizon/i18n/presentation/translation';
import { isHorizonIconName } from '@horizon/shared/components/icon/horizon_icons';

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
  required?: boolean;
  showOptionalLabel?: boolean;
  multiline?: boolean;
  minLines?: number;
};

type ResolvedHorizonInputProps = {
  readonly modelValue: string;
  readonly id: string | undefined;
  readonly label: string | undefined;
  readonly placeholder: string | undefined;
  readonly type: 'text' | 'email' | 'password';
  readonly icon: string | undefined;
  readonly maxlength: string | number | undefined;
  readonly rules: ValidationRule[] | undefined;
  readonly passwordToggle: boolean;
  readonly required: boolean;
  readonly showOptionalLabel: boolean;
  readonly multiline: boolean;
  readonly minLines: number | undefined;
};

export function useHorizonInput(
  props: ResolvedHorizonInputProps,
  emit: (event: 'update:modelValue', value: string) => void,
) {
  const showPassword = ref(false);

  const inputId = computed(() => props.id ?? undefined);

  const optionalLabel = computed(() => translate('common.optional'));

  const resolvedType = computed(() => {
    if (props.multiline) {
      return 'textarea';
    }

    if (props.type !== 'password' || !props.passwordToggle) {
      return props.type ?? 'text';
    }

    return showPassword.value ? 'text' : 'password';
  });

  const textareaRows = computed(() => {
    if (!props.multiline || props.minLines == null) {
      return undefined;
    }

    return props.minLines;
  });

  const horizonIconName = computed(() => {
    if (!props.icon || !isHorizonIconName(props.icon)) {
      return undefined;
    }

    return props.icon;
  });

  function onUpdate(value: string | number | null): void {
    emit('update:modelValue', value == null ? '' : String(value));
  }

  function togglePasswordVisibility(): void {
    showPassword.value = !showPassword.value;
  }

  return {
    showPassword,
    inputId,
    optionalLabel,
    resolvedType,
    textareaRows,
    onUpdate,
    togglePasswordVisibility,
    horizonIconName,
  };
}
