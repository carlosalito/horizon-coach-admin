import logoHorizontal from '@horizon/assets/images/logo_horizontal.png';
import { useAuthenticatedUserStore } from '@horizon/stores/authenticated_user_store';
import { storeToRefs } from 'pinia';

export function useHorizonSidebar() {
  const authStore = useAuthenticatedUserStore();
  const { menuItems } = storeToRefs(authStore);

  return {
    logoHorizontal,
    menuItems,
  };
}
