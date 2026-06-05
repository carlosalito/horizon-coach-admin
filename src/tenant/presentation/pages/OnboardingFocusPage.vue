<template>
  <q-page class="onboarding-focus-page flex flex-center">
    <div class="onboarding-focus-page__content text-center">
      <q-icon name="track_changes" size="64px" color="positive" />
      <h1 class="onboarding-focus-page__title">Onboarding</h1>
      <p class="onboarding-focus-page__subtitle">Next step of your tenant onboarding.</p>
    </div>
  </q-page>
</template>

<style scoped>
.onboarding-focus-page {
  min-height: 100vh;
  background: #020806;
  color: #ffffff;
}

.onboarding-focus-page__content {
  padding: 2rem;
}

.onboarding-focus-page__title {
  margin: 1.5rem 0 0.5rem;
  font-size: 1.75rem;
  font-weight: 700;
}

.onboarding-focus-page__subtitle {
  margin: 0;
  color: #a7b0ad;
  font-size: 1rem;
}
</style>
