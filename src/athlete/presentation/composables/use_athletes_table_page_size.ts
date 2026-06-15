import { nextTick, onMounted, onUnmounted, ref, watch, type Ref } from 'vue';

export const ATHLETES_TABLE_ROW_HEIGHT_PX = 72;
const MIN_PAGE_SIZE = 5;
const DEFAULT_INSIGHTS_HEIGHT = 112;
const TABLE_CHROME_ROWS = 2;
const RECALCULATE_DEBOUNCE_MS = 100;
const DESKTOP_MIN_WIDTH_PX = 1025;

function isDesktopViewport(): boolean {
  return window.matchMedia(`(min-width: ${DESKTOP_MIN_WIDTH_PX}px)`).matches;
}

export type UseAthletesTablePageSizeProps = {
  pageRef: Ref<HTMLElement | null>;
  searchInputRef: Ref<HTMLElement | null>;
  insightsRef: Ref<HTMLElement | null>;
};

export function useAthletesTablePageSize({
  pageRef,
  searchInputRef,
  insightsRef,
}: UseAthletesTablePageSizeProps) {
  const pageSize = ref(MIN_PAGE_SIZE);
  let resizeObserver: ResizeObserver | undefined;
  let recalculateTimer: ReturnType<typeof setTimeout> | undefined;
  let isRecalculationEnabled = false;

  function measureInsightsHeight(): number {
    if (!insightsRef.value) {
      return DEFAULT_INSIGHTS_HEIGHT;
    }

    return insightsRef.value.getBoundingClientRect().height;
  }

  function resolveLayoutPaddingBottom(): number {
    const page = pageRef.value;
    if (!page) {
      return 0;
    }

    const pageStyles = getComputedStyle(page);
    const pagePaddingBottom = parseFloat(pageStyles.paddingBottom) || 0;
    const qPage = page.closest('.q-page');
    const qPagePaddingBottom = qPage
      ? parseFloat(getComputedStyle(qPage).paddingBottom) || 0
      : 0;

    return pagePaddingBottom + qPagePaddingBottom;
  }

  function resolveAvailableHeight(): number | null {
    const searchInput = searchInputRef.value;
    if (!searchInput) {
      return null;
    }

    const searchInputBottom = searchInput.getBoundingClientRect().bottom;
    const insightsHeight = measureInsightsHeight();
    const layoutPaddingBottom = resolveLayoutPaddingBottom();

    return window.innerHeight - searchInputBottom - insightsHeight - layoutPaddingBottom;
  }

  function recalculate(): number {
    if (!isDesktopViewport()) {
      pageSize.value = MIN_PAGE_SIZE;
      return MIN_PAGE_SIZE;
    }

    const availableHeight = resolveAvailableHeight();
    if (availableHeight == null || availableHeight <= 0) {
      return pageSize.value;
    }

    const rowSlots = Math.floor(availableHeight / ATHLETES_TABLE_ROW_HEIGHT_PX);
    const nextPageSize = Math.max(MIN_PAGE_SIZE, rowSlots - TABLE_CHROME_ROWS);
    pageSize.value = nextPageSize;

    return nextPageSize;
  }

  async function resolveInitialPageSize(): Promise<number> {
    await nextTick();
    return recalculate();
  }

  function scheduleRecalculate(): void {
    if (!isRecalculationEnabled) {
      return;
    }

    if (recalculateTimer) {
      clearTimeout(recalculateTimer);
    }

    recalculateTimer = setTimeout(() => {
      recalculate();
    }, RECALCULATE_DEBOUNCE_MS);
  }

  function enableRecalculation(): void {
    isRecalculationEnabled = true;
  }

  function observeElement(element: HTMLElement | null): void {
    if (!resizeObserver || !element) {
      return;
    }

    resizeObserver.observe(element);
  }

  onMounted(() => {
    resizeObserver = new ResizeObserver(() => {
      scheduleRecalculate();
    });

    observeElement(pageRef.value);
    observeElement(searchInputRef.value);
    observeElement(insightsRef.value);

    window.addEventListener('resize', scheduleRecalculate);
  });

  watch(insightsRef, (element, _, onCleanup) => {
    if (!element) {
      return;
    }

    observeElement(element);

    onCleanup(() => {
      resizeObserver?.unobserve(element);
    });
  });

  onUnmounted(() => {
    if (recalculateTimer) {
      clearTimeout(recalculateTimer);
    }

    resizeObserver?.disconnect();
    window.removeEventListener('resize', scheduleRecalculate);
  });

  return {
    pageSize,
    recalculate,
    resolveInitialPageSize,
    enableRecalculation,
  };
}
