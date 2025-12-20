<template>
  <div class="stack">
    <div class="hero container">
      <h2 class="mb-16">
        <span>Custom stickers</span><br />
        Made to create. Made to stick.
      </h2>

      <p class="description">
        Design. Upload. Stick it. Custom stickers — made just for you.
      </p>
    </div>

    <div class="wrapper-grid container">
      <BlockShape />
      <BlockShape rectangle />
      <BlockShape oval />
      <BlockShape circle />
    </div>

    <Review />
  </div>
</template>

<script setup lang="ts">
import Review from "~/components/Review.vue";
import BlockShape from "~/components/BlockShape.vue";
</script>

<style lang="scss" scoped>
.hero {
  text-align: center;

  h2 {
    font-weight: $font-weight-bold;

    span {
      color: color(orange-200);
    }
  }

  .description {
    font-size: pxToRem(20);
    color: color(black-300);
  }
}

.wrapper-grid {
  display: grid;
  gap: space(24);

  @include media-up(md) {
    grid-template-columns: 1fr 1fr 1fr;
  }
}
</style>
