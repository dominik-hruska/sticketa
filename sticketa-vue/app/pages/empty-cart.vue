<template>
  <div class="py-120">
    <div class="container empty-cart-content">
      <div class="empty-cart-icon">
        <img :src="emptyCartImage" alt="Empty cart" loading="lazy" />
      </div>
      <div class="empty-cart-text">
        <h1 class="mb-8">Your cart is empty</h1>
        <p>Start by adding some products that will make you happy.</p>
      </div>
      <Button class="empty-cart-button" secondary to="/">
        Go to the homepage
      </Button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import Button from "~/components/Button.vue";
import emptyCartImage from "~/assets/images/empty-cart.png";
</script>

<style lang="scss" scoped>
.empty-cart-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: space(24);

  .empty-cart-icon {
    width: pxToRem(96);
    height: pxToRem(96);
    display: flex;
    align-items: center;
    justify-content: center;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }

  .empty-cart-text {
    display: grid;
    gap: space(8);
    max-width: pxToRem(480);

    h1 {
      font-size: pxToRem(30);
      font-weight: $font-weight-bold;
      color: color(black-800);
    }

    p {
      font-size: space(16);
      color: color(black-300);
    }
  }

  .empty-cart-button {
    margin-top: space(8);
  }
}

@include media-up(md) {
  .empty-cart-content {
    .empty-cart-text {
      max-width: pxToRem(560);

      h1 {
        font-size: pxToRem(32);
      }

      p {
        font-size: pxToRem(18);
      }
    }

    .empty-cart-icon {
      width: pxToRem(112);
      height: pxToRem(112);
    }
  }
}
</style>
