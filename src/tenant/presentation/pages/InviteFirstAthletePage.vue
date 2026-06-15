<template>
  <q-page class="invite-first-athlete-page">
    <div class="invite-first-athlete-page__container">
      <div class="invite-first-athlete-page__scene" aria-hidden="true">
        <div
          class="invite-first-athlete-page__scene-bg"
          :style="{ backgroundImage: `url(${createTenantBg})` }"
        />
        <div class="invite-first-athlete-page__scene-overlay" />
      </div>

      <InviteFirstAthleteMarketing />

      <section class="invite-first-athlete-page__form-section">
        <div class="invite-first-athlete-page__form-wrapper">
          <div class="invite-first-athlete-page__form-card">
            <div class="invite-first-athlete-page__step">
              <span class="invite-first-athlete-page__step-label">{{ stepLabel }}</span>
              <div class="invite-first-athlete-page__progress" aria-hidden="true">
                <div class="invite-first-athlete-page__progress-bar" />
              </div>
            </div>

            <div class="invite-first-athlete-page__form-header">
              <h2 class="invite-first-athlete-page__form-title">{{ formTitle }}</h2>
              <p class="invite-first-athlete-page__form-description">{{ formDescription }}</p>
            </div>

            <q-form
              ref="formRef"
              class="invite-first-athlete-page__form"
              @submit.prevent="submit"
            >
              <div class="invite-first-athlete-page__field-row">
                <HorizonInput
                  id="athlete-name"
                  v-model="form.athleteName"
                  :label="translate('inviteFirstAthlete.fields.athleteName')"
                  :placeholder="translate('inviteFirstAthlete.fields.athleteNamePlaceholder')"
                  icon="person"
                  required
                  :rules="nameRules"
                />

                <HorizonInput
                  id="athlete-email"
                  v-model="form.email"
                  type="email"
                  :label="translate('inviteFirstAthlete.fields.email')"
                  :placeholder="translate('inviteFirstAthlete.fields.emailPlaceholder')"
                  icon="mail"
                  required
                  :rules="emailRules"
                />
              </div>

              <div class="invite-first-athlete-page__field-row">
                <HorizonInput
                  id="athlete-phone"
                  v-model="form.phone"
                  :label="translate('inviteFirstAthlete.fields.phone')"
                  :placeholder="translate('inviteFirstAthlete.fields.phonePlaceholder')"
                  icon="whatsapp"
                  :required="deliveryMethod === 'whatsapp'"
                  :show-optional-label="deliveryMethod !== 'whatsapp'"
                  maxlength="15"
                  :rules="phoneRules"
                  @update:model-value="onPhoneInput"
                />

                <HorizonSelect
                  id="athlete-modality"
                  v-model="form.modality"
                  :label="translate('inviteFirstAthlete.fields.modality')"
                  :options="modalityOptions"
                  required
                  :rules="modalityRules"
                />
              </div>

              <HorizonInput
                id="custom-message"
                v-model="form.customMessage"
                :label="translate('inviteFirstAthlete.fields.customMessage')"
                :placeholder="translate('inviteFirstAthlete.fields.customMessagePlaceholder')"
                icon="chat"
                show-optional-label
                multiline
                :min-lines="6"
              />

              <div class="invite-first-athlete-page__delivery">
                <h3 class="invite-first-athlete-page__delivery-title">{{ deliverySectionTitle }}</h3>
                <div class="invite-first-athlete-page__delivery-options">
                  <HorizonSelectButton
                    v-for="option in deliveryOptions"
                    :key="option.method"
                    variant="condensed"
                    :title="option.title"
                    :description="option.description"
                    :icon="option.icon"
                    :value="option.method"
                    :selected="isDeliverySelected(option.method)"
                    @update:selected="onDeliverySelected(option.method, $event)"
                  />
                </div>
              </div>

              <div class="invite-first-athlete-page__actions">
                <HorizonButton
                  type="submit"
                  variant="large"
                  class="invite-first-athlete-page__cta"
                  :label="translate('inviteFirstAthlete.submit')"
                  icon="send"
                  :loading="loading"
                  :disable="loading"
                />

                <HorizonButton
                  class="invite-first-athlete-page__skip"
                  variant="outlined-large"
                  :label="translate('inviteFirstAthlete.skip')"
                  icon="bypass"
                  :disable="loading"
                  @click="skip"
                />
              </div>
            </q-form>
          </div>
        </div>
      </section>

    </div>
  </q-page>
</template>

<script setup lang="ts">
import createTenantBg from '@horizon/assets/images/create_tenant_bg.png';
import { translate } from '@horizon/i18n/presentation/translation';
import HorizonButton from '@horizon/shared/components/button/HorizonButton.vue';
import HorizonInput from '@horizon/shared/components/input/HorizonInput.vue';
import HorizonSelect from '@horizon/shared/components/select/HorizonSelect.vue';
import HorizonSelectButton from '@horizon/shared/components/select_button/HorizonSelectButton.vue';
import InviteFirstAthleteMarketing from '@horizon/tenant/presentation/components/InviteFirstAthleteMarketing.vue';
import { useInviteFirstAthlete } from '@horizon/tenant/presentation/composables/use_invite_first_athlete';

const {
  formRef,
  form,
  loading,
  deliveryMethod,
  stepLabel,
  formTitle,
  formDescription,
  deliverySectionTitle,
  deliveryOptions,
  modalityOptions,
  nameRules,
  emailRules,
  phoneRules,
  modalityRules,
  isDeliverySelected,
  onDeliverySelected,
  onPhoneInput,
  submit,
  skip,
} = useInviteFirstAthlete();
</script>

<style scoped>
.invite-first-athlete-page {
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
  .invite-first-athlete-page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    min-height: 100dvh;
  }
}

.invite-first-athlete-page__container {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 35fr) minmax(0, 65fr);
  grid-template-areas: 'marketing form';
  align-items: stretch;
  gap: 0.75rem 2.5rem;
  width: 100%;
  max-width: 1440px;
  flex: 1;
  margin: 0 auto;
  padding: 2.5rem clamp(1.5rem, 4vw, 3rem) 2rem;
  box-sizing: border-box;
}

.invite-first-athlete-page__container :deep(.invite-first-athlete-marketing) {
  grid-area: marketing;
}

.invite-first-athlete-page__scene {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  border-radius: 20px;
}

.invite-first-athlete-page__scene-bg {
  position: absolute;
  inset: 0;
  background-color: var(--horizon-bg);
  background-size: cover;
  background-position: left center;
  background-repeat: no-repeat;
  transform: translateX(2%);
}

.invite-first-athlete-page__scene-overlay {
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

.invite-first-athlete-page__form-section {
  grid-area: form;
  position: relative;
  z-index: 2;
  display: flex;
  align-items: stretch;
  justify-content: center;
  width: 100%;
  padding: 0;
  background: transparent;
}

.invite-first-athlete-page__form-wrapper {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  max-width: 100%;
  flex: 1;
  min-height: 0;
}

.invite-first-athlete-page__form-card {
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  min-height: 100%;
  padding: 2rem 2.25rem 2rem;
  border-radius: 24px;
  background: #ffffff;
  color: #1a1a1a;
  box-shadow:
    0 32px 80px rgba(0, 0, 0, 0.45),
    0 8px 24px rgba(0, 0, 0, 0.2);
}

.invite-first-athlete-page__step {
  margin-bottom: 1.5rem;
}

.invite-first-athlete-page__form-header {
  margin-bottom: 1.25rem;
}

.invite-first-athlete-page__form-title {
  margin: 0 0 0.375rem;
  font-family: var(--font-heading);
  font-size: 1.125rem;
  font-weight: 700;
  line-height: 1.3;
  color: #111827;
}

.invite-first-athlete-page__form-description {
  margin: 0;
  font-family: var(--font-body);
  font-size: 0.875rem;
  line-height: 1.5;
  color: #6b7280;
}

.invite-first-athlete-page__step-label {
  display: block;
  margin-bottom: 0.75rem;
  font-family: var(--font-body);
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
}

.invite-first-athlete-page__progress {
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: #e5e7eb;
  overflow: hidden;
}

.invite-first-athlete-page__progress-bar {
  width: 75%;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--horizon-green-dark), var(--horizon-green));
}

.invite-first-athlete-page__form {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 1rem;
  min-height: 0;
}

.invite-first-athlete-page__field-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.invite-first-athlete-page__delivery {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 0.25rem;
}

.invite-first-athlete-page__delivery-title {
  margin: 0;
  font-family: var(--font-heading);
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.3;
  color: #111827;
}

.invite-first-athlete-page__delivery-options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.875rem;
}

.invite-first-athlete-page__actions {
  display: flex;
  gap: 1rem;
  margin-top: auto;
  padding-top: 0.5rem;
}

:deep(.invite-first-athlete-page__cta),
:deep(.invite-first-athlete-page__skip) {
  flex: 1;
  width: 50%;
}

@media (min-width: 769px) {
  .invite-first-athlete-page__container :deep(.invite-first-athlete-marketing) {
    height: 100%;
  }
}

@media (max-width: 1024px) {
  .invite-first-athlete-page__container {
    max-width: 1080px;
    gap: 0.75rem 2rem;
    padding: 2rem 1.5rem;
  }

  .invite-first-athlete-page__form-card {
    padding: 1.75rem 1.75rem 1.5rem;
  }
}

@media (max-width: 768px) {
  .invite-first-athlete-page {
    height: auto;
    overflow: visible;
  }

  .invite-first-athlete-page__container {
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

  .invite-first-athlete-page__container :deep(.invite-first-athlete-marketing),
  .invite-first-athlete-page__form-section {
    grid-area: auto;
    grid-column: auto;
  }

  .invite-first-athlete-page__scene {
    border-radius: 0;
  }

  .invite-first-athlete-page__form-section {
    order: 2;
    width: 100%;
    padding: 0 1rem 1rem;
    margin-top: -2rem;
    flex: none;
  }

  .invite-first-athlete-page__form-wrapper {
    max-width: 100%;
    flex: none;
  }

  .invite-first-athlete-page__form-card {
    border-radius: 20px;
    flex: none;
    min-height: auto;
  }

  .invite-first-athlete-page__form {
    flex: none;
  }

  .invite-first-athlete-page__field-row,
  .invite-first-athlete-page__delivery-options {
    grid-template-columns: 1fr;
  }

  .invite-first-athlete-page__actions {
    flex-direction: column;
    margin-top: 0.5rem;
    padding-top: 0;
  }

  :deep(.invite-first-athlete-page__cta),
  :deep(.invite-first-athlete-page__skip) {
    width: 100%;
  }
}
</style>
