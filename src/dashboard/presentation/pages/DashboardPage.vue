<template>
  <q-page class="dashboard-page">
    <q-inner-loading :showing="loading" />

    <div v-if="dashboard" class="dashboard-page__container">
      <h1 class="dashboard-page__title">{{ welcomeTitle }}</h1>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useDashboard } from '@horizon/dashboard/presentation/composables/use_dashboard';

const { loading, dashboard, welcomeTitle, load } = useDashboard();

onMounted(() => {
  void load();
});
</script>

<style scoped>
.dashboard-page {
  min-height: 100%;
  background: var(--horizon-page-bg);
}

.dashboard-page__container {
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

.dashboard-page__title {
  margin: 0;
  font-family: var(--font-heading);
  font-size: clamp(1.5rem, 2vw, 2rem);
  font-weight: 700;
  color: var(--horizon-text);
}
</style>
