<template>
  <aside class="horizon-sidebar">
    <div class="horizon-sidebar__header">
      <img
        :src="logoHorizontal"
        alt="Horizon"
        class="horizon-sidebar__logo"
      />
    </div>

    <nav class="horizon-sidebar__nav" aria-label="Main navigation">
      <ul class="horizon-sidebar__menu">
        <HorizonSidebarItem
          v-for="item in menuItems"
          :key="item.labelKey"
          :item="item"
        />
      </ul>
    </nav>

    <div class="horizon-sidebar__footer">
      <HorizonUserMenu />
    </div>
  </aside>
</template>

<script setup lang="ts">
import HorizonSidebarItem from '@horizon/menu/presentation/components/HorizonSidebarItem.vue';
import HorizonUserMenu from '@horizon/menu/presentation/components/HorizonUserMenu.vue';
import { useHorizonSidebar } from '@horizon/menu/presentation/components/horizon_sidebar';

const { logoHorizontal, menuItems } = useHorizonSidebar();
</script>

<style scoped>
.horizon-sidebar {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--horizon-sidebar-bg);
  color: var(--horizon-sidebar-text);
}

.horizon-sidebar__header {
  flex-shrink: 0;
  padding: 1.5rem 1.25rem 1rem;
}

.horizon-sidebar__logo {
  display: block;
  width: 100%;
  max-width: 180px;
  height: auto;
}

.horizon-sidebar__nav {
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem 0.75rem;
}

.horizon-sidebar__menu {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.horizon-sidebar__footer {
  flex-shrink: 0;
  padding: 0.75rem;
  border-top: 1px solid var(--horizon-sidebar-border);
}
</style>
