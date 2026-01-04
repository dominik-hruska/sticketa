<template>
  <div class="wrapper">
    <div
      v-for="(item, index) in quantityItems"
      :key="index"
      class="wrapper-quantity"
      :class="{ 'is-active': activeIndex === index }"
      @click="activeIndex = index">
      <span class="quantity-item">
        <img v-if="activeIndex === index" :src="IconCheckQuantity" alt="" />
        {{ item.quantity }}
      </span>
      <span class="price-item">{{ item.price }}</span>
      <span class="unit-item">{{ item.unit }}</span>
      <span class="sale-item">{{ item.sale }}</span>
    </div>
    <div class="wrapper-custom-quantity">
      <button
        type="button"
        class="title"
        :aria-expanded="customOpen"
        @click="customOpen = !customOpen">
        <span>Enter custom quantity</span>
        <img
          class="icon"
          :class="{ 'is-collapsed': !customOpen }"
          :src="IconArrowBasic"
          alt="" />
      </button>

      <div v-show="customOpen" class="custom-quantity">
        <span>0</span>
        <span>--</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import IconArrowBasic from "~/assets/images/icons/arrow-basic.svg";
import IconCheckQuantity from "~/assets/images/icons/check-quantity.svg";

const quantityItems = [
  { quantity: "50", price: "€55", unit: "€1.10/unit", sale: "- 5%" },
  { quantity: "100", price: "€95", unit: "€0.95/unit", sale: "- 10%" },
  { quantity: "250", price: "€200", unit: "€0.80/unit", sale: "- 15%" },
  { quantity: "500", price: "€360", unit: "€0.72/unit", sale: "- 20%" },
  { quantity: "1000", price: "€620", unit: "€0.62/unit", sale: "- 25%" },
];
const activeIndex = ref(0);
const customOpen = ref(false);
</script>

<style lang="scss" scoped>
.wrapper {
  border: pxToRem(1) solid color(black-50);
  border-radius: space(24);
  overflow: hidden;

  .wrapper-quantity {
    border-bottom: pxToRem(1) solid color(black-50);
    padding: space(8) space(16);
    display: grid;
    grid-template-columns:
      minmax(pxToRem(70), 1fr) minmax(pxToRem(50), 1fr) minmax(pxToRem(80), 1fr)
      auto;
    align-items: center;
    cursor: pointer;

    @include media-up(xl) {
      padding: space(8) space(24);
    }

    &:hover {
      background: color(black-0);
    }

    &.is-active {
      background: #cff7d3;
    }

    .quantity-item,
    .price-item {
      font-weight: $font-weight-semibold;
    }

    .quantity-item {
      display: inline-flex;
      align-items: center;
      position: relative;
      padding-left: space(24);

      img {
        position: absolute;
        left: 0;
        width: space(16);
        height: space(16);
      }
    }

    .unit-item {
      color: color(black-300);
      font-size: pxToRem(14);
    }

    .sale-item {
      font-size: pxToRem(12);
      background: #ecfdf3;
      border-radius: space(24);
      display: inline-flex;
      padding: space(4) space(8);
      color: #027a48;
      font-weight: $font-weight-medium;
    }
  }

  .wrapper-custom-quantity {
    .title {
      padding: space(8) space(24);
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      border: none;
      background: none;
      text-align: left;
      font: inherit;
      color: inherit;
      cursor: pointer;

      .icon {
        transition: transform 0.2s ease;
      }

      .icon.is-collapsed {
        transform: rotate(180deg);
      }
    }

    .custom-quantity {
      padding: space(8) space(24);
      border-top: pxToRem(1) solid color(black-50);
    }
  }
}
</style>
