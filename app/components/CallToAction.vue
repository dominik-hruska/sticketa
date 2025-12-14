<template>
  <div class="wrapper container">
    <h3>
      {{ props.titleLine1 }}<br />
      <span>{{ props.titleLine2 }}</span>
    </h3>

    <p v-if="props.description" class="mb-32">
      {{ props.description }}
    </p>

    <Button :to="props.btnLink">{{ props.btnText }}</Button>
  </div>
</template>

<script lang="ts" setup>
import Button from "./Button.vue";
import type { CallToActionProps } from "~/types/components";

const props = withDefaults(defineProps<CallToActionProps>(), {
  description: "",
});
</script>

<style lang="scss" scoped>
.wrapper {
  display: grid;
  place-items: center;
  text-align: center;

  h3 {
    text-align: center;
    font-weight: $font-weight-semibold;

    span {
      color: color(black-300);
    }
  }

  p {
    color: color(black-400);
    font-size: pxToRem(18);
    max-width: pxToRem(700);
    font-weight: $font-weight-medium;

    @include media-up(lg) {
      font-size: pxToRem(20);
    }
  }
}
</style>
