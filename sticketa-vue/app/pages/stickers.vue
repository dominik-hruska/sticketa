<template>
  <div class="stack pt-32">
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
      <BlockShape
        v-for="shape in shapes"
        :key="shape.shape"
        :shape="shape.shape"
        :title="shape.title"
        :description="shape.description"
        :price-text="shape.priceText" />
    </div>

    <Review />
  </div>
</template>

<script setup lang="ts">
import Review from "~/components/Review.vue";
import BlockShape from "~/components/BlockShape.vue";
import type { BlockShapeProps } from "~/types/components";

const shapes: BlockShapeProps[] = [
  {
    shape: "square",
    title: "Square Stickers",
    description: "Great for bold logos and neat product labels.",
    priceText: "10 stickers from €90",
  },
  {
    shape: "rectangle",
    title: "Rectangle Stickers",
    description: "Perfect for packaging, addresses, and barcodes.",
    priceText: "10 stickers from €95",
  },
  {
    shape: "oval",
    title: "Oval Stickers",
    description: "Smooth, friendly look for badges and promos.",
    priceText: "10 stickers from €95",
  },
  {
    shape: "circle",
    title: "Circle Stickers",
    description: "Classic shape that fits icons and seals.",
    priceText: "10 stickers from €90",
  },
  {
    shape: "all",
    title: "Sticker Sheets",
    description: "Perfect for unique shapes and logo stickers.",
    priceText: "10 stickers from €90",
  },
];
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
