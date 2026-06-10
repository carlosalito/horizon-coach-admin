<template>
  <div
    class="locale-switcher"
    :class="{ 'locale-switcher--light': props.variant === 'light' }"
    role="group"
    :aria-label="translate('locale.switchLabel')"
  >
    <button
      v-for="option in options"
      :key="option.locale"
      type="button"
      class="locale-switcher__btn"
      :class="{ 'locale-switcher__btn--active': isActive(option.locale) }"
      :aria-label="translate(option.ariaLabelKey)"
      :aria-pressed="isActive(option.locale)"
      :disabled="loading === option.locale"
      @click="onSelect(option.locale)"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { AppLocale } from '@horizon/i18n/domain/entities/app_locale';
import { useLocale } from '@horizon/i18n/presentation/composables/use_locale';

export type LocaleSwitcherProps = {
  variant?: 'dark' | 'light';
};

const props = withDefaults(defineProps<LocaleSwitcherProps>(), {
  variant: 'dark',
});

const emit = defineEmits<{
  localeChanged: [locale: AppLocale];
}>();

const { options, changeLocale, isActive, translate } = useLocale();
const loading = ref<AppLocale | null>(null);

async function onSelect(locale: AppLocale) {
  loading.value = locale;

  try {
    await changeLocale(locale);
    emit('localeChanged', locale);
  } finally {
    loading.value = null;
  }
}
</script>

<style scoped>
.locale-switcher {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(8px);
}

.locale-switcher__btn {
  min-width: 36px;
  padding: 6px 10px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: #a7b0ad;
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.locale-switcher__btn:hover:not(:disabled) {
  color: #ffffff;
}

.locale-switcher__btn--active {
  background: rgba(110, 231, 95, 0.16);
  color: #6ee75f;
}

.locale-switcher__btn:disabled {
  opacity: 0.6;
  cursor: wait;
}

.locale-switcher--light {
  background: #f3f4f6;
  border-color: #e5e7eb;
  backdrop-filter: none;
}

.locale-switcher--light .locale-switcher__btn {
  color: #6b7280;
}

.locale-switcher--light .locale-switcher__btn:hover:not(:disabled) {
  color: #111827;
}

.locale-switcher--light .locale-switcher__btn--active {
  background: rgba(53, 200, 74, 0.14);
  color: #0f8f32;
}
</style>
