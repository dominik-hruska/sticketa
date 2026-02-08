<template>
  <div class="section-header">
    <span class="section-icon" aria-hidden="true" v-html="props.icon"></span>
    <h3 class="section-title">{{ props.title }}</h3>
  </div>
</template>

<script lang="ts" setup>
import type { OrderSectionHeaderProps } from "~/types/components";

const props = defineProps<OrderSectionHeaderProps>();
</script>

<style lang="scss" scoped>
.section-header {
  display: flex;
  align-items: center;
  gap: space(8);

  .section-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: color(black-800);

    :deep(svg) {
      width: pxToRem(20);
      height: pxToRem(20);
    }

    :deep(svg *) {
      stroke: currentColor;
    }
  }

  .section-title {
    font-size: pxToRem(16);
    font-weight: $font-weight-semibold;
    margin: 0;
  }
}
</style>
