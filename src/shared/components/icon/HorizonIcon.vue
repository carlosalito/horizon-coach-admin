<template>
  <span
    class="icon horizon-icon"
    :style="sizeStyle"
    aria-hidden="true"
  >{{ glyph }}</span>
</template>

<script setup lang="ts">
import {
  useHorizonIcon,
  type HorizonIconProps,
} from '@horizon/shared/components/icon/horizon_icon';

const props = defineProps<HorizonIconProps>();

const { glyph, sizeStyle } = useHorizonIcon(props);
</script>

<style scoped>
.horizon-icon {
  display: inline-block;
  vertical-align: middle;
}
</style>
