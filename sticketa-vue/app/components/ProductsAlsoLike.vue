<template>
  <div class="container">
    <div class="wrapper-text mb-24">
      <h4 class="mb-0">You may also like</h4>

      <NuxtLink to="/stickers" class="link">All stickers</NuxtLink>
    </div>

    <div class="wrapper-grid">
      <BlockShape
        v-for="shape in shapes"
        :key="shape.shape"
        :shape="shape.shape"
        :title="shape.title"
        :description="shape.description"
        :price-text="shape.priceText" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import BlockShape from "./BlockShape.vue";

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
];
</script>

<style lang="scss" scoped>
.wrapper-text {
  display: flex;
  justify-content: space-between;
  align-items: baseline;

  h4 {
    font-weight: $font-weight-semibold;
  }

  .link {
    text-decoration: underline;
    @include focus-ring($color: color(orange-200));

    &:hover {
      text-decoration: none;
    }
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
