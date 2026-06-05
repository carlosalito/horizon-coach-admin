<template>
  <q-page class="login-page flex flex-center">
    <div class="login-page__content text-center">
      <h1 class="login-page__title">Sign in</h1>
      <p class="login-page__subtitle">Login page under construction.</p>
      <router-link :to="{ name: 'create-tenant' }" class="login-page__link">
        Create tenant
      </router-link>
    </div>
  </q-page>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  background: #020806;
  color: #ffffff;
}

.login-page__content {
  padding: 2rem;
}

.login-page__title {
  margin: 0 0 0.5rem;
  font-size: 1.75rem;
  font-weight: 700;
}

.login-page__subtitle {
  margin: 0 0 1.5rem;
  color: #a7b0ad;
}

.login-page__link {
  color: #6ee75f;
  font-weight: 600;
  text-decoration: none;
}

.login-page__link:hover {
  text-decoration: underline;
}
</style>
