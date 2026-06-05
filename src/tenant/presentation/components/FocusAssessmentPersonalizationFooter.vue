<template>
  <footer class="focus-assessment-personalization-footer">
    <div class="focus-assessment-personalization-footer__inner">
      <div class="focus-assessment-personalization-footer__intro">
        <h2 class="focus-assessment-personalization-footer__title">{{ footerTitle }}</h2>
        <p class="focus-assessment-personalization-footer__description">{{ footerDescription }}</p>
      </div>
      <ul class="focus-assessment-personalization-footer__items">
        <li
          v-for="item in footerItems"
          :key="item"
          class="focus-assessment-personalization-footer__item"
        >
          <q-icon name="check_circle" size="16px" class="q-mr-xs" />
          {{ item }}
        </li>
      </ul>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useFocusAssessmentPersonalizationFooter } from '@horizon/tenant/presentation/components/focus_assessment_personalization_footer';

const { footerTitle, footerDescription, footerItems } = useFocusAssessmentPersonalizationFooter();
</script>

<style scoped>
.focus-assessment-personalization-footer {
  position: relative;
  z-index: 2;
  width: 100%;
  margin-top: 0;
}

.focus-assessment-personalization-footer__inner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
  width: 100%;
  padding: 1rem 1.5rem;
  border-radius: 16px;
  border: 1px solid rgba(53, 200, 74, 0.35);
  background: rgba(53, 200, 74, 0.08);
  backdrop-filter: blur(12px);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.2);
  box-sizing: border-box;
}

.focus-assessment-personalization-footer__intro {
  flex: 1 1 0;
  min-width: 0;
  max-width: 520px;
}

.focus-assessment-personalization-footer__title {
  margin: 0 0 0.25rem;
  padding: 0;
  font-family: var(--font-heading);
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--horizon-green-light);
}

.focus-assessment-personalization-footer__description {
  margin: 0;
  font-family: var(--font-body);
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--horizon-text-muted);
}

.focus-assessment-personalization-footer__items {
  list-style: none;
  flex: 0 1 auto;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.focus-assessment-personalization-footer__item {
  display: flex;
  align-items: flex-start;
  font-family: var(--font-body);
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--horizon-text-muted);
  white-space: nowrap;
}

@media (max-width: 1024px) {
  .focus-assessment-personalization-footer__inner {
    flex-direction: column;
    gap: 1rem;
  }

  .focus-assessment-personalization-footer__intro {
    max-width: none;
  }

  .focus-assessment-personalization-footer__item {
    white-space: normal;
  }
}

@media (max-width: 768px) {
  .focus-assessment-personalization-footer {
    order: 3;
    margin-top: 0.75rem;
    padding: 0 1rem 2rem;
  }

  .focus-assessment-personalization-footer__inner {
    padding: 0.875rem 1rem;
    border-radius: 14px;
  }
}
</style>
