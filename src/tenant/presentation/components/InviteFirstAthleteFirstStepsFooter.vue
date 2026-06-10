<template>
  <footer class="invite-first-athlete-first-steps-footer">
    <div class="invite-first-athlete-first-steps-footer__inner">
      <h2 class="invite-first-athlete-first-steps-footer__title">{{ footerTitle }}</h2>
      <ul class="invite-first-athlete-first-steps-footer__items">
        <li
          v-for="item in footerItems"
          :key="item"
          class="invite-first-athlete-first-steps-footer__item"
        >
          <q-icon name="check_circle" size="16px" class="q-mr-xs" />
          {{ item }}
        </li>
      </ul>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useInviteFirstAthleteFirstStepsFooter } from '@horizon/tenant/presentation/components/invite_first_athlete_first_steps_footer';

const { footerTitle, footerItems } = useInviteFirstAthleteFirstStepsFooter();
</script>

<style scoped>
.invite-first-athlete-first-steps-footer {
  position: relative;
  z-index: 2;
  width: 100%;
  margin-top: 0.5rem;
}

.invite-first-athlete-first-steps-footer__inner {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
  padding: 1rem 1.5rem;
  border-radius: 16px;
  border: 1px solid rgba(53, 200, 74, 0.35);
  background: rgba(53, 200, 74, 0.08);
  backdrop-filter: blur(12px);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.2);
  box-sizing: border-box;
}

.invite-first-athlete-first-steps-footer__title {
  margin: 0;
  padding: 0;
  font-family: var(--font-heading);
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--horizon-green-light);
}

.invite-first-athlete-first-steps-footer__items {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.invite-first-athlete-first-steps-footer__item {
  display: flex;
  align-items: flex-start;
  font-family: var(--font-body);
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--horizon-text-muted);
}

@media (max-width: 768px) {
  .invite-first-athlete-first-steps-footer__inner {
    padding: 0.875rem 1rem;
    border-radius: 14px;
  }
}
</style>
