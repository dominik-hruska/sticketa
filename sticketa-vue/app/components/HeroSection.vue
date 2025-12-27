<template>
  <div class="container">
    <h1>
      <span>Custom stickers & labels</span><br />
      made for your brand.
    </h1>

    <div class="labels">
      <div v-for="item in badges" :key="item" class="label">
        <img :src="IconCheck" alt="Check icon" />
        <span>{{ item }}</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import IconCheck from "~/assets/images/icons/check.svg";

const badges = ["Made in EU", "Free shiping", "100% Custom design"];
</script>

<style lang="scss" scoped>
h1 {
  font-weight: $font-weight-bold;
  text-align: center;

  span {
    color: color(orange-200);
  }
}

.labels {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: space(16) space(32);
  font-weight: $font-weight-semibold;

  @include media-up(lg) {
    font-size: pxToRem(18);
  }

  .label {
    display: flex;
    align-items: center;
    gap: space(8);
  }
}
</style>
