<template>
  <section class="create-tenant-marketing">
    <div class="create-tenant-marketing__content">
      <header class="create-tenant-marketing__brand">
        <img
          class="create-tenant-marketing__logo"
          :src="logoHorizontal"
          alt="Horizon"
        />
      </header>

      <span class="create-tenant-marketing__badge">COMPLETE PLATFORM FOR COACHING BUSINESSES</span>

      <h1 class="create-tenant-marketing__headline">
        Your coaching business,
        <span class="create-tenant-marketing__headline-highlight">
          stronger, connected, and data-driven.
        </span>
      </h1>

      <p class="create-tenant-marketing__subheadline">
        Everything you need to engage athletes, manage your team, and deliver real results.
      </p>

      <ul class="create-tenant-marketing__benefits">
        <li
          v-for="benefit in benefits"
          :key="benefit.title"
          class="create-tenant-marketing__benefit"
        >
          <div class="create-tenant-marketing__benefit-icon">
            <q-icon :name="benefit.icon" size="22px" />
          </div>
          <div class="create-tenant-marketing__benefit-text">
            <strong>{{ benefit.title }}</strong>
            <p>{{ benefit.description }}</p>
          </div>
        </li>
      </ul>

      <footer class="create-tenant-marketing__microbenefits">
        <span v-for="(item, index) in microbenefits" :key="item">
          <q-icon name="check_circle" size="16px" class="q-mr-xs" />
          {{ item }}
          <span
            v-if="index < microbenefits.length - 1"
            class="create-tenant-marketing__microbenefits-sep"
          >
            |
          </span>
        </span>
      </footer>
    </div>
  </section>
</template>

<script setup lang="ts">
import logoHorizontal from '@horizon/assets/images/logo_horizontal.png';

const benefits = [
  {
    icon: 'groups',
    title: 'Community that connects',
    description: 'Create groups, spark interactions, and engage athletes every day.',
  },
  {
    icon: 'insights',
    title: 'Performance analytics',
    description: 'Track metrics, progress, and results with smart dashboards.',
  },
  {
    icon: 'school',
    title: 'Complete athlete management',
    description: 'Organize training, assessments, communication, and progress in one place.',
  },
] as const;

const microbenefits = [
  '7-day free trial',
  'No credit card required',
  'Set up in under 1 minute',
] as const;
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

.create-tenant-marketing__content {
  position: relative;
  max-width: 500px;
}

.create-tenant-marketing__brand {
  margin-bottom: 2.5rem;
}

.create-tenant-marketing__logo {
  display: block;
  width: min(100%, 220px);
  height: auto;
}

.create-tenant-marketing__badge {
  display: inline-block;
  padding: 0.375rem 0.875rem;
  border-radius: 999px;
  border: 1px solid var(--horizon-card-border);
  background: var(--horizon-card);
  backdrop-filter: blur(8px);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--horizon-green-light);
  margin-bottom: 1.5rem;
}

.create-tenant-marketing__headline {
  margin: 0 0 1.25rem;
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.create-tenant-marketing__headline-highlight {
  display: block;
  color: var(--horizon-green-light);
}

.create-tenant-marketing__subheadline {
  margin: 0 0 2.5rem;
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
  font-size: 0.9375rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.create-tenant-marketing__benefit-text p {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--horizon-text-muted);
}

.create-tenant-marketing__microbenefits {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 0.25rem;
  font-size: 0.8125rem;
  color: var(--horizon-text-muted);
}

.create-tenant-marketing__microbenefits-sep {
  margin: 0 0.5rem;
  opacity: 0.4;
}

@media (max-width: 768px) {
  .create-tenant-marketing {
    order: 1;
    padding: 2rem 1rem 3rem;
  }

  .create-tenant-marketing__content {
    max-width: 100%;
  }

  .create-tenant-marketing__brand {
    margin-bottom: 1.5rem;
  }

  .create-tenant-marketing__headline {
    font-size: 1.5rem;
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
    flex-direction: column;
    align-items: flex-start;
    gap: 0.375rem;
  }

  .create-tenant-marketing__microbenefits-sep {
    display: none;
  }
}
</style>
