<template>
  <div class="fullscreen bg-blue text-white text-center q-pa-md flex flex-center">
    <div>
      <div style="font-size: 30vh">404</div>

      <div class="text-h2" style="opacity: 0.4">Oops. Nothing here...</div>

      <HorizonButton
        class="q-mt-xl error-not-found__home"
        label="Go Home"
        to="/"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import HorizonButton from '@horizon/shared/components/button/HorizonButton.vue';
</script>

<style scoped>
:deep(.error-not-found__home) {
  --horizon-button-primary: #ffffff;
  --horizon-button-primary-dark: #f3f4f6;
  --horizon-button-primary-soft: rgba(255, 255, 255, 0.12);
}

:deep(.error-not-found__home.horizon-button--default) {
  color: #1976d2 !important;
}
</style>
