<template>
  <q-btn
    unelevated
    no-caps
    class="horizon-button"
    :class="variantClass"
    :type="type"
    :to="to"
    :loading="loading"
    :disable="disable"
    v-bind="$attrs"
  >
    <HorizonIcon
      v-if="horizonIconName"
      :name="horizonIconName"
      class="horizon-button__icon"
      size="18px"
    />
    <q-icon
      v-else-if="icon"
      :name="icon"
      class="horizon-button__icon"
      aria-hidden="true"
    />
    {{ label }}
  </q-btn>
</template>

<script setup lang="ts">
import {
  useHorizonButton,
  type HorizonButtonProps,
} from '@horizon/shared/components/button/horizon_button';
import HorizonIcon from '@horizon/shared/components/icon/HorizonIcon.vue';

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(defineProps<HorizonButtonProps>(), {
  variant: 'default',
  loading: false,
  disable: false,
  type: 'button',
});

const { variantClass, horizonIconName } = useHorizonButton(props);
</script>

<style scoped>
.horizon-button {
  --horizon-button-primary: #35c84a;
  --horizon-button-primary-dark: #0f8f32;
  --horizon-button-primary-soft: rgba(53, 200, 74, 0.08);

  min-height: 52px;
  border-radius: 12px;
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.15s ease;
}

.horizon-button--default {
  background: var(--horizon-button-primary) !important;
  color: #ffffff !important;
}

.horizon-button--default:hover:not(:disabled) {
  background: var(--horizon-button-primary-dark) !important;
}

.horizon-button--outlined {
  background: transparent !important;
  color: var(--horizon-button-primary) !important;
  border: 1.5px solid var(--horizon-button-primary);
}

.horizon-button--outlined:hover:not(:disabled) {
  background: var(--horizon-button-primary-soft) !important;
}

.horizon-button__icon {
  margin-right: 0.375rem;
  font-size: 1.125rem;
}
</style>
