<template>
  <NuxtLink v-if="isLink" :to="props.to" :class="buttonClasses">
    <span>
      <slot />
    </span>
  </NuxtLink>
  <button v-else :type="props.type" :class="buttonClasses">
    <span>
      <slot />
    </span>
  </button>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import type { ButtonProps } from "~/types/components";

const props = withDefaults(defineProps<ButtonProps>(), {
  type: "button",
  secondary: false,
  small: false,
});

const isLink = computed(() => props.to !== undefined);
const buttonClasses = computed(() => [
  "btn",
  { "btn--secondary": props.secondary, "btn--small": props.small },
]);
</script>

<style lang="scss" scoped>
.btn {
  box-shadow: space(4) space(4) 0 0 color(black-800);
  border: pxToRem(2) solid color(black-800);
  border-radius: space(48);
  padding: space(16) space(32);
  font-size: pxToRem(20);
  font-weight: $font-weight-bold;
  background: color(white);
  color: color(black-800);
  width: fit-content;
  cursor: pointer;
  transition: all 0.2s ease-in-out;

  &:hover,
  &:focus-visible {
    box-shadow: none;
  }

  @include focus-ring($color: color(orange-200));
}

.btn--secondary {
  background: color(orange-200);
  color: color(white);
}

.btn--small {
  padding: space(8) space(16);
  font-size: pxToRem(14);
}
</style>
