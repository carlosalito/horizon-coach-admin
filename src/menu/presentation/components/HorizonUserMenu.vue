<template>
  <button
    ref="triggerRef"
    type="button"
    class="horizon-user-menu__trigger"
    aria-haspopup="menu"
    :aria-expanded="menuOpen"
  >
    <q-avatar class="horizon-user-menu__avatar" size="40px" color="primary" text-color="white">
      <img v-if="user.avatarUrl" :src="user.avatarUrl" alt="">
      <span v-else>{{ userInitials }}</span>
    </q-avatar>

    <span class="horizon-user-menu__info">
      <span class="horizon-user-menu__name">{{ userName }}</span>
      <span class="horizon-user-menu__plan">{{ planLabel }}</span>
    </span>

    <q-icon
      class="horizon-user-menu__chevron"
      :class="{ 'horizon-user-menu__chevron--open': menuOpen }"
      name="expand_more"
      size="20px"
      aria-hidden="true"
    />
  </button>

  <q-menu
    v-model="menuOpen"
    :target="triggerRef ?? undefined"
    anchor="top middle"
    self="bottom middle"
    class="horizon-user-menu__popup"
    transition-show="jump-up"
    transition-hide="jump-down"
  >
    <div class="horizon-user-menu__header">
      <span class="horizon-user-menu__header-name">{{ userName }}</span>
      <span class="horizon-user-menu__header-plan">{{ planLabel }}</span>
    </div>

    <q-separator class="horizon-user-menu__separator" />

    <q-list class="horizon-user-menu__list">
      <q-item
        v-for="item in primaryMenuItems"
        :key="item.labelKey"
        clickable
        class="horizon-user-menu__item"
        @click="onMenuItemClick(item)"
      >
        <q-item-section avatar class="horizon-user-menu__item-icon">
          <HorizonIcon
            v-if="horizonIconName(item)"
            :name="horizonIconName(item)!"
            size="18px"
          />
          <q-icon
            v-else-if="materialIconName(item)"
            :name="materialIconName(item)!"
            size="18px"
          />
        </q-item-section>

        <q-item-section>{{ labelForItem(item) }}</q-item-section>

        <q-item-section
          v-if="item.action === UserMenuAction.language"
          side
          class="horizon-user-menu__language-meta"
        >
          <span class="horizon-user-menu__language-code">{{ currentLocaleCode }}</span>
          <q-icon name="chevron_right" size="18px" aria-hidden="true" />
        </q-item-section>

        <q-item-section
          v-if="item.action === UserMenuAction.theme"
          side
          class="horizon-user-menu__language-meta"
        >
          <span class="horizon-user-menu__language-code">{{ currentThemeLabel }}</span>
          <q-icon name="chevron_right" size="18px" aria-hidden="true" />
        </q-item-section>

        <q-menu
          v-if="item.action === UserMenuAction.language"
          anchor="top end"
          self="top start"
          class="horizon-user-menu__language-popup"
          transition-show="jump-left"
          transition-hide="jump-right"
        >
          <q-list class="horizon-user-menu__list">
            <q-item
              v-for="option in localeOptions"
              :key="option.locale"
              v-close-popup
              clickable
              class="horizon-user-menu__item"
              :disable="changingLocale === option.locale"
              @click="onLocaleSelect(option.locale)"
            >
              <q-item-section>{{ translate(option.ariaLabelKey) }}</q-item-section>
              <q-item-section v-if="isLocaleActive(option.locale)" side aria-hidden="true">
                <q-icon name="check" size="18px" color="primary" />
              </q-item-section>
            </q-item>
          </q-list>
        </q-menu>

        <q-menu
          v-if="item.action === UserMenuAction.theme"
          anchor="top end"
          self="top start"
          class="horizon-user-menu__language-popup"
          transition-show="jump-left"
          transition-hide="jump-right"
        >
          <q-list class="horizon-user-menu__list">
            <q-item
              v-for="option in themeOptions"
              :key="option.variant"
              v-close-popup
              clickable
              class="horizon-user-menu__item"
              @click="onThemeSelect(option.variant)"
            >
              <q-item-section>{{ translate(option.labelKey) }}</q-item-section>
              <q-item-section v-if="isThemeActive(option.variant)" side aria-hidden="true">
                <q-icon name="check" size="18px" color="primary" />
              </q-item-section>
            </q-item>
          </q-list>
        </q-menu>
      </q-item>
    </q-list>

    <q-separator class="horizon-user-menu__separator" />

    <q-list class="horizon-user-menu__list">
      <q-item
        v-for="item in footerMenuItems"
        :key="item.labelKey"
        clickable
        class="horizon-user-menu__item horizon-user-menu__item--danger"
        @click="onMenuItemClick(item)"
      >
        <q-item-section avatar class="horizon-user-menu__item-icon">
          <HorizonIcon
            v-if="horizonIconName(item)"
            :name="horizonIconName(item)!"
            size="18px"
          />
          <q-icon
            v-else-if="materialIconName(item)"
            :name="materialIconName(item)!"
            size="18px"
          />
        </q-item-section>
        <q-item-section>{{ labelForItem(item) }}</q-item-section>
      </q-item>
    </q-list>
  </q-menu>
</template>

<script setup lang="ts">
import HorizonIcon from '@horizon/shared/components/icon/HorizonIcon.vue';
import { useHorizonUserMenu } from '@horizon/menu/presentation/components/horizon_user_menu';

const {
  UserMenuAction,
  triggerRef,
  menuOpen,
  changingLocale,
  user,
  userInitials,
  userName,
  planLabel,
  primaryMenuItems,
  footerMenuItems,
  localeOptions,
  currentLocaleCode,
  isLocaleActive,
  themeOptions,
  currentThemeLabel,
  isThemeActive,
  labelForItem,
  horizonIconName,
  materialIconName,
  onMenuItemClick,
  onLocaleSelect,
  onThemeSelect,
  translate,
} = useHorizonUserMenu();
</script>

<style scoped>
.horizon-user-menu__trigger {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 0.625rem 0.75rem;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: var(--horizon-sidebar-text);
  cursor: pointer;
  transition: background 0.2s ease;
}

.horizon-user-menu__trigger:hover {
  background: var(--horizon-sidebar-trigger-hover-bg);
}

.horizon-user-menu__avatar {
  flex-shrink: 0;
  background: var(--horizon-sidebar-avatar-bg) !important;
  font-family: var(--font-body);
  font-size: 0.875rem;
  font-weight: 600;
}

.horizon-user-menu__info {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  text-align: left;
}

.horizon-user-menu__name {
  overflow: hidden;
  width: 100%;
  font-family: var(--font-body);
  font-size: 0.9375rem;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.horizon-user-menu__plan {
  font-family: var(--font-body);
  font-size: 0.8125rem;
  color: var(--horizon-sidebar-text-muted);
}

.horizon-user-menu__chevron {
  flex-shrink: 0;
  color: var(--horizon-sidebar-text-muted);
  transition: transform 0.2s ease;
}

.horizon-user-menu__chevron--open {
  transform: rotate(180deg);
}
</style>

<style>
.horizon-user-menu__popup {
  min-width: 240px;
  border: 1px solid var(--horizon-sidebar-border);
  border-radius: 12px;
  background: var(--horizon-sidebar-menu-bg) !important;
}

.horizon-user-menu__language-popup {
  min-width: 160px;
  border: 1px solid var(--horizon-sidebar-border);
  border-radius: 12px;
  background: var(--horizon-sidebar-menu-bg) !important;
}

.horizon-user-menu__header {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  padding: 0.875rem 1rem 0.75rem;
}

.horizon-user-menu__header-name {
  font-family: var(--font-body);
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--horizon-sidebar-menu-text);
}

.horizon-user-menu__header-plan {
  font-family: var(--font-body);
  font-size: 0.8125rem;
  color: var(--horizon-sidebar-text-muted);
}

.horizon-user-menu__separator {
  background: var(--horizon-sidebar-border) !important;
}

.horizon-user-menu__list {
  padding: 0.375rem;
}

.horizon-user-menu__item {
  min-height: 40px;
  border-radius: 8px;
  color: var(--horizon-sidebar-menu-item-text);
  font-family: var(--font-body);
  font-size: 0.875rem;
}

.horizon-user-menu__item:hover {
  background: var(--horizon-sidebar-item-hover-bg);
}

.horizon-user-menu__item--danger {
  color: var(--horizon-sidebar-danger);
}

.horizon-user-menu__item-icon {
  min-width: 28px;
  color: var(--horizon-sidebar-text-muted);
}

.horizon-user-menu__language-meta {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  color: var(--horizon-sidebar-text-muted);
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.horizon-user-menu__language-code {
  color: var(--horizon-sidebar-text-muted);
}
</style>
