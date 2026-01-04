<template>
  <div class="container">
    <div class="products">
      <NuxtLink
        v-for="product in products"
        :key="product.title"
        class="product"
        :to="product.to">
        <h6>{{ product.title }}</h6>
        <img class="image" :src="product.image" :alt="product.title" />
      </NuxtLink>
    </div>

    <div class="guides">
      <NuxtLink
        v-for="guide in guides"
        :key="guide.title"
        class="guide"
        :to="guide.to">
        <h6>{{ guide.title }}</h6>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import stickerImg from "~/assets/images/products/sticker.png";
import labelImg from "~/assets/images/products/label.png";
import editorImg from "~/assets/images/products/editor.png";
import allProductsImg from "~/assets/images/products/all-products.png";
import type { GuideLink, ProductLink } from "~/types/components";

const products: ProductLink[] = [
  {
    title: "Stickers",
    image: stickerImg,
    to: "/stickers",
  },
  {
    title: "Labels",
    image: labelImg,
    to: "/labels",
  },
  {
    title: "Start designing",
    image: editorImg,
    to: "/editor",
  },
  {
    title: "All products",
    image: allProductsImg,
    to: "/products",
  },
];

const guides: GuideLink[] = [
  { title: "Guides & Tutorials", to: "/guides" },
  { title: "Material Guide", to: "/material-guide" },
  { title: "FAQ", to: "/faqs" },
];
</script>

<style lang="scss" scoped>
.products {
  display: grid;
  gap: space(8);
  margin-bottom: space(16);

  @include media-up(lg) {
    grid-template-columns: repeat(4, 1fr);
    gap: space(24);
    margin-bottom: space(32);
  }

  .product {
    padding: space(32) space(24);
    background: $gradient-black-100;
    border-radius: space(24);
    border: pxToRem(2) solid color(black-50);
    display: flex;
    align-items: center;
    justify-content: space-between;
    text-align: left;
    width: 100%;
    cursor: pointer;
    transition: all 0.2s ease;
    position: relative;
    @include media-up(lg) {
      flex-direction: column;
      gap: space(16);
      box-shadow: space(8) space(8) 0 0 color(black-800);

      &:hover,
      &:focus-visible {
        box-shadow: space(8) space(8) 0 0 color(orange-200);
        transform: translateY(-#{pxToRem(2)});
        outline: none;

        h6 {
          color: color(orange-200);
        }
      }
    }

    h6 {
      font-weight: $font-weight-semibold;
    }

    .image {
      height: space(64);
      position: absolute;
      right: space(32);

      @include media-up(lg) {
        position: relative;
        right: 0;
      }

      @include media-up(xxl) {
        height: auto;
      }
    }
  }
}

.guides {
  display: flex;
  gap: space(12);
  overflow-x: auto;
  margin-left: 0;
  padding: 0 space(24) space(12);
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;

  @include media-up(md) {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: space(24);
    padding: 0;
    overflow-x: visible;
  }

  .guide {
    padding: space(32) space(24);
    background: $gradient-black-100;
    border-radius: space(24);
    border: pxToRem(2) solid color(black-50);
    text-align: center;
    cursor: pointer;
    scroll-snap-align: start;
    flex: 0 0 pxToRem(220);
    min-width: pxToRem(200);
    white-space: nowrap;

    @include media-up(lg) {
      box-shadow: space(8) space(8) 0 0 color(black-100);
      transition: all 0.2s ease;
      flex: initial;
      min-width: auto;

      &:hover,
      &:focus-visible {
        box-shadow: space(8) space(8) 0 0 color(orange-200);
        transform: translateY(-#{pxToRem(2)});
        outline: none;
      }
    }
  }
}
</style>
