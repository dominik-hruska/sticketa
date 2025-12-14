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
      <div class="guide">
        <h6>Guides & Tutorials</h6>
      </div>
      <div class="guide">
        <h6>Material Guide</h6>
      </div>
      <div class="guide">
        <h6>FAQ</h6>
      </div>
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
      transition: all 0.2s ease;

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
  display: grid;
  gap: space(8);
  grid-template-columns: repeat(3, 1fr);

  @include media-up(lg) {
    gap: space(24);
  }

  .guide {
    padding: space(32) space(24);
    background: color(black-0);
    border-radius: space(24);
    border: pxToRem(2) solid color(black-50);
    text-align: center;
    cursor: pointer;

    @include media-up(lg) {
      box-shadow: space(8) space(8) 0 0 color(black-100);
      transition: all 0.2s ease;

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
