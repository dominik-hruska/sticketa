<template>
  <section>
    <div class="wrapper mb-16">
      <button
        type="button"
        class="guidelines-wrapper"
        :aria-expanded="guidelinesOpen"
        @click="guidelinesOpen = !guidelinesOpen">
        <div class="guidelines">
          <img :src="IconInformation" alt="" />
          <span>Guidelines for upload</span>
        </div>
        <img
          class="icon"
          :class="{ 'is-collapsed': !guidelinesOpen }"
          :src="IconArrowBasic"
          alt="" />
      </button>

      <div v-show="guidelinesOpen" class="content">
        <div
          v-for="item in guidelineItems"
          :key="item.label"
          class="content-info">
          <span>{{ item.label }}</span>
          <span>{{ item.value }}</span>
        </div>
      </div>
    </div>

    <div class="delivery mb-32">
      <div class="delivery-item">
        <span class="delivery-icon" v-html="IconStock" aria-hidden="true" />
        In Stock
      </div>
      <div class="delivery-item">
        <span class="delivery-icon" v-html="IconTime" aria-hidden="true" />
        2–4 days production
      </div>
      <div class="delivery-item">
        <span class="delivery-icon" v-html="IconTruck" aria-hidden="true" />
        Delivery: 3–6 days
      </div>
    </div>

    <p class="footnote">
      * Price varies depending on the production technique, print placement,
      product color and size, taxes, and shipping. See
      <a href="#" class="footnote-link">detailed info</a>.
    </p>
  </section>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import IconArrowBasic from "~/assets/images/icons/arrow-basic.svg";
import IconInformation from "~/assets/images/icons/information.svg";
import IconTruck from "~/assets/images/icons/truck.svg?raw";
import IconTime from "~/assets/images/icons/time.svg?raw";
import IconStock from "~/assets/images/icons/stock.svg?raw";

const guidelinesOpen = ref(false);
const guidelineItems = [
  { label: "Formats", value: "PDF, EPS, AI" },
  { label: "Resolution", value: "300 DPI" },
  { label: "Color Profile", value: "CMYK preferred (RGB accepted)" },
  { label: "Maximum file size", value: "50 MB" },
];
</script>

<style lang="scss" scoped>
.wrapper {
  padding: space(16);
  background: color(black-0);
  border-radius: space(24);
  border: pxToRem(1) solid color(black-100);
  display: grid;

  .guidelines-wrapper {
    display: inline-flex;
    justify-content: space-between;
    width: 100%;
    align-items: center;
    border: none;
    background: none;
    padding: 0;
    text-align: left;
    font: inherit;
    color: inherit;
    cursor: pointer;
    @include focus-ring($color: color(orange-200));

    .guidelines {
      display: inline-flex;
      align-items: center;
      gap: space(12);
      font-weight: $font-weight-semibold;
      font-family: $font-body;
      font-size: space(16);
    }

    .icon {
      transition: transform 0.2s ease;
    }

    .icon.is-collapsed {
      transform: rotate(180deg);
    }
  }

  .content {
    display: grid;
    gap: space(12);
    padding-top: space(16);
    font-weight: $font-weight-medium;

    .content-info {
      display: flex;
      justify-content: space-between;

      span {
        max-width: pxToRem(130);

        &:last-child {
          text-align: right;
        }
      }
    }
  }
}

.delivery {
  display: flex;
  flex-direction: column;
  gap: space(16);

  @include media-up(xl) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  .delivery-item {
    display: flex;
    gap: space(8);
    align-items: center;
    text-decoration: underline;
    color: color(black-300);

    .delivery-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;

      :deep(svg) {
        width: pxToRem(20);
        height: pxToRem(20);
        display: block;
      }
    }
  }
}

.footnote {
  font-size: space(12);
  color: color(black-200);

  .footnote-link {
    text-decoration: underline;

    &:hover {
      text-decoration: none;
    }
  }
}
</style>
