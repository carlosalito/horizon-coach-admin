<template>
  <q-page class="focus-assessment-page">
    <div class="focus-assessment-page__container">
      <div class="focus-assessment-page__scene" aria-hidden="true">
        <div
          class="focus-assessment-page__scene-bg"
          :style="{ backgroundImage: `url(${createTenantBg})` }"
        />
        <div class="focus-assessment-page__scene-overlay" />
      </div>

      <FocusAssessmentMarketing />

      <section class="focus-assessment-page__form-section">
        <div class="focus-assessment-page__form-wrapper">
          <div class="focus-assessment-page__form-card">
            <div class="focus-assessment-page__step">
              <span class="focus-assessment-page__step-label">{{ stepLabel }}</span>
              <div class="focus-assessment-page__progress" aria-hidden="true">
                <div class="focus-assessment-page__progress-bar" />
              </div>
            </div>

            <div class="focus-assessment-page__selection-header">
              <h2 class="focus-assessment-page__selection-title">{{ selectionTitle }}</h2>
              <p class="focus-assessment-page__selection-hint">{{ selectionHint }}</p>
            </div>

            <div class="focus-assessment-page__sports">
              <HorizonSportSelector
                v-for="modality in modalities"
                :key="modality.slug"
                :title="modality.title"
                :description="modality.description"
                :icon="modality.icon"
                :value="modality.slug"
                :selected="isSelected(modality.slug)"
                @update:selected="onModalitySelected(modality.slug, $event)"
              />
            </div>

            <p
              v-if="showValidationError"
              class="focus-assessment-page__validation-error"
              role="alert"
            >
              {{ translate('focusAssessment.validation.minimumSelection') }}
            </p>

            <q-btn
              unelevated
              no-caps
              class="focus-assessment-page__cta"
              :loading="loading"
              :disable="loading"
              @click="submit"
            >
              {{ translate('focusAssessment.submit') }}
              <q-icon name="arrow_forward" class="q-ml-sm" />
            </q-btn>
          </div>
        </div>
      </section>

      <FocusAssessmentPersonalizationFooter />
    </div>
  </q-page>
</template>

<script setup lang="ts">
import createTenantBg from '@horizon/assets/images/create_tenant_bg.png';
import { translate } from '@horizon/i18n/presentation/translation';
import HorizonSportSelector from '@horizon/shared/components/sport/HorizonSportSelector.vue';
import FocusAssessmentMarketing from '@horizon/tenant/presentation/components/FocusAssessmentMarketing.vue';
import FocusAssessmentPersonalizationFooter from '@horizon/tenant/presentation/components/FocusAssessmentPersonalizationFooter.vue';
import { useFocusAssessment } from '@horizon/tenant/presentation/composables/use_focus_assessment';

const {
  loading,
  showValidationError,
  modalities,
  stepLabel,
  selectionTitle,
  selectionHint,
  isSelected,
  onModalitySelected,
  submit,
} = useFocusAssessment();
</script>

<style scoped>
.focus-assessment-page {
  --horizon-bg: #020806;
  --horizon-bg-soft: #07140f;
  --horizon-card: rgba(255, 255, 255, 0.06);
  --horizon-card-border: rgba(255, 255, 255, 0.12);
  --horizon-green: #35c84a;
  --horizon-green-light: #6ee75f;
  --horizon-green-dark: #0f8f32;
  --horizon-text: #ffffff;
  --horizon-text-muted: #a7b0ad;

  min-height: 100vh;
  min-height: 100dvh;
  background:
    radial-gradient(ellipse 70% 55% at 50% 45%, rgba(15, 143, 50, 0.12) 0%, transparent 65%),
    linear-gradient(160deg, #010504 0%, var(--horizon-bg-soft) 45%, #010504 100%);
  color: var(--horizon-text);
}

@media (min-width: 769px) {
  .focus-assessment-page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    min-height: 100dvh;
  }
}

.focus-assessment-page__container {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(380px, 460px);
  grid-template-areas:
    'marketing form'
    'marketing footer';
  align-items: start;
  gap: 0.75rem 2.5rem;
  width: 100%;
  max-width: 1440px;
  flex: 1;
  margin: 0 auto;
  padding: 2.5rem clamp(1.5rem, 4vw, 3rem) 2rem;
  box-sizing: border-box;
}

.focus-assessment-page__container :deep(.focus-assessment-marketing) {
  grid-area: marketing;
}

.focus-assessment-page__container :deep(.focus-assessment-personalization-footer) {
  grid-area: footer;
  grid-column: 1 / -1;
}

.focus-assessment-page__scene {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  border-radius: 20px;
}

.focus-assessment-page__scene-bg {
  position: absolute;
  inset: 0;
  background-color: var(--horizon-bg);
  background-size: cover;
  background-position: left center;
  background-repeat: no-repeat;
  transform: translateX(14%);
}

.focus-assessment-page__scene-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(2, 8, 6, 0.88) 0%,
    rgba(2, 8, 6, 0.72) 22%,
    rgba(2, 8, 6, 0.2) 48%,
    rgba(2, 8, 6, 0.08) 58%,
    rgba(2, 8, 6, 0.45) 78%,
    rgba(2, 8, 6, 0.65) 100%
  );
}

.focus-assessment-page__form-section {
  grid-area: form;
  position: relative;
  z-index: 2;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  width: 100%;
  padding: 0;
  background: transparent;
  align-self: start;
}

.focus-assessment-page__form-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 460px;
}

.focus-assessment-page__form-card {
  width: 100%;
  padding: 2rem 2.25rem 2rem;
  border-radius: 24px;
  background: #ffffff;
  color: #1a1a1a;
  box-shadow:
    0 32px 80px rgba(0, 0, 0, 0.45),
    0 8px 24px rgba(0, 0, 0, 0.2);
}

.focus-assessment-page__step {
  margin-bottom: 1.5rem;
}

.focus-assessment-page__selection-header {
  margin-bottom: 1.25rem;
}

.focus-assessment-page__selection-title {
  margin: 0 0 0.375rem;
  font-family: var(--font-heading);
  font-size: 1.125rem;
  font-weight: 700;
  line-height: 1.3;
  color: #111827;
}

.focus-assessment-page__selection-hint {
  margin: 0;
  font-family: var(--font-body);
  font-size: 0.875rem;
  line-height: 1.5;
  color: #6b7280;
}

.focus-assessment-page__step-label {
  display: block;
  margin-bottom: 0.75rem;
  font-family: var(--font-body);
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
}

.focus-assessment-page__progress {
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: #e5e7eb;
  overflow: hidden;
}

.focus-assessment-page__progress-bar {
  width: 50%;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--horizon-green-dark), var(--horizon-green));
}

.focus-assessment-page__sports {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.875rem;
}

.focus-assessment-page__validation-error {
  margin: 1rem 0 0;
  font-family: var(--font-body);
  font-size: 0.8125rem;
  line-height: 1.4;
  color: #dc2626;
}

.focus-assessment-page__cta {
  display: block;
  width: 50%;
  margin: 1rem 0 0 auto;
  min-height: 52px;
  border-radius: 12px;
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 600;
  background: var(--horizon-green) !important;
  color: #fff !important;
  letter-spacing: 0.01em;
  transition: background 0.2s ease, transform 0.15s ease;
}

.focus-assessment-page__cta:hover:not(:disabled) {
  background: var(--horizon-green-dark) !important;
}

@media (max-width: 1024px) {
  .focus-assessment-page__container {
    max-width: 1080px;
    grid-template-columns: minmax(0, 1fr) minmax(340px, 420px);
    gap: 0.75rem 2rem;
    padding: 2rem 1.5rem;
  }

  .focus-assessment-page__form-card {
    padding: 1.75rem 1.75rem 1.5rem;
  }
}

@media (max-width: 768px) {
  .focus-assessment-page {
    height: auto;
    overflow: visible;
  }

  .focus-assessment-page__container {
    display: flex;
    flex-direction: column;
    flex: none;
    max-width: none;
    height: auto;
    min-height: auto;
    gap: 0;
    padding: 0;
    border-radius: 0;
    overflow: visible;
    grid-template-areas: none;
  }

  .focus-assessment-page__container :deep(.focus-assessment-marketing),
  .focus-assessment-page__form-section,
  .focus-assessment-page__container :deep(.focus-assessment-personalization-footer) {
    grid-area: auto;
    grid-column: auto;
  }

  .focus-assessment-page__scene {
    border-radius: 0;
  }

  .focus-assessment-page__form-section {
    order: 2;
    width: 100%;
    padding: 0 1rem 1rem;
    margin-top: -2rem;
  }

  .focus-assessment-page__form-wrapper {
    max-width: 100%;
  }

  .focus-assessment-page__form-card {
    border-radius: 20px;
  }

  .focus-assessment-page__sports {
    grid-template-columns: 1fr;
  }

  .focus-assessment-page__cta {
    width: 100%;
  }
}
</style>
