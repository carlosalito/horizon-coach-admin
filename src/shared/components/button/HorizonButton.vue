<template>
  <q-btn
    unelevated
    no-caps
    class="horizon-button"
    :class="[variantClass, activeClass, iconOnlyClass]"
    :style="activeStyle"
    :type="type"
    :to="to"
    :loading="loading"
    :disable="disable"
    v-bind="$attrs"
    @click="$emit('click', $event)"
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
    <template v-if="!isIconOnly">{{ label }}</template>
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

defineEmits<{
  click: [event: Event];
}>();

const props = withDefaults(defineProps<HorizonButtonProps>(), {
  variant: 'default',
  loading: false,
  disable: false,
  type: 'button',
});

const { variantClass, activeClass, activeStyle, iconOnlyClass, isIconOnly, horizonIconName } =
  useHorizonButton(props);
</script>

<style scoped>
.horizon-button {
  min-height: auto;
  border-radius: 9999px;
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.15s ease,
    box-shadow 0.2s ease;
}

.horizon-button--default:not(.horizon-button--active):not(.horizon-button--inactive) {
  padding: 0.75rem 1.5rem;
  background: var(--horizon-button-primary) !important;
  color: var(--horizon-on-primary) !important;
  box-shadow: 0 4px 12px color-mix(in srgb, var(--horizon-button-primary) 20%, transparent);
}

.horizon-button--default:not(.horizon-button--active):not(.horizon-button--inactive):hover:not(:disabled) {
  background: var(--horizon-button-primary-dark) !important;
  color: var(--horizon-on-primary-container) !important;
}

.horizon-button--default:not(.horizon-button--active):not(.horizon-button--inactive):active:not(:disabled) {
  transform: scale(0.95);
}

.horizon-button--default.horizon-button--inactive {
  padding: 0.5rem 1.5rem;
  background: var(--horizon-surface-container-high) !important;
  color: var(--horizon-text-muted) !important;
  box-shadow: none;
}

.horizon-button--default.horizon-button--inactive:hover:not(:disabled) {
  background: var(--horizon-button-primary-soft) !important;
}

.horizon-button--default.horizon-button--active {
  --q-primary: var(--horizon-brand-emphasis-bg);
  padding: 0.5rem 1.5rem;
  background-color: var(--horizon-brand-emphasis-bg) !important;
  color: var(--horizon-brand-emphasis-fg) !important;
  box-shadow: 0 2px 8px color-mix(in srgb, var(--horizon-brand-emphasis-bg) 15%, transparent);
}

.horizon-button--large {
  min-height: 52px;
  padding: 0 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  text-transform: none;
  background: var(--horizon-button-primary) !important;
  color: var(--horizon-on-primary) !important;
  box-shadow: none;
}

.horizon-button--large:hover:not(:disabled) {
  background: var(--horizon-button-primary-dark) !important;
  color: var(--horizon-on-primary-container) !important;
}

.horizon-button--outlined {
  padding: 0.5rem 1.5rem;
  background: transparent !important;
  color: var(--horizon-button-primary) !important;
  border: 1.5px solid var(--horizon-button-primary);
  box-shadow: none;
}

.horizon-button--outlined:hover:not(:disabled) {
  background: var(--horizon-button-primary-soft) !important;
}

.horizon-button--outlined-large {
  min-height: 52px;
  padding: 0 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  text-transform: none;
  background: transparent !important;
  color: var(--horizon-button-primary) !important;
  border: 1.5px solid var(--horizon-button-primary);
  box-shadow: none;
}

.horizon-button--outlined-large:hover:not(:disabled) {
  background: var(--horizon-button-primary-soft) !important;
}

.horizon-button--link {
  padding: 0;
  min-height: auto;
  background: transparent !important;
  color: var(--horizon-button-primary) !important;
  border: none;
  box-shadow: none;
  font-size: 0.6875rem;
  letter-spacing: 0.04em;
  text-decoration: underline;
  text-underline-offset: 0.125rem;
}

.horizon-button--link:hover:not(:disabled) {
  background: transparent !important;
  color: var(--horizon-button-primary-dark) !important;
}

.horizon-button--link:active:not(:disabled) {
  transform: none;
}

.horizon-button--icon-only {
  min-width: auto;
  padding: 0.25rem !important;
  box-shadow: none !important;
}

.horizon-button--icon-only.horizon-button--large,
.horizon-button--icon-only.horizon-button--outlined-large {
  min-height: auto;
}

.horizon-button--icon-only.horizon-button--default:not(.horizon-button--active):not(.horizon-button--inactive) {
  background: transparent !important;
  color: var(--horizon-text-muted) !important;
}

.horizon-button--icon-only.horizon-button--default:not(.horizon-button--active):not(.horizon-button--inactive):hover:not(:disabled) {
  background: var(--horizon-button-primary-soft) !important;
}

.horizon-button--icon-only.horizon-button--default:not(.horizon-button--active):not(.horizon-button--inactive):active:not(:disabled) {
  transform: none;
}

.horizon-button--icon-only .horizon-button__icon {
  margin-right: 0;
}

.horizon-button__icon {
  margin-right: 0.375rem;
  font-size: 1.125rem;
}
</style>
