<template>
  <q-page class="hubs-page">
    <div class="hubs-page__container">
      <h1 class="hubs-page__title">{{ title }}</h1>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { translate } from '@horizon/i18n/presentation/translation';

const title = computed(() => translate('navigation.menu.hubs'));
</script>

<style scoped>
.hubs-page {
  min-height: 100%;
  background: var(--horizon-page-bg);
}

.hubs-page__container {
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

.hubs-page__title {
  margin: 0;
  font-family: var(--font-heading);
  font-size: clamp(1.5rem, 2vw, 2rem);
  font-weight: 700;
  color: var(--horizon-text);
}
</style>
