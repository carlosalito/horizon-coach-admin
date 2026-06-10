import { computed, ref } from 'vue';
import { useQuasar } from 'quasar';

export function useAuthenticatedLayout() {
  const $q = useQuasar();
  const drawerOpen = ref(false);

  const drawerWidth = computed(() => {
    if ($q.screen.sm || $q.screen.md) {
      return 260;
    }

    return 280;
  });

  const isMobile = computed(() => $q.screen.lt.sm);

  function toggleDrawer(): void {
    drawerOpen.value = !drawerOpen.value;
  }

  return {
    drawerOpen,
    drawerWidth,
    isMobile,
    toggleDrawer,
  };
}
