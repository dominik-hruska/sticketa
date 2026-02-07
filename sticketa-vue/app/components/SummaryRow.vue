<template>
  <div class="summary-row">
    <div class="summary-label">
      <slot name="label">{{ props.label }}</slot>
    </div>
    <div class="summary-value" :class="props.valueClass">
      <slot name="value">{{ props.value }}</slot>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { SummaryRowProps } from "~/types/components";

const props = withDefaults(defineProps<SummaryRowProps>(), {
  label: "",
  value: "",
  valueClass: "",
});
</script>

<style lang="scss" scoped>
.summary-row {
  display: flex;
  justify-content: space-between;
  gap: space(12);
  font-size: pxToRem(14);
  color: color(black-300);

  .summary-label {
    display: flex;
    flex-direction: column;
    gap: space(4);
    min-width: 0;
    flex: 1;

    :deep(p) {
      font-size: pxToRem(12);
      color: color(black-200);
    }
  }

  .summary-value {
    color: color(black-800);
    font-weight: $font-weight-semibold;
    text-align: right;
    white-space: nowrap;
  }
}
</style>
