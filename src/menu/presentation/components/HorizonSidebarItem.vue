<template>
  <li class="horizon-sidebar-item" :class="{ 'horizon-sidebar-item--nested': depth > 0 }">
    <component
      :is="hasChildren ? 'button' : 'router-link'"
      class="horizon-sidebar-item__trigger"
      :class="{
        'horizon-sidebar-item__trigger--active': isActive,
        'horizon-sidebar-item__trigger--expandable': hasChildren,
      }"
      :to="hasChildren ? undefined : item.route"
      :type="hasChildren ? 'button' : undefined"
      @click="hasChildren ? toggleExpanded() : undefined"
    >
      <span v-if="item.icon && depth === 0" class="horizon-sidebar-item__icon" aria-hidden="true">
        <HorizonIcon v-if="horizonIconName" :name="horizonIconName" size="20px" />
        <q-icon v-else :name="item.icon" size="20px" />
      </span>

      <span class="horizon-sidebar-item__label">{{ label }}</span>

      <q-icon
        v-if="hasChildren"
        class="horizon-sidebar-item__chevron"
        :class="{ 'horizon-sidebar-item__chevron--expanded': isExpanded }"
        name="expand_more"
        size="20px"
        aria-hidden="true"
      />
    </component>

    <ul
      v-if="hasChildren"
      class="horizon-sidebar-item__children"
      :class="{ 'horizon-sidebar-item__children--expanded': isExpanded }"
    >
      <HorizonSidebarItem
        v-for="child in item.children"
        :key="child.labelKey"
        :item="child"
        :depth="depth + 1"
      />
    </ul>
  </li>
</template>

<script setup lang="ts">
import HorizonIcon from '@horizon/shared/components/icon/HorizonIcon.vue';
import {
  useHorizonSidebarItem,
  type HorizonSidebarItemProps,
} from '@horizon/menu/presentation/components/horizon_sidebar_item';

defineOptions({
  name: 'HorizonSidebarItem',
});

const props = withDefaults(defineProps<HorizonSidebarItemProps>(), {
  depth: 0,
});

const {
  hasChildren,
  label,
  horizonIconName,
  isExpanded,
  isActive,
  toggleExpanded,
} = useHorizonSidebarItem(props);
</script>

<style scoped>
.horizon-sidebar-item {
  list-style: none;
}

.horizon-sidebar-item__trigger {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  min-height: 44px;
  padding: 0.625rem 0.875rem;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--horizon-sidebar-text-muted);
  font-family: var(--font-body);
  font-size: 0.9375rem;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.horizon-sidebar-item--nested .horizon-sidebar-item__trigger {
  padding-left: 2.75rem;
  font-size: 0.875rem;
}

.horizon-sidebar-item__trigger:hover {
  background: var(--horizon-sidebar-item-hover-bg);
  color: var(--horizon-sidebar-text);
}

.horizon-sidebar-item__trigger--active {
  background: var(--horizon-sidebar-item-hover-bg);
  color: var(--horizon-sidebar-text);
}

.horizon-sidebar-item__icon {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 20px;
  color: var(--horizon-sidebar-icon);
}

.horizon-sidebar-item__label {
  flex: 1;
  text-align: left;
}

.horizon-sidebar-item__chevron {
  flex-shrink: 0;
  color: var(--horizon-sidebar-text-muted);
  transition: transform 0.25s ease;
}

.horizon-sidebar-item__chevron--expanded {
  transform: rotate(180deg);
} 

.horizon-sidebar-item__children {
  overflow: hidden;
  max-height: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  transition: max-height 0.25s ease;
}

.horizon-sidebar-item__children--expanded {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  max-height: 500px;
  padding-top: 0.25rem;
}
</style>
