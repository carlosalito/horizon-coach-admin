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
      bordered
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
  background: #f4f7f5;
}

.authenticated-layout__header {
  background: #020806;
  color: #ffffff;
}

.authenticated-layout__toolbar-title {
  font-family: var(--font-heading);
  font-size: 1.125rem;
  font-weight: 600;
}

.authenticated-layout__drawer :deep(.q-drawer__content) {
  background: #020806;
}

.authenticated-layout__content {
  background: #f4f7f5;
}
</style>
