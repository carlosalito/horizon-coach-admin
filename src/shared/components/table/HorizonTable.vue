<template>
  <div class="horizon-table">
    <HorizonCard padding="none" class="horizon-table__card">
      <table class="horizon-table__table">
        <thead>
          <tr>
            <th
              v-for="column in columns"
              :key="column.key"
              class="horizon-table__header-cell"
              :class="headerAlignClass(column)"
            >
              {{ column.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(row, rowIndex) in rows"
            :key="resolveRowKey(row, rowIndex)"
            class="horizon-table__row"
            :class="resolveRowClass(row, rowIndex)"
            @click="onRowClick(row, rowIndex)"
          >
            <td
              v-for="column in columns"
              :key="`${resolveRowKey(row, rowIndex)}-${column.key}`"
              class="horizon-table__cell"
              :class="cellAlignClass(column)"
            >
              <slot
                :name="`cell-${column.key}`"
                :row="row"
                :column="column"
                :row-index="rowIndex"
                :value="getCellValue(row, column)"
              >
                {{ formatCellValue(getCellValue(row, column)) }}
              </slot>
            </td>
          </tr>
          <tr v-if="rows.length === 0" class="horizon-table__empty-row">
            <td :colspan="columns.length" class="horizon-table__empty">
              <slot name="empty">{{ emptyMessage }}</slot>
            </td>
          </tr>
        </tbody>
      </table>
    </HorizonCard>

    <div v-if="hasPagination && pagination" class="horizon-table__pagination">
      <p class="horizon-table__pagination-label">{{ pagination.label }}</p>
      <div class="horizon-table__pagination-controls">
        <HorizonButton
          class="horizon-table__page-btn horizon-table__page-btn--nav"
          label=""
          icon="chevron_left"
          :disable="pagination.currentPage <= 1"
          @click="onPreviousPage"
        />
        <HorizonButton
          v-for="page in pagination.pageNumbers"
          :key="page"
          class="horizon-table__page-btn"
          :class="{ 'horizon-table__page-btn--active': page === pagination.currentPage }"
          :label="String(page)"
          @click="onPageChange(page)"
        />
        <HorizonButton
          class="horizon-table__page-btn horizon-table__page-btn--nav"
          label=""
          icon="chevron_right"
          :disable="pagination.currentPage >= pagination.totalPages"
          @click="onNextPage"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts" generic="TRow extends object">
import HorizonButton from '@horizon/shared/components/button/HorizonButton.vue';
import HorizonCard from '@horizon/shared/components/card/HorizonCard.vue';
import {
  useHorizonTable,
  type HorizonTableColumn,
  type HorizonTablePagination,
} from '@horizon/shared/components/table/horizon_table';

export type { HorizonTableColumn, HorizonTablePagination };

const props = withDefaults(
  defineProps<{
    columns: HorizonTableColumn[];
    rows: TRow[];
    rowKey?: string | ((row: TRow, index: number) => string | number);
    emptyMessage?: string;
    pagination?: HorizonTablePagination;
    rowClass?: (row: TRow, index: number) => string | Record<string, boolean> | null | undefined;
  }>(),
  {
    emptyMessage: '',
  },
);

const emit = defineEmits<{
  'row-click': [row: TRow, index: number];
  'page-change': [page: number];
  'previous-page': [];
  'next-page': [];
}>();

const {
  hasPagination,
  resolveRowKey,
  getCellValue,
  resolveRowClass,
  headerAlignClass,
  cellAlignClass,
  onRowClick,
  onPageChange,
  onPreviousPage,
  onNextPage,
} = useHorizonTable(props, emit);

function formatCellValue(value: unknown): string {
  if (value == null) {
    return '';
  }

  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }

  return '';
}
</script>

<style scoped>
.horizon-table {
  width: 100%;
}

.horizon-table__card {
  overflow: hidden;
}

.horizon-table__table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.horizon-table__table thead tr {
  background: var(--horizon-card);
  border-bottom: 1px solid var(--horizon-card-border);
}

.horizon-table__header-cell {
  padding: 1rem 1.5rem;
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--horizon-text-muted);
}

.horizon-table__header-cell--right,
.horizon-table__cell--right {
  text-align: right;
}

.horizon-table__header-cell--center,
.horizon-table__cell--center {
  text-align: center;
}

.horizon-table__row {
  background: var(--horizon-surface);
  border-bottom: 1px solid var(--horizon-card-border);
  transition: background 0.2s ease;
}

.horizon-table__row:last-child {
  border-bottom: none;
}

.horizon-table__row:hover {
  background: var(--horizon-surface-container-high);
  cursor: pointer;
}

.horizon-table__row--muted {
  opacity: 0.7;
}

.horizon-table__cell {
  padding: 1rem 1.5rem;
  font-family: var(--font-body);
  font-size: 0.875rem;
  color: var(--horizon-text);
}

.horizon-table__empty {
  padding: 2rem 1.5rem !important;
  text-align: center;
  color: var(--horizon-text-muted);
  font-family: var(--font-body);
  font-size: 0.875rem;
}

.horizon-table__pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 1rem;
  padding: 0 0.5rem;
}

.horizon-table__pagination-label {
  margin: 0;
  font-family: var(--font-body);
  font-size: 0.875rem;
  color: var(--horizon-text-muted);
}

.horizon-table__pagination-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

:deep(.horizon-table__page-btn) {
  min-height: 2rem;
  min-width: 2rem;
  padding: 0 0.25rem !important;
  border-radius: 0.5rem;
  background: transparent !important;
  color: var(--horizon-text) !important;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  text-transform: none;
  box-shadow: none !important;
}

:deep(.horizon-table__page-btn:not(.horizon-table__page-btn--active):not(.q-btn--disabled):hover) {
  background: var(--horizon-button-primary-soft) !important;
  color: var(--horizon-button-primary) !important;
}

:deep(.horizon-table__page-btn--nav) {
  border: 1px solid var(--horizon-card-border);
  color: var(--horizon-text-muted) !important;
}

:deep(.horizon-table__page-btn--nav:not(.q-btn--disabled):hover) {
  border-color: color-mix(in srgb, var(--horizon-button-primary) 30%, var(--horizon-card-border)) !important;
}

:deep(.horizon-table__page-btn--nav .horizon-button__icon) {
  margin-right: 0;
}

:deep(.horizon-table__page-btn--active) {
  --q-primary: var(--horizon-brand-emphasis-bg);
  background-color: var(--horizon-brand-emphasis-bg) !important;
  color: var(--horizon-brand-emphasis-fg) !important;
  font-weight: 700;
}

@media (max-width: 768px) {
  .horizon-table__card {
    overflow-x: auto;
  }

  .horizon-table__table {
    min-width: 720px;
  }

  .horizon-table__pagination {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
