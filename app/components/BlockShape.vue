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
  width: 400px;
  height: 360px;
  border-radius: space(24);
  display: grid;
  grid-template-rows: 1fr auto;

  .shape-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;

    .square {
      width: 100px;
      height: 100px;
      background: color(orange-200);
      border: space(4) solid color(black-600);
      box-shadow: 7px 10px 0 0 color(black-600);
    }
  }

  .low-wrapper {
    padding: space(24);
    align-content: end;
    border-top: pxToRem(1) solid color(black-100);

    .text {
      text-align: center;

      .title {
        font-weight: $font-weight-bold;
        font-size: pxToRem(20);
      }
    }

    .price {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }
}
</style>
