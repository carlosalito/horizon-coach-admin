<template>
  <section class="invite-first-athlete-marketing">
    <header class="invite-first-athlete-marketing__topbar">
      <img
        class="invite-first-athlete-marketing__logo"
        :src="logoHorizontal"
        alt="Horizon"
      />
    </header>

    <div class="invite-first-athlete-marketing__content">
      <h1 class="invite-first-athlete-marketing__headline">
        {{ headline }}
      </h1>

      <p class="invite-first-athlete-marketing__subheadline">
        {{ subheadline }}
      </p>

      <ul class="invite-first-athlete-marketing__benefits">
        <li
          v-for="benefit in benefits"
          :key="benefit.title"
          class="invite-first-athlete-marketing__benefit"
        >
          <div class="invite-first-athlete-marketing__benefit-icon">
            <q-icon :name="benefit.icon" size="22px" />
          </div>
          <div class="invite-first-athlete-marketing__benefit-text">
            <strong>{{ benefit.title }}</strong>
            <p>{{ benefit.description }}</p>
          </div>
        </li>
      </ul>

      <InviteFirstAthleteFirstStepsFooter />
    </div>
  </section>
</template>

<script setup lang="ts">
import InviteFirstAthleteFirstStepsFooter from '@horizon/tenant/presentation/components/InviteFirstAthleteFirstStepsFooter.vue';
import { useInviteFirstAthleteMarketing } from '@horizon/tenant/presentation/components/invite_first_athlete_marketing';

const { logoHorizontal, headline, subheadline, benefits } = useInviteFirstAthleteMarketing();
</script>

<style scoped>
.invite-first-athlete-marketing {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 0;
  padding: 0;
}

.invite-first-athlete-marketing__topbar {
  width: 100%;
  margin-bottom: 2.5rem;
}

.invite-first-athlete-marketing__content {
  position: relative;
  max-width: 500px;
}

.invite-first-athlete-marketing__logo {
  display: block;
  width: min(100%, 220px);
  height: auto;
  flex-shrink: 0;
}

.invite-first-athlete-marketing__headline {
  margin: 0 0 1rem;
  font-family: var(--font-heading);
  font-size: clamp(1.5rem, 2.2vw, 2rem);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.02em;
}

.invite-first-athlete-marketing__subheadline {
  margin: 0 0 2rem;
  font-family: var(--font-body);
  font-size: 1.0625rem;
  line-height: 1.6;
  color: var(--horizon-text-muted);
}

.invite-first-athlete-marketing__benefits {
  list-style: none;
  margin: 0 0 2rem;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.invite-first-athlete-marketing__benefit {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.125rem 1.25rem;
  border-radius: 14px;
  border: 1px solid var(--horizon-card-border);
  background: var(--horizon-card);
  backdrop-filter: blur(12px);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.2);
}

.invite-first-athlete-marketing__benefit-icon {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(53, 200, 74, 0.15);
  color: var(--horizon-green-light);
}

.invite-first-athlete-marketing__benefit-text strong {
  display: block;
  font-family: var(--font-heading);
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.invite-first-athlete-marketing__benefit-text p {
  margin: 0;
  font-family: var(--font-body);
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--horizon-text-muted);
}

@media (min-width: 769px) and (max-height: 900px) {
  .invite-first-athlete-marketing__topbar {
    margin-bottom: 1.5rem;
  }

  .invite-first-athlete-marketing__subheadline {
    margin-bottom: 1.5rem;
  }

  .invite-first-athlete-marketing__benefits {
    gap: 0.875rem;
    margin-bottom: 1.5rem;
  }

  .invite-first-athlete-marketing__benefit {
    padding: 0.875rem 1rem;
  }
}

@media (max-width: 768px) {
  .invite-first-athlete-marketing {
    order: 1;
    padding: 2rem 1rem 3rem;
  }

  .invite-first-athlete-marketing__content {
    max-width: 100%;
  }

  .invite-first-athlete-marketing__topbar {
    margin-bottom: 1.5rem;
  }

  .invite-first-athlete-marketing__headline {
    font-size: 1.375rem;
  }

  .invite-first-athlete-marketing__subheadline {
    font-size: 0.9375rem;
    margin-bottom: 1.5rem;
  }

  .invite-first-athlete-marketing__benefits {
    gap: 0.75rem;
    margin-bottom: 1.5rem;
  }

  .invite-first-athlete-marketing__benefit {
    padding: 0.875rem 1rem;
  }
}
</style>
