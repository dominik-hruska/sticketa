<template>
  <div class="container">
    <div class="products">
      <button
        v-for="product in products"
        :key="product.title"
        class="product"
        type="button">
        <h6>{{ product.title }}</h6>
        <img class="image" :src="product.image" :alt="product.title" />
      </button>
    </div>

    <div class="guides">
      <button
        v-for="guide in guides"
        :key="guide.title"
        class="guide"
        type="button">
        <h6>{{ guide.title }}</h6>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import stickerImg from "~/assets/images/products/sticker.png";
import labelImg from "~/assets/images/products/label.png";
import editorImg from "~/assets/images/products/editor.png";
import allProductsImg from "~/assets/images/products/all-products.png";

const products = [
  {
    title: "Stickers",
    image: stickerImg,
  },
  {
    title: "Labels",
    image: labelImg,
  },
  {
    title: "Start designing",
    image: editorImg,
  },
  {
    title: "All products",
    image: allProductsImg,
  },
];

const guides = [
  { title: "Guides & Tutorials" },
  { title: "Material Guide" },
  { title: "FAQ" },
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
    background: color(black-0);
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
  gap: pxToRem(12);
  overflow-x: auto;
  margin-left: 0;
  padding: 0 space(24) pxToRem(12);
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
    background: color(black-0);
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
