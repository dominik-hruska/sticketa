<template>
  <div class="wrapper">
    <div class="shape-wrapper"><div class="square" /></div>

    <div class="low-wrapper">
      <div class="text mb-16">
        <p class="title mb-8">Square Stickers</p>
        <p>Perfect for unique shapes and logo stickers.</p>
      </div>

      <div class="price">
        <p>10 stickers from €90</p>
        <Button small>Detail</Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Button from "./Button.vue";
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

    .square {
      width: clamp(pxToRem(88), 12vw, pxToRem(128));
      height: clamp(pxToRem(88), 12vw, pxToRem(128));
      background: color(orange-200);
      border: space(4) solid color(black-600);
      box-shadow: pxToRem(7) pxToRem(10) 0 0 color(black-600);
    }

    .rectangle {
      border-radius: pxToRem(30);
    }

    .oval {
      border-radius: pxToRem(30);
    }

    .circle {
      border-radius: pxToRem(30);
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
