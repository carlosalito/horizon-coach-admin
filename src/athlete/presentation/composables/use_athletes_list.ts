import { computed, nextTick, ref, watch, type Ref } from 'vue';
import { useQuasar } from 'quasar';
import { translate } from '@horizon/i18n/presentation/translation';
import { AppExceptions } from '@horizon/core/domain/entities/error/app_exceptions';
import { ServiceError } from '@horizon/core/domain/entities/error/service_error';
import { container } from '@horizon/core/di/container';
import type { UserEntity } from '@horizon/user/domain/entities/user_entity';
import { UserRole } from '@horizon/user/domain/entities/user_entity';
import type { UserListResultEntity } from '@horizon/user/domain/entities/user_list_result_entity';
import type { UserTeamSummaryEntity } from '@horizon/user/domain/entities/user_team_summary_entity';
import type { UserStatusFilter } from '@horizon/user/domain/repositories/user_repository';
import { GetUserTeamSummaryUseCase } from '@horizon/user/domain/use-cases/get_user_team_summary_use_case';
import { ListUsersUseCase } from '@horizon/user/domain/use-cases/list_users_use_case';
import type { HorizonTableColumn, HorizonTablePagination } from '@horizon/shared/components/table/horizon_table';

const ATHLETE_ROLE = UserRole.client;
const PAGE_SIZE_RELOAD_DEBOUNCE_MS = 150;

export type UseAthletesListProps = {
  pageSize: Ref<number>;
  resolveInitialPageSize: () => Promise<number>;
  enablePageSizeRecalculation: () => void;
};

export function useAthletesList({
  pageSize,
  resolveInitialPageSize,
  enablePageSizeRecalculation,
}: UseAthletesListProps) {
  const $q = useQuasar();
  const loading = ref(false);
  const isTableReady = ref(false);
  const search = ref('');
  const statusFilter = ref<UserStatusFilter>('all');
  const currentPage = ref(1);
  const listResult = ref<UserListResultEntity | null>(null);
  const teamSummary = ref<UserTeamSummaryEntity | null>(null);

  const listUsersUseCase = container.resolve(ListUsersUseCase);
  const getUserTeamSummaryUseCase = container.resolve(GetUserTeamSummaryUseCase);

  const athletes = computed<UserEntity[]>(() => listResult.value?.items ?? []);
  const totalAthletes = computed(() => listResult.value?.total ?? 0);
  const totalPages = computed(() => listResult.value?.totalPages ?? 1);
  const pageSizeFromResult = computed(() => listResult.value?.pageSize ?? pageSize.value);

  const paginationLabel = computed(() => {
    if (!listResult.value || listResult.value.total === 0) {
      return translate('athletes.pagination.empty');
    }

    return translate('athletes.pagination.showing', {
      count: String(listResult.value.items.length),
      total: String(listResult.value.total),
    });
  });

  const pageNumbers = computed(() =>
    Array.from({ length: totalPages.value }, (_, index) => index + 1),
  );

  const tableColumns = computed<HorizonTableColumn[]>(() => [
    { key: 'athlete', label: translate('athletes.table.athlete') },
    { key: 'phone', label: translate('athletes.table.phone') },
    { key: 'hub', label: translate('athletes.table.hub') },
    { key: 'status', label: translate('athletes.table.status') },
    { key: 'actions', label: translate('athletes.table.actions'), align: 'right' },
  ]);

  const tablePagination = computed<HorizonTablePagination>(() => ({
    label: paginationLabel.value,
    currentPage: currentPage.value,
    totalPages: totalPages.value,
    pageNumbers: pageNumbers.value,
  }));

  function resolveAthleteRowKey(row: UserEntity, index: number): string | number {
    return row.id ?? row.email ?? index;
  }

  function resolveAthleteRowClass(row: UserEntity): Record<string, boolean> {
    return { 'horizon-table__row--muted': !row.isActiveClient() };
  }

  const newEnrollmentsLabel = computed(() => {
    const count = teamSummary.value?.newEnrollmentsThisMonth ?? 0;

    return translate('athletes.insights.newEnrollmentsCount', { count: String(count) });
  });

  const growthLabel = computed(() => {
    const percentage = teamSummary.value?.growthPercentage ?? 0;

    return translate('athletes.insights.growth', { percentage: String(percentage) });
  });

  let searchDebounceTimer: ReturnType<typeof setTimeout> | undefined;
  let isPageSizeReloadEnabled = false;
  let pageSizeReloadTimer: ReturnType<typeof setTimeout> | undefined;
  let initialLoadPromise: Promise<void> | null = null;

  async function loadSummary(): Promise<void> {
    try {
      teamSummary.value = await getUserTeamSummaryUseCase.call({ role: ATHLETE_ROLE });
    } catch (error) {
      if (error instanceof ServiceError && error.message === AppExceptions.userListFailed) {
        $q.notify({
          type: 'negative',
          message: translate(`apiErrorResponse.${error.message}`),
        });
        return;
      }

      $q.notify({ type: 'negative', message: translate('generalError.unexpected') });
      throw error;
    }
  }

  async function fetchList(): Promise<void> {
    console.log('fetchList', currentPage.value, pageSize.value);

    listResult.value = await listUsersUseCase.call({
      page: currentPage.value,
      pageSize: pageSize.value,
      role: ATHLETE_ROLE,
      search: search.value,
      statusFilter: statusFilter.value,
    });

    if (listResult.value.page !== currentPage.value) {
      currentPage.value = listResult.value.page;
    }
  }

  async function loadList(): Promise<void> {
    loading.value = true;

    try {
      await fetchList();
    } catch (error) {
      if (error instanceof ServiceError && error.message === AppExceptions.userListFailed) {
        $q.notify({
          type: 'negative',
          message: translate(`apiErrorResponse.${error.message}`),
        });
        return;
      }

      $q.notify({ type: 'negative', message: translate('generalError.unexpected') });
      throw error;
    } finally {
      loading.value = false;
    }
  }

  async function loadInitial(): Promise<void> {
    if (initialLoadPromise) {
      return initialLoadPromise;
    }

    initialLoadPromise = (async () => {
      loading.value = true;

      try {
        await nextTick();
        await resolveInitialPageSize();
        await Promise.all([fetchList(), loadSummary()]);
        isTableReady.value = true;
      } catch (error) {
        if (error instanceof ServiceError && error.message === AppExceptions.userListFailed) {
          $q.notify({
            type: 'negative',
            message: translate(`apiErrorResponse.${error.message}`),
          });
          return;
        }

        $q.notify({ type: 'negative', message: translate('generalError.unexpected') });
        throw error;
      } finally {
        loading.value = false;
        isPageSizeReloadEnabled = true;
        enablePageSizeRecalculation();
      }
    })();

    return initialLoadPromise;
  }

  function setStatusFilter(filter: UserStatusFilter): void {
    if (statusFilter.value === filter) {
      return;
    }

    statusFilter.value = filter;
  }

  watch(statusFilter, () => {
    if (!isTableReady.value) {
      return;
    }

    currentPage.value = 1;
    void loadList();
  });

  function goToPage(page: number): void {
    if (page < 1 || page > totalPages.value || page === currentPage.value) {
      return;
    }

    currentPage.value = page;
    void loadList();
  }

  function goToPreviousPage(): void {
    goToPage(currentPage.value - 1);
  }

  function goToNextPage(): void {
    goToPage(currentPage.value + 1);
  }

  watch(pageSize, (nextPageSize, previousPageSize) => {
    if (!isPageSizeReloadEnabled || nextPageSize === previousPageSize) {
      return;
    }

    if (pageSizeReloadTimer) {
      clearTimeout(pageSizeReloadTimer);
    }

    pageSizeReloadTimer = setTimeout(() => {
      currentPage.value = 1;
      void loadList();
    }, PAGE_SIZE_RELOAD_DEBOUNCE_MS);
  });

  watch(search, () => {
    if (!isPageSizeReloadEnabled) {
      return;
    }

    if (searchDebounceTimer) {
      clearTimeout(searchDebounceTimer);
    }

    searchDebounceTimer = setTimeout(() => {
      currentPage.value = 1;
      void loadList();
    }, 300);
  });

  return {
    loading,
    isTableReady,
    search,
    statusFilter,
    currentPage,
    athletes,
    totalAthletes,
    totalPages,
    pageSize: pageSizeFromResult,
    pageNumbers,
    tableColumns,
    tablePagination,
    teamSummary,
    paginationLabel,
    newEnrollmentsLabel,
    growthLabel,
    resolveAthleteRowKey,
    resolveAthleteRowClass,
    loadInitial,
    setStatusFilter,
    goToPage,
    goToPreviousPage,
    goToNextPage,
  };
}
