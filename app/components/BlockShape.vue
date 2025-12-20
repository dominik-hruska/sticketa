<template>
  <div class="wrapper">
    <div class="shape-wrapper">
      <div :class="shapeClasses" />
    </div>

    <div class="low-wrapper">
      <div class="text mb-16">
        <p class="title mb-8">{{ props.title }}</p>
        <p>{{ props.description }}</p>
      </div>

      <div class="price">
        <p>{{ props.priceText }}</p>
        <Button small>Detail</Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import Button from "./Button.vue";
import type { BlockShapeProps } from "~/types/components";

const props = withDefaults(defineProps<BlockShapeProps>(), {
  shape: "square",
  square: false,
  rectangle: false,
  oval: false,
  circle: false,
  all: false,
  title: "Square Stickers",
  description: "Perfect for unique shapes and logo stickers.",
  priceText: "10 stickers from €90",
});

const shapeClasses = computed(() => {
  const variant =
    (props.rectangle && "rectangle") ||
    (props.oval && "oval") ||
    (props.circle && "circle") ||
    (props.all && "all") ||
    (props.square && "square") ||
    props.shape ||
    "square";

  return ["shape", variant];
});
</script>

<style lang="scss" scoped>
.wrapper {
  background: color(black-0);
  width: 100%;
  height: 100%;
  border-radius: space(24);
  display: grid;
  grid-template-rows: 1fr auto;
  gap: space(16);

  .shape-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: space(24);

    .shape {
      background: color(orange-200);
      border: space(4) solid color(black-600);
      box-shadow: pxToRem(7) pxToRem(10) 0 0 color(black-600);

      &.square {
        width: clamp(pxToRem(88), 12vw, pxToRem(128));
        height: clamp(pxToRem(88), 12vw, pxToRem(128));
      }

      &.rectangle {
        width: clamp(pxToRem(128), 16vw, pxToRem(176));
        height: clamp(pxToRem(88), 11vw, pxToRem(120));
        border-radius: pxToRem(30);
      }

      &.oval {
        width: clamp(pxToRem(144), 18vw, pxToRem(200));
        height: clamp(pxToRem(84), 10vw, pxToRem(112));
        border-radius: pxToRem(70);
      }

      &.circle {
        width: clamp(pxToRem(96), 12vw, pxToRem(136));
        height: clamp(pxToRem(96), 12vw, pxToRem(136));
        border-radius: 50%;
      }
    }
  }

  .low-wrapper {
    display: grid;
    gap: space(12);
    padding: space(24);
    border-top: pxToRem(1) solid color(black-100);
    align-content: start;

    .text {
      text-align: center;

      .title {
        font-weight: $font-weight-bold;
        font-size: pxToRem(20);
      }
    }

    .price {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: space(12);

      @include media-up(md) {
        justify-content: space-between;
      }
    }
  }
}
</style>
