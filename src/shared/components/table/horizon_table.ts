import { computed } from 'vue';

export type HorizonTableColumnAlign = 'left' | 'center' | 'right';

export type HorizonTableColumn = {
  key: string;
  label: string;
  align?: HorizonTableColumnAlign;
};

export type HorizonTablePagination = {
  label: string;
  currentPage: number;
  totalPages: number;
  pageNumbers: number[];
};

export type HorizonTableProps<TRow extends object> = {
  columns: HorizonTableColumn[];
  rows: TRow[];
  rowKey?: string | ((row: TRow, index: number) => string | number);
  emptyMessage?: string;
  pagination?: HorizonTablePagination;
  rowClass?: (row: TRow, index: number) => string | Record<string, boolean> | null | undefined;
};

export type HorizonTableCellSlotProps<TRow extends object> = {
  row: TRow;
  column: HorizonTableColumn;
  rowIndex: number;
  value: unknown;
};

type ResolvedHorizonTableProps<TRow extends object> = {
  readonly columns: HorizonTableColumn[];
  readonly rows: TRow[];
  readonly rowKey: string | ((row: TRow, index: number) => string | number) | undefined;
  readonly emptyMessage: string;
  readonly pagination: HorizonTablePagination | undefined;
  readonly rowClass: ((row: TRow, index: number) => string | Record<string, boolean> | null | undefined) | undefined;
};

export function useHorizonTable<TRow extends object>(
  props: ResolvedHorizonTableProps<TRow>,
  emit: {
    (event: 'row-click', row: TRow, index: number): void;
    (event: 'page-change', page: number): void;
    (event: 'previous-page'): void;
    (event: 'next-page'): void;
  },
) {
  const hasPagination = computed(() => props.pagination != null);

  function resolveRowKey(row: TRow, index: number): string | number {
    if (typeof props.rowKey === 'function') {
      return props.rowKey(row, index);
    }

    if (typeof props.rowKey === 'string') {
      const value = (row as Record<string, unknown>)[props.rowKey];
      if (typeof value === 'string' || typeof value === 'number') {
        return value;
      }

      return index;
    }

    const fallback = (row as Record<string, unknown>)['id'];
    if (typeof fallback === 'string' || typeof fallback === 'number') {
      return fallback;
    }

    return index;
  }

  function getCellValue(row: TRow, column: HorizonTableColumn): unknown {
    return (row as Record<string, unknown>)[column.key];
  }

  function resolveRowClass(row: TRow, index: number): string | Record<string, boolean> | null | undefined {
    return props.rowClass?.(row, index);
  }

  function headerAlignClass(column: HorizonTableColumn): string {
    return column.align ? `horizon-table__header-cell--${column.align}` : '';
  }

  function cellAlignClass(column: HorizonTableColumn): string {
    return column.align ? `horizon-table__cell--${column.align}` : '';
  }

  function onRowClick(row: TRow, index: number): void {
    emit('row-click', row, index);
  }

  function onPageChange(page: number): void {
    emit('page-change', page);
  }

  function onPreviousPage(): void {
    emit('previous-page');
  }

  function onNextPage(): void {
    emit('next-page');
  }

  return {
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
  };
}
