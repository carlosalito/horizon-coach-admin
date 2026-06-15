<template>
  <q-page class="athletes-page">
    <div ref="pageRef" class="athletes-page__layout">
    <q-inner-loading :showing="loading" />

    <header class="athletes-page__header">
      <div class="athletes-page__header-top">
        <div>
          <h1 class="athletes-page__title">{{ translate('athletes.title') }}</h1>
          <p class="athletes-page__subtitle">{{ translate('athletes.subtitle') }}</p>
        </div>
        <HorizonButton
          active
          :label="translate('athletes.newAthlete')"
          icon="add"
        />
      </div>

      <div class="athletes-page__search-row">
        <div class="athletes-page__search">
          <HorizonIcon :name="HorizonIconType.Search" class="athletes-page__search-icon" size="20px" />
          <input
            ref="searchInputRef"
            v-model="search"
            type="search"
            class="athletes-page__search-input"
            :placeholder="translate('athletes.searchPlaceholder')"
          />
        </div>
        <HorizonButton
          :active="statusFilter !== 'all'"
          :label="translate('athletes.advancedFilters')"
          icon="filter_list"
          @click="filtersDrawerOpen = true"
        />
      </div>
    </header>

    <Teleport to="body">
      <Transition name="athletes-filters-slide">
        <div
          v-if="filtersDrawerOpen"
          class="athletes-page__filters-overlay"
          @click.self="filtersDrawerOpen = false"
        >
          <aside
            class="athletes-page__filters-drawer"
            role="dialog"
            aria-modal="true"
            :aria-label="translate('athletes.advancedFilters')"
          >
            <header class="athletes-page__filters-drawer-header">
              <h2 class="athletes-page__filters-drawer-title">
                {{ translate('athletes.advancedFilters') }}
              </h2>
              <HorizonButton
                label=""
                icon="close"
                :aria-label="translate('athletes.filters.close')"
                @click="filtersDrawerOpen = false"
              />
            </header>

            <section class="athletes-page__filters-drawer-section">
              <p class="athletes-page__filters-drawer-label">
                {{ translate('athletes.table.status') }}
              </p>
              <div class="athletes-page__filters-drawer-options" role="radiogroup">
                <HorizonButton
                  v-for="option in statusFilterOptions"
                  :key="option.value"
                  class="athletes-page__filter-option"
                  :active="statusFilter === option.value"
                  :label="translate(option.labelKey)"
                  @click="onStatusFilterClick(option.value)"
                />
              </div>
            </section>
          </aside>
        </div>
      </Transition>
    </Teleport>

    <section ref="tableSectionRef" class="athletes-page__table-section">
      <HorizonTableSkeletonShimmer v-if="!isTableReady" :row-count="pageSize" />
      <HorizonTable
        v-else
        :columns="tableColumns"
        :rows="athletes"
        :row-key="resolveAthleteRowKey"
        :row-class="resolveAthleteRowClass"
        :empty-message="translate('athletes.empty')"
        :pagination="tablePagination"
        @page-change="goToPage"
        @previous-page="goToPreviousPage"
        @next-page="goToNextPage"
      >
        <template #cell-athlete="{ row }">
          <div class="athletes-page__athlete-cell">
            <div
              v-if="row.imageProfile"
              class="athletes-page__avatar athletes-page__avatar--image"
            >
              <img :src="row.imageProfile" :alt="row.getDisplayName()" />
            </div>
            <div
              v-else
              class="athletes-page__avatar"
              :class="{ 'athletes-page__avatar--inactive': !row.isActiveClient() }"
            >
              {{ row.getInitials() }}
            </div>
            <div>
              <p class="athletes-page__athlete-name">{{ row.getDisplayName() }}</p>
              <p class="athletes-page__athlete-email">{{ row.email }}</p>
            </div>
          </div>
        </template>

        <template #cell-phone="{ row }">
          {{ row.phone }}
        </template>

        <template #cell-hub="{ row }">
          {{ row.getHubLabel() }}
        </template>

        <template #cell-status="{ row }">
          <span
            class="athletes-page__status-badge"
            :class="{
              'athletes-page__status-badge--active': row.isActiveClient(),
              'athletes-page__status-badge--inactive': !row.isActiveClient(),
            }"
          >
            {{
              row.isActiveClient()
                ? translate('athletes.status.active')
                : translate('athletes.status.inactive')
            }}
          </span>
        </template>

        <template #cell-actions>
          <HorizonButton
            label=""
            icon="more_vert"
            :aria-label="translate('athletes.table.actions')"
            @click.stop
          />
        </template>
      </HorizonTable>
    </section>

    <section ref="insightsRef" class="athletes-page__insights">
      <template v-if="teamSummary">
      <HorizonCard variant="primary" class="athletes-page__insight-card athletes-page__enrollment-card">
        <div class="athletes-page__insight-content">
          <p class="horizon-card__label">{{ translate('athletes.insights.newEnrollments') }}</p>
          <h3 class="horizon-card__title athletes-page__enrollment-title">{{ newEnrollmentsLabel }}</h3>
          <div class="athletes-page__insight-trend">
            <q-icon name="trending_up" size="16px" />
            <p>{{ growthLabel }}</p>
          </div>
        </div>
        <q-icon name="person_add" class="horizon-card__decoration athletes-page__enrollment-decoration" size="96px" />
      </HorizonCard>

      <HorizonCard class="athletes-page__insight-card athletes-page__summary-card">
        <p class="horizon-card__label horizon-card__label--muted athletes-page__summary-label">
          {{ translate('athletes.insights.teamSummary') }}
        </p>
        <div class="athletes-page__summary-stacked-bar">
          <div
            class="athletes-page__summary-stacked-segment athletes-page__summary-stacked-segment--active"
            :style="{ width: `${teamSummary.getActivePercentage()}%` }"
          />
          <div
            class="athletes-page__summary-stacked-segment athletes-page__summary-stacked-segment--inactive"
            :style="{ width: `${teamSummary.getInactivePercentage()}%` }"
          />
        </div>
        <div class="athletes-page__summary-stats">
          <div class="athletes-page__summary-stat">
            <span class="athletes-page__summary-stat-dot athletes-page__summary-stat-dot--active" />
            <span>{{ translate('athletes.insights.active') }}</span>
            <strong>
              {{ teamSummary.activeCount }} ({{ teamSummary.getActivePercentage() }}%)
            </strong>
          </div>
          <div class="athletes-page__summary-stat">
            <span class="athletes-page__summary-stat-dot athletes-page__summary-stat-dot--inactive" />
            <span>{{ translate('athletes.insights.inactive') }}</span>
            <strong>
              {{ teamSummary.inactiveCount }} ({{ teamSummary.getInactivePercentage() }}%)
            </strong>
          </div>
        </div>
      </HorizonCard>

      <HorizonCard class="athletes-page__insight-card athletes-page__broadcast-card">
        <div class="athletes-page__broadcast-inner">
          <div class="athletes-page__broadcast-icon">
            <HorizonIcon :name="HorizonIconType.Mail" size="18px" />
          </div>
          <div class="athletes-page__broadcast-body">
            <h4 class="athletes-page__broadcast-title">
              {{ translate('athletes.insights.broadcastTitle') }}
            </h4>
            <p class="athletes-page__broadcast-text">
              {{ translate('athletes.insights.broadcastDescription') }}
            </p>
            <HorizonButton
              class="athletes-page__broadcast-action"
              variant="link"
              :label="translate('athletes.insights.broadcastAction')"
            />
          </div>
        </div>
      </HorizonCard>
      </template>
      <template v-else>
        <HorizonCardSkeletonShimmer />
        <HorizonCardSkeletonShimmer />
        <HorizonCardSkeletonShimmer />
      </template>
    </section>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';
import { translate } from '@horizon/i18n/presentation/translation';
import { useAthletesList } from '@horizon/athlete/presentation/composables/use_athletes_list';
import { useAthletesTablePageSize } from '@horizon/athlete/presentation/composables/use_athletes_table_page_size';
import type { UserStatusFilter } from '@horizon/user/domain/repositories/user_repository';
import HorizonButton from '@horizon/shared/components/button/HorizonButton.vue';
import HorizonCard from '@horizon/shared/components/card/HorizonCard.vue';
import HorizonCardSkeletonShimmer from '@horizon/shared/components/card/HorizonCardSkeletonShimmer.vue';
import HorizonTable from '@horizon/shared/components/table/HorizonTable.vue';
import HorizonTableSkeletonShimmer from '@horizon/shared/components/table/HorizonTableSkeletonShimmer.vue';
import HorizonIcon from '@horizon/shared/components/icon/HorizonIcon.vue';
import { HorizonIcon as HorizonIconType } from '@horizon/shared/components/icon/horizon_icons';

const filtersDrawerOpen = ref(false);
const pageRef = ref<HTMLElement | null>(null);
const searchInputRef = ref<HTMLElement | null>(null);
const tableSectionRef = ref<HTMLElement | null>(null);
const insightsRef = ref<HTMLElement | null>(null);

const { pageSize, resolveInitialPageSize, enableRecalculation } = useAthletesTablePageSize({
  pageRef,
  searchInputRef,
  insightsRef,
});

const statusFilterOptions = [
  { value: 'all', labelKey: 'athletes.filters.all' },
  { value: 'active', labelKey: 'athletes.filters.active' },
  { value: 'inactive', labelKey: 'athletes.filters.inactive' },
] as const satisfies ReadonlyArray<{ value: UserStatusFilter; labelKey: string }>;

const {
  loading,
  isTableReady,
  search,
  statusFilter,
  athletes,
  tableColumns,
  tablePagination,
  teamSummary,
  newEnrollmentsLabel,
  growthLabel,
  resolveAthleteRowKey,
  resolveAthleteRowClass,
  loadInitial,
  setStatusFilter,
  goToPage,
  goToPreviousPage,
  goToNextPage,
} = useAthletesList({
  pageSize,
  resolveInitialPageSize,
  enablePageSizeRecalculation: enableRecalculation,
});

onMounted(() => {
  void loadInitial();
});

function onStatusFilterClick(filter: UserStatusFilter): void {
  setStatusFilter(filter);
}

function onFiltersDrawerKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    filtersDrawerOpen.value = false;
  }
}

watch(filtersDrawerOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : '';

  if (open) {
    window.addEventListener('keydown', onFiltersDrawerKeydown);
    return;
  }

  window.removeEventListener('keydown', onFiltersDrawerKeydown);
});

onUnmounted(() => {
  document.body.style.overflow = '';
  window.removeEventListener('keydown', onFiltersDrawerKeydown);
});
</script>

<style scoped>
.athletes-page {
  min-height: 100%;
  background: var(--horizon-page-bg);
}

.athletes-page__layout {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  padding-bottom: 1.25rem;
  box-sizing: border-box;
}

.athletes-page__header {
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem 2.5rem;
  background: color-mix(in srgb, var(--horizon-page-bg) 80%, transparent);
  backdrop-filter: blur(12px);
}

.athletes-page__header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.athletes-page__title {
  margin: 0;
  font-family: var(--font-heading);
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 2rem;
  color: var(--horizon-text);
}

.athletes-page__subtitle {
  margin: 0.25rem 0 0;
  font-family: var(--font-body);
  font-size: 0.875rem;
  line-height: 1.25rem;
  color: var(--horizon-text-muted);
}

.athletes-page__search-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.athletes-page__search {
  position: relative;
  flex: 1;
  min-width: 0;
}

.athletes-page__search-icon {
  position: absolute;
  top: 50%;
  left: 0.75rem;
  transform: translateY(-50%);
  color: var(--horizon-text-muted);
}

.athletes-page__search-input {
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 2rem;
  border: 1px solid var(--horizon-card-border);
  border-radius: 9999px;
  background: var(--horizon-input-bg);
  font-family: var(--font-body);
  font-size: 0.875rem;
  color: var(--horizon-text);
  outline: none;
  transition: box-shadow 0.2s ease, border-color 0.2s ease;
}

.athletes-page__search-input:focus {
  border-color: transparent;
  box-shadow: 0 0 0 2px var(--horizon-primary);
}

.athletes-page__filters-overlay {
  position: fixed;
  inset: 0;
  z-index: 9000;
  display: flex;
  justify-content: flex-end;
  background: rgba(0, 0, 0, 0.4);
}

.athletes-page__filters-drawer {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 20rem;
  max-width: 90vw;
  height: 100%;
  padding: 1.5rem;
  background: var(--horizon-surface);
  border-left: 1px solid var(--horizon-card-border);
  box-shadow: -8px 0 24px rgba(0, 0, 0, 0.08);
}

.athletes-page__filters-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.athletes-page__filters-drawer-title {
  margin: 0;
  font-family: var(--font-heading);
  font-size: 1.125rem;
  font-weight: 700;
  line-height: 1.5rem;
  color: var(--horizon-text);
}

.athletes-page__filters-drawer-section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.athletes-page__filters-drawer-label {
  margin: 0;
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--horizon-text-muted);
}

.athletes-page__filters-drawer-options {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.5rem;
}

.athletes-page__filters-drawer-options :deep(.athletes-page__filter-option) {
  width: 100%;
  justify-content: flex-start;
  letter-spacing: 0.01em;
  text-transform: none;
}

.athletes-page__table-section {
  flex: 1 1 auto;
  padding: 1rem 2.5rem 1rem;
}

.athletes-page__athlete-cell {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.athletes-page__avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 9999px;
  background: var(--horizon-primary-dark);
  color: #ffffff;
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 700;
  flex-shrink: 0;
}

.athletes-page__avatar--image {
  overflow: hidden;
  padding: 0;
}

.athletes-page__avatar--image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.athletes-page__avatar--inactive {
  background: var(--horizon-surface-container-high);
  color: var(--horizon-text-muted);
  filter: grayscale(1);
}

.athletes-page__athlete-name {
  margin: 0;
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 700;
  color: var(--horizon-text);
}

.athletes-page__athlete-email {
  margin: 0.125rem 0 0;
  font-family: var(--font-body);
  font-size: 0.625rem;
  font-weight: 500;
  color: var(--horizon-text-muted);
}

.athletes-page__status-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-family: var(--font-body);
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.athletes-page__status-badge--active {
  border: 1px solid color-mix(in srgb, var(--horizon-primary) 20%, transparent);
  background: var(--horizon-button-primary-soft);
  color: var(--horizon-primary);
}

.athletes-page__status-badge--inactive {
  border: 1px solid var(--horizon-card-border);
  background: var(--horizon-surface-container-high);
  color: var(--horizon-text-muted);
}

.athletes-page__insights {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  flex-shrink: 0;
  margin-top: auto;
  padding: 0 2.5rem;
}

.athletes-page__insight-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
  padding: 1rem 1.25rem;
}

.athletes-page__enrollment-title {
  margin-bottom: 0.375rem;
  font-size: 1.25rem;
  line-height: 1.625rem;
}

.athletes-page__enrollment-decoration {
  right: -1.25rem;
  bottom: -1.25rem;
}

.athletes-page__insight-content {
  position: relative;
  z-index: 1;
}

.athletes-page__insight-trend {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  color: var(--horizon-card-foreground);
}

.athletes-page__insight-trend p {
  margin: 0;
  font-family: var(--font-body);
  font-size: 0.75rem;
  line-height: 1rem;
}

.athletes-page__summary-card {
  gap: 0.5rem;
}

.athletes-page__summary-label {
  margin-bottom: 0;
}

.athletes-page__summary-stacked-bar {
  display: flex;
  width: 100%;
  height: 0.375rem;
  overflow: hidden;
  border-radius: 9999px;
  background: var(--horizon-surface-container-high);
}

.athletes-page__summary-stacked-segment {
  height: 100%;
  transition: width 0.3s ease;
}

.athletes-page__summary-stacked-segment--active {
  background: var(--horizon-primary);
}

.athletes-page__summary-stacked-segment--inactive {
  background: var(--horizon-card-border);
}

.athletes-page__summary-stats {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.athletes-page__summary-stat {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-family: var(--font-body);
  font-size: 0.75rem;
  line-height: 1rem;
  color: var(--horizon-text-muted);
}

.athletes-page__summary-stat strong {
  margin-left: auto;
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--horizon-text);
}

.athletes-page__summary-stat-dot {
  flex-shrink: 0;
  width: 0.375rem;
  height: 0.375rem;
  border-radius: 9999px;
}

.athletes-page__summary-stat-dot--active {
  background: var(--horizon-primary);
}

.athletes-page__summary-stat-dot--inactive {
  background: var(--horizon-card-border);
}

.athletes-page__broadcast-inner {
  display: flex;
  align-items: flex-start;
  gap: 0.625rem;
}

.athletes-page__broadcast-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
  border-radius: 9999px;
  background: color-mix(in srgb, var(--horizon-primary-light) 40%, var(--horizon-bg-soft));
  color: var(--horizon-primary);
}

.athletes-page__broadcast-body {
  flex: 1;
  min-width: 0;
}

.athletes-page__broadcast-title {
  margin: 0;
  font-family: var(--font-body);
  font-size: 0.8125rem;
  font-weight: 700;
  line-height: 1.125rem;
  color: var(--horizon-text);
}

.athletes-page__broadcast-text {
  margin: 0.125rem 0 0;
  font-family: var(--font-body);
  font-size: 0.6875rem;
  line-height: 0.9375rem;
  color: var(--horizon-text-muted);
}

.athletes-page__broadcast-action {
  margin-top: 0.25rem;
}

@media (max-width: 1024px) {
  .athletes-page__insights {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .athletes-page__header,
  .athletes-page__table-section,
  .athletes-page__insights {
    padding-left: 1.25rem;
    padding-right: 1.25rem;
  }

  .athletes-page__header-top,
  .athletes-page__search-row {
    flex-direction: column;
    align-items: stretch;
  }

  :deep(.athletes-page__new-btn) {
    width: 100%;
    justify-content: center;
  }
}
</style>

<style>
.athletes-filters-slide-enter-active,
.athletes-filters-slide-leave-active {
  transition: opacity 0.25s ease;
}

.athletes-filters-slide-enter-active .athletes-page__filters-drawer,
.athletes-filters-slide-leave-active .athletes-page__filters-drawer {
  transition: transform 0.25s ease;
}

.athletes-filters-slide-enter-from,
.athletes-filters-slide-leave-to {
  opacity: 0;
}

.athletes-filters-slide-enter-from .athletes-page__filters-drawer,
.athletes-filters-slide-leave-to .athletes-page__filters-drawer {
  transform: translateX(100%);
}
</style>
