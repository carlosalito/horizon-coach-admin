<template>
  <section class="create-tenant-marketing">
    <header class="create-tenant-marketing__topbar">
      <img
        class="create-tenant-marketing__logo"
        :src="logoHorizontal"
        alt="Horizon"
      />
      <div class="create-tenant-marketing__locale">
        <LocaleSwitcher />
      </div>
    </header>

    <div class="create-tenant-marketing__content">
      <span class="create-tenant-marketing__badge">{{ badge }}</span>

      <h1 class="create-tenant-marketing__headline">
        {{ headline }}
        <span class="create-tenant-marketing__headline-highlight">
          {{ headlineHighlight }}
        </span>
      </h1>

      <p class="create-tenant-marketing__subheadline">
        {{ subheadline }}
      </p>

      <ul class="create-tenant-marketing__benefits">
        <li
          v-for="benefit in benefits"
          :key="benefit.title"
          class="create-tenant-marketing__benefit"
        >
          <div class="create-tenant-marketing__benefit-icon">
            <HorizonIcon :name="benefit.icon" size="22px" />
          </div>
          <div class="create-tenant-marketing__benefit-text">
            <strong>{{ benefit.title }}</strong>
            <p>{{ benefit.description }}</p>
          </div>
        </li>
      </ul>

      <footer class="create-tenant-marketing__microbenefits">
        <template v-for="(item, index) in microbenefits" :key="item.text">
          <span
            v-if="index > 0"
            class="create-tenant-marketing__microbenefit-divider"
            aria-hidden="true"
          />
          <span class="create-tenant-marketing__microbenefit">
            <span class="create-tenant-marketing__microbenefit-icon">
              <HorizonIcon :name="item.icon" size="16px" />
            </span>
            {{ item.text }}
          </span>
        </template>
      </footer>
    </div>
  </section>
</template>

<script setup lang="ts">
import LocaleSwitcher from '@horizon/i18n/presentation/components/LocaleSwitcher.vue';
import HorizonIcon from '@horizon/shared/components/icon/HorizonIcon.vue';
import { useCreateTenantMarketing } from '@horizon/tenant/presentation/components/create_tenant_marketing';

const {
  logoHorizontal,
  badge,
  headline,
  headlineHighlight,
  subheadline,
  benefits,
  microbenefits,
} = useCreateTenantMarketing();
</script>

<style scoped>
.create-tenant-marketing {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 0;
  padding: 0;
}

.create-tenant-marketing__topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  margin-bottom: 2.5rem;
}

.create-tenant-marketing__locale {
  flex-shrink: 0;
  padding-right: clamp(0.75rem, 2vw, 1.5rem);
}

.create-tenant-marketing__content {
  position: relative;
  max-width: 500px;
}

.create-tenant-marketing__logo {
  display: block;
  width: min(100%, 220px);
  height: auto;
  flex-shrink: 0;
}

.create-tenant-marketing__badge {
  display: inline-block;
  padding: 0.375rem 0.875rem;
  border-radius: 999px;
  border: 1px solid var(--horizon-card-border);
  background: var(--horizon-card);
  backdrop-filter: blur(8px);
  font-family: var(--font-body);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--horizon-green-light);
  margin-bottom: 1.5rem;
}

.create-tenant-marketing__headline {
  margin: 0 0 1.25rem;
  font-family: var(--font-heading);
  font-size: clamp(1.5rem, 2.2vw, 2rem);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.02em;
}

.create-tenant-marketing__headline-highlight {
  display: block;
  color: var(--horizon-green-light);
}

.create-tenant-marketing__subheadline {
  margin: 0 0 2.5rem;
  font-family: var(--font-body);
  font-size: 1.0625rem;
  line-height: 1.6;
  color: var(--horizon-text-muted);
}

.create-tenant-marketing__benefits {
  list-style: none;
  margin: 0 0 2.5rem;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.create-tenant-marketing__benefit {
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

.create-tenant-marketing__benefit-icon {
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

.create-tenant-marketing__benefit-text strong {
  display: block;
  font-family: var(--font-heading);
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.create-tenant-marketing__benefit-text p {
  margin: 0;
  font-family: var(--font-body);
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--horizon-text-muted);
}

.create-tenant-marketing__microbenefits {
  display: grid;
  grid-template-columns: max-content 1.5rem max-content 1.5rem max-content;
  align-items: center;
  width: max-content;
  max-width: 100%;
  font-family: var(--font-body);
  font-size: 0.8125rem;
  color: var(--horizon-text-muted);
}

.create-tenant-marketing__microbenefit {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  white-space: nowrap;
  min-width: 0;
}

.create-tenant-marketing__microbenefit-icon {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 1.25rem;
  height: 1.25rem;
  line-height: 1;
}

.create-tenant-marketing__microbenefit-divider {
  display: block;
  width: 1px;
  height: 0.875rem;
  margin-inline: auto;
  background: rgba(255, 255, 255, 0.4);
}

@media (min-width: 769px) and (max-height: 900px) {
  .create-tenant-marketing__topbar {
    margin-bottom: 1.5rem;
  }

  .create-tenant-marketing__subheadline {
    margin-bottom: 1.5rem;
  }

  .create-tenant-marketing__benefits {
    gap: 0.875rem;
    margin-bottom: 1.5rem;
  }

  .create-tenant-marketing__benefit {
    padding: 0.875rem 1rem;
  }
}

@media (max-width: 768px) {
  .create-tenant-marketing {
    order: 1;
    padding: 2rem 1rem 3rem;
  }

  .create-tenant-marketing__content {
    max-width: 100%;
  }

  .create-tenant-marketing__topbar {
    flex-direction: column-reverse;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .create-tenant-marketing__locale {
    align-self: flex-end;
    padding-right: 0;
  }

  .create-tenant-marketing__headline {
    font-size: 1.375rem;
  }

  .create-tenant-marketing__subheadline {
    margin-bottom: 1.5rem;
    font-size: 0.9375rem;
  }

  .create-tenant-marketing__benefits {
    gap: 0.75rem;
    margin-bottom: 1.5rem;
  }

  .create-tenant-marketing__benefit {
    padding: 0.875rem 1rem;
  }

  .create-tenant-marketing__microbenefits {
    margin-inline: auto;
  }
}
</style>
