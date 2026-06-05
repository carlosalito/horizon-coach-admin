<template>
  <q-page class="create-tenant-page">
    <div class="create-tenant-page__container">
      <div class="create-tenant-page__scene" aria-hidden="true">
        <div
          class="create-tenant-page__scene-bg"
          :style="{ backgroundImage: `url(${createTenantBg})` }"
        />
        <div class="create-tenant-page__scene-overlay" /> 
      </div>

      <CreateTenantMarketing />

      <section class="create-tenant-page__form-section">
        <div class="create-tenant-page__form-wrapper">
        <div class="create-tenant-page__form-card">
          <div class="create-tenant-page__form-logo">
            <img :src="logoMini" alt="Horizon" class="create-tenant-page__form-logo-img" />
          </div>

          <h2 class="create-tenant-page__form-title">{{ translate('createAdvisory.title') }}</h2>
          <p class="create-tenant-page__form-subtitle">{{ translate('createAdvisory.subtitle') }}</p>

          <q-form ref="formRef" class="create-tenant-page__form" @submit.prevent="submit">
            <HorizonInput
              id="company-name"
              v-model="form.companyName"
              :label="translate('createAdvisory.fields.companyName')"
              :placeholder="translate('createAdvisory.fields.companyNamePlaceholder')"
              icon="business"
              :rules="[rules.required]"
            />

            <HorizonInput
              id="admin-name"
              v-model="form.adminName"
              :label="translate('createAdvisory.fields.adminName')"
              :placeholder="translate('createAdvisory.fields.adminNamePlaceholder')"
              icon="person"
              :rules="[rules.required]"
            />

            <HorizonInput
              id="whatsapp"
              v-model="form.whatsapp"
              :label="translate('createAdvisory.fields.whatsapp')"
              :placeholder="translate('createAdvisory.fields.whatsappPlaceholder')"
              icon="phone"
              maxlength="15"
              :rules="[rules.required, rules.whatsapp]"
              @update:model-value="onWhatsappInput"
            />

            <HorizonInput
              id="email"
              v-model="form.email"
              type="email"
              :label="translate('createAdvisory.fields.email')"
              :placeholder="translate('createAdvisory.fields.emailPlaceholder')"
              icon="mail"
              :rules="[rules.required, rules.email]"
            />

            <HorizonInput
              id="password"
              v-model="form.password"
              type="password"
              password-toggle
              :label="translate('createAdvisory.fields.password')"
              :placeholder="translate('createAdvisory.fields.passwordPlaceholder')"
              icon="lock"
              :rules="[rules.required, rules.password]"
            />

            <q-btn
              type="submit"
              unelevated
              no-caps
              class="create-tenant-page__cta"
              :loading="loading"
              :disable="loading"
            >
              {{ translate('createAdvisory.submit') }}
              <q-icon name="arrow_forward" class="q-ml-sm" />
            </q-btn>

            <p class="create-tenant-page__cta-note">
              <q-icon name="lock" size="14px" class="q-mr-xs" />
              {{ translate('createAdvisory.ctaNote') }}
            </p>
          </q-form>
        </div>

        <p class="create-tenant-page__login-link">
          {{ translate('createAdvisory.loginPrompt') }}
          <router-link :to="{ name: 'login' }" class="create-tenant-page__login-anchor">
            {{ translate('createAdvisory.loginLink') }}
          </router-link>
        </p>
        </div>
      </section>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import createTenantBg from '@horizon/assets/images/create_tenant_bg.png';
import logoMini from '@horizon/assets/images/logo_mini.png';
import { translate } from '@horizon/i18n/presentation/translation';
import HorizonInput from '@horizon/shared/components/input/HorizonInput.vue';
import CreateTenantMarketing from '@horizon/tenant/presentation/components/CreateTenantMarketing.vue';
import { useCreateTenant } from '@horizon/tenant/presentation/composables/use_create_tenant';

const { formRef, form, loading, rules, onWhatsappInput, submit } = useCreateTenant();
</script>

<style scoped>
.create-tenant-page {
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
  .create-tenant-page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    min-height: 100dvh;
  }
}

.create-tenant-page__container {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(380px, 460px);
  align-items: start;
  gap: 2.5rem;
  width: 100%;
  max-width: 1440px;
  flex: 1;
  margin: 0 auto;
  padding: 2.5rem clamp(1.5rem, 4vw, 3rem);
  box-sizing: border-box;
}

.create-tenant-page__scene {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  border-radius: 20px;
}

.create-tenant-page__scene-bg {
  position: absolute;
  inset: 0;
  background-color: var(--horizon-bg);
  background-size: cover;
  background-position: left center;
  background-repeat: no-repeat;
  transform: translateX(14%);
}

.create-tenant-page__scene-overlay {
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

.create-tenant-page__form-section {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  width: 100%;
  padding: 0 0 2rem;
  background: transparent;
}

.create-tenant-page__form-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 460px;
}

.create-tenant-page__form-card {
  width: 100%;
  padding: 2.5rem 2.25rem 2rem;
  border-radius: 24px;
  background: #ffffff;
  color: #1a1a1a;
  box-shadow:
    0 32px 80px rgba(0, 0, 0, 0.45),
    0 8px 24px rgba(0, 0, 0, 0.2);
}

.create-tenant-page__form-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  margin: 0 auto 1.5rem;
  border-radius: 50%;
  background: rgba(53, 200, 74, 0.12);
}

.create-tenant-page__form-logo-img {
  display: block;
  width: 36px;
  height: auto;
}

.create-tenant-page__form-title {
  margin: 0;
  text-align: center;
  font-family: var(--font-heading);
  font-size: 1.375rem;
  font-weight: 700;
  line-height: 1.15;
  color: #111;
}

.create-tenant-page__form-subtitle {
  margin: 0.25rem 0 2rem;
  text-align: center;
  font-family: var(--font-body);
  font-size: 0.9375rem;
  line-height: 1.2;
  color: #6b7280;
}

.create-tenant-page__form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.create-tenant-page__cta {
  width: 100%;
  margin-top: 0.5rem;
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

.create-tenant-page__cta:hover:not(:disabled) {
  background: var(--horizon-green-dark) !important;
}

.create-tenant-page__cta-note {
  margin: 0.75rem 0 0;
  text-align: center;
  font-family: var(--font-body);
  font-size: 0.8125rem;
  color: #9ca3af;
}

.create-tenant-page__login-link {
  margin: 1.5rem 0 0;
  text-align: center;
  font-family: var(--font-body);
  font-size: 0.875rem;
  color: var(--horizon-text-muted);
}

.create-tenant-page__login-anchor {
  color: var(--horizon-green-light);
  font-weight: 600;
  text-decoration: none;
}

.create-tenant-page__login-anchor:hover {
  text-decoration: underline;
}

@media (max-width: 1024px) {
  .create-tenant-page__container {
    max-width: 1080px;
    grid-template-columns: minmax(0, 1fr) minmax(340px, 420px);
    gap: 2rem;
    padding: 2rem 1.5rem;
  }

  .create-tenant-page__form-card {
    padding: 2rem 1.75rem;
  }
}

@media (max-width: 768px) {
  .create-tenant-page {
    height: auto;
    overflow: visible;
  }

  .create-tenant-page__container {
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
  }

  .create-tenant-page__scene {
    border-radius: 0;
  }

  .create-tenant-page__form-section {
    order: 2;
    width: 100%;
    padding: 0 1rem 2rem;
    margin-top: -2rem;
  }

  .create-tenant-page__form-wrapper {
    max-width: 100%;
  }

  .create-tenant-page__form-card {
    border-radius: 20px;
  }
}
</style>
