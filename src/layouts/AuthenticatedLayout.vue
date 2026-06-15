<template>
  <q-layout view="hHh Lpr lFf" class="authenticated-layout">
    <q-header v-if="isMobile" elevated class="authenticated-layout__header">
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          :aria-label="translate('navigation.sidebar.toggle')"
          @click="toggleDrawer"
        />
        <q-toolbar-title class="authenticated-layout__toolbar-title">
          Horizon
        </q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="drawerOpen"
      show-if-above
      :width="drawerWidth"
      :breakpoint="600"
      class="authenticated-layout__drawer"
    >
      <HorizonSidebar />
    </q-drawer>

    <q-page-container class="authenticated-layout__content">
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { translate } from '@horizon/i18n/presentation/translation';
import HorizonSidebar from '@horizon/menu/presentation/components/HorizonSidebar.vue';
import { useAuthenticatedLayout } from '@horizon/layouts/authenticated_layout';

const { drawerOpen, drawerWidth, isMobile, toggleDrawer } = useAuthenticatedLayout();
</script>

<style scoped>
.authenticated-layout {
  background: var(--horizon-page-bg);
}

.authenticated-layout__header {
  background: var(--horizon-sidebar-bg);
  color: var(--horizon-on-inverse-surface, #ffffff);
}

.authenticated-layout__toolbar-title {
  font-family: var(--font-heading);
  font-size: 1.125rem;
  font-weight: 600;
}

.authenticated-layout__drawer {
  border-right: 1px solid var(--horizon-sidebar-edge-border) !important;
}

.authenticated-layout__drawer :deep(.q-drawer__content) {
  background: var(--horizon-sidebar-bg);
}

.authenticated-layout__content {
  background: var(--horizon-page-bg);
}
</style>
