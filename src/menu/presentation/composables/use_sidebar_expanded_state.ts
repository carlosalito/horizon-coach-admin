const STORAGE_PREFIX = 'horizon-sidebar-expanded:';

type UseSidebarExpandedStateProps = {
  itemKey: string;
};

export function useSidebarExpandedState({ itemKey }: UseSidebarExpandedStateProps) {
  const storageKey = `${STORAGE_PREFIX}${itemKey}`;

  function readExpandedState(): boolean {
    if (typeof window === 'undefined') {
      return false;
    }

    return window.localStorage.getItem(storageKey) === 'true';
  }

  function persistExpandedState(expanded: boolean): void {
    if (typeof window === 'undefined') {
      return;
    }

    window.localStorage.setItem(storageKey, String(expanded));
  }

  return { readExpandedState, persistExpandedState };
}
