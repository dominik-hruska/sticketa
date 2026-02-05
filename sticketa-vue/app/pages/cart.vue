<template>
  <div class="cart-page">
    <div class="container cart-header">
      <div class="title-block">
        <p>Your cart</p>
      </div>
    </div>

    <div class="container cart-grid">
      <section class="cart-items">
        <article v-for="item in lineItems" :key="item.id" class="cart-card">
          <div class="item-media">
            <img :src="previewImage" alt="Sticker preview" loading="lazy" />
          </div>

          <div class="item-body">
            <div class="item-top">
              <div class="item-info">
                <h6>{{ item.name }}</h6>
                <p class="meta">
                  <span>Shape: {{ item.shape }}</span>
                  <span class="dot">&middot;</span>
                  <span>Material: {{ item.material }}</span>
                </p>
                <p class="meta">
                  <span>Finish: {{ item.finish }}</span>
                  <span class="dot">&middot;</span>
                  <span>Size: {{ item.size }}</span>
                </p>
              </div>

              <div class="item-actions">
                <button type="button" class="icon-btn" aria-label="Remove item">
                  <img :src="trashIcon" alt="" />
                </button>
              </div>
            </div>

            <div class="item-bottom">
              <div class="qty-row">
                <div class="qty-controls">
                  <button
                    type="button"
                    class="qty-btn"
                    aria-label="Decrease quantity"
                    @click="updateQuantity(item.id, -1)">
                    -
                  </button>
                  <span class="qty-value">{{ item.quantity }}</span>
                  <button
                    type="button"
                    class="qty-btn"
                    aria-label="Increase quantity"
                    @click="updateQuantity(item.id, 1)">
                    +
                  </button>
                </div>
                <span class="unit-price">
                  {{ formatUnitPrice(item.pricePerUnit) }}
                </span>
              </div>

              <p class="item-total">{{ formatPrice(item.lineTotal) }}</p>
            </div>
          </div>
        </article>

        <NuxtLink class="back-link" to="/">
          <span
            class="back-icon"
            v-html="arrowRightIcon"
            aria-hidden="true"></span>
          <span>Back to shopping</span>
        </NuxtLink>
      </section>

      <aside class="summary-card">
        <h6>Order Summary</h6>

        <div class="summary-rows">
          <div class="row">
            <span>Subtotal (excl. VAT)</span>
            <span>{{ formatPrice(subtotalWithoutVat) }}</span>
          </div>
          <div class="row">
            <span>VAT (21 %)</span>
            <span>{{ formatPrice(vatAmount) }}</span>
          </div>
          <div class="row">
            <span>Shipping</span>
            <span>from {{ currencySymbol }}3</span>
          </div>
        </div>

        <div class="promo">
          <button
            v-if="!showPromoInput"
            type="button"
            class="promo-toggle"
            @click="showPromoInput = true">
            <img :src="discountIcon" alt="" />
            <span>I have a discount code</span>
          </button>
          <div v-else class="promo-form">
            <input type="text" placeholder="Enter code" class="promo-input" />
            <button type="button" class="promo-apply">Apply</button>
          </div>
        </div>

        <div class="summary-total">
          <div class="total-label">
            <span>Total</span>
            <small>incl. VAT (21 %)</small>
          </div>
          <span class="total-value">{{ formatPrice(total) }}</span>
        </div>

        <Button class="checkout-btn" secondary to="/checkout">
          Continue
        </Button>
      </aside>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from "vue";
import Button from "~/components/Button.vue";
import discountIcon from "~/assets/images/icons/discount.svg";
import trashIcon from "~/assets/images/icons/trash.svg";
import previewImage from "~/assets/images/products/sticker.png";
import arrowRightIcon from "~/assets/images/icons/arrow-right.svg?raw";
import type { CartItem, CartLineItem, CartQuantities } from "~/types/cart";

definePageMeta({
  layout: "cart",
});

const cartItems: CartItem[] = [
  {
    id: 1,
    name: "Logo Sticker",
    shape: "rounded",
    material: "matte",
    finish: "Premium gloss",
    size: "10x10 cm",
    quantity: 100,
    pricePerUnit: 0.9,
  },
  {
    id: 2,
    name: "Logo Sticker",
    shape: "rounded",
    material: "matte",
    finish: "Premium gloss",
    size: "10x10 cm",
    quantity: 100,
    pricePerUnit: 0.4,
  },
];

const MIN_QUANTITY = 1;
const currencySymbol = "\u20ac";
const vatRate = 0.21;

const showPromoInput = ref(false);
const initialQuantities = cartItems.reduce<CartQuantities>((acc, item) => {
  acc[item.id] = item.quantity;
  return acc;
}, {});
const quantities = ref<CartQuantities>(initialQuantities);

const lineItems = computed<CartLineItem[]>(() =>
  cartItems.map((item) => {
    const quantity = quantities.value[item.id] ?? item.quantity;
    return {
      ...item,
      quantity,
      lineTotal: item.pricePerUnit * quantity,
    };
  }),
);

const updateQuantity = (id: number, delta: number) => {
  const current = quantities.value[id] ?? MIN_QUANTITY;
  const nextValue = Math.max(MIN_QUANTITY, current + delta);
  if (nextValue === quantities.value[id]) return;

  quantities.value[id] = nextValue;
};

const subtotalWithVat = computed(() =>
  lineItems.value.reduce((sum, item) => sum + item.lineTotal, 0),
);

const subtotalWithoutVat = computed(
  () => subtotalWithVat.value / (1 + vatRate),
);

const vatAmount = computed(
  () => subtotalWithVat.value - subtotalWithoutVat.value,
);

const total = computed(() => subtotalWithVat.value);

const formatPrice = (value: number) => `${currencySymbol}${value.toFixed(2)}`;

const formatUnitPrice = (value: number) => `${formatPrice(value)} / pc`;
</script>

<style lang="scss" scoped>
.cart-page {
  padding: space(32) 0 space(64);
  background: color(white);

  .cart-header {
    display: flex;
    flex-direction: column;
    gap: space(16);
    margin-bottom: space(32);

    .title-block {
      p {
        font-size: pxToRem(20);
        font-weight: $font-weight-bold;
      }
    }
  }

  .cart-grid {
    display: grid;
    gap: space(32);
    align-items: start;

    @include media-up(lg) {
      grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    }
  }

  .cart-items {
    display: grid;
    gap: space(16);
  }

  .cart-card {
    position: relative;
    background: color(white);
    border: pxToRem(1) solid color(black-50);
    border-radius: space(24);
    padding: pxToRem(20);
    display: grid;
    gap: space(16);
    align-items: start;

    @include media-up(md) {
      grid-template-columns: auto 1fr;
    }
  }

  .item-media {
    width: pxToRem(80);
    height: pxToRem(80);
    background: $gradient-black-100;
    border-radius: space(16);
    border: pxToRem(1) solid color(black-50);
    display: flex;
    align-items: center;
    justify-content: center;

    img {
      width: 70%;
      height: auto;
      display: block;
    }
  }

  .item-body {
    display: grid;
    gap: space(16);
  }

  .item-top {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: space(16);
  }

  .item-info {
    padding-right: pxToRem(56);

    @include media-up(md) {
      padding-right: 0;
    }

    h6 {
      font-weight: $font-weight-bold;
      margin-bottom: space(4);
    }

    .meta {
      font-size: pxToRem(14);
      color: color(black-300);
      display: flex;
      flex-wrap: wrap;
      gap: space(8);
      align-items: center;
    }

    .dot {
      color: color(black-100);
    }
  }

  .item-actions {
    display: flex;
    gap: space(8);
    position: absolute;
    top: space(16);
    right: space(16);

    @include media-up(md) {
      position: static;
    }
  }

  .icon-btn {
    width: pxToRem(40);
    height: pxToRem(40);
    border-radius: 50%;
    border: none;
    background: color(black-0);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: transform 0.2s ease;

    img {
      width: pxToRem(18);
      height: pxToRem(18);
      display: block;
    }

    &:hover,
    &:focus-visible {
      border: pxToRem(1) solid color(orange-200);
      transform: translateY(pxToRem(-1));
    }

    @include focus-ring($color: color(orange-200));
  }

  .item-bottom {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: space(16);
  }

  .qty-row {
    display: flex;
    align-items: center;
    gap: space(12);
    flex-wrap: wrap;
  }

  .qty-controls {
    display: inline-flex;
    align-items: center;
    gap: space(8);
    background: color(black-0);
    border-radius: space(48);
    padding: space(4) space(8);
    border: pxToRem(1) solid color(black-50);
  }

  .qty-btn {
    width: pxToRem(32);
    height: pxToRem(32);
    border-radius: 50%;
    border: pxToRem(1) solid color(black-50);
    background: color(white);
    font-weight: $font-weight-bold;
    font-size: pxToRem(16);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: border-color 0.2s ease;

    &:hover,
    &:focus-visible {
      border-color: color(black-800);
    }

    @include focus-ring($color: color(orange-200));
  }

  .qty-value {
    width: pxToRem(48);
    text-align: center;
    font-weight: $font-weight-semibold;
  }

  .unit-price {
    font-size: pxToRem(14);
    color: color(black-300);
  }

  .item-total {
    font-weight: $font-weight-bold;
    font-size: pxToRem(20);
  }

  .back-link {
    display: inline-flex;
    align-items: center;
    gap: space(8);
    color: color(orange-200);
    font-weight: $font-weight-semibold;
    width: fit-content;

    &:hover {
      text-decoration: underline;
    }

    @include focus-ring($color: color(orange-200));

    .back-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: inherit;

      :deep(svg) {
        width: pxToRem(16);
        height: pxToRem(16);
        transform: rotate(180deg);
      }

      :deep(path) {
        stroke: currentColor;
      }
    }
  }

  .summary-card {
    background: color(black-0);
    border: pxToRem(1) solid color(black-50);
    border-radius: space(24);
    padding: space(24);
    display: grid;
    gap: space(16);

    h6 {
      font-weight: $font-weight-bold;
    }
  }

  .summary-rows {
    display: grid;
    gap: space(8);

    .row {
      display: flex;
      justify-content: space-between;
      font-size: pxToRem(14);
      color: color(black-300);

      span:last-child {
        color: color(black-800);
        font-weight: $font-weight-semibold;
      }
    }
  }

  .promo {
    border-top: pxToRem(1) solid color(black-50);
    padding-top: space(16);
  }

  .promo-toggle {
    display: inline-flex;
    align-items: center;
    gap: space(8);
    border: none;
    background: none;
    color: color(black-300);
    font-weight: $font-weight-semibold;
    cursor: pointer;

    img {
      width: pxToRem(18);
      height: pxToRem(18);
    }

    &:hover,
    &:focus-visible {
      color: color(black-800);
    }

    @include focus-ring($color: color(orange-200));
  }

  .promo-form {
    display: flex;
    gap: space(8);
    flex-wrap: wrap;
  }

  .promo-input {
    flex: 1 1 pxToRem(160);
    border: pxToRem(1) solid color(black-50);
    border-radius: space(12);
    padding: pxToRem(10) space(12);
    font-size: pxToRem(14);
    font-family: $font-body;
    color: color(black-800);

    &:focus-visible {
      outline: pxToRem(2) solid color(orange-200);
      outline-offset: pxToRem(2);
    }
  }

  .promo-apply {
    border: pxToRem(1) solid color(black-800);
    background: color(black-800);
    color: color(white);
    border-radius: space(48);
    padding: pxToRem(10) space(16);
    font-weight: $font-weight-semibold;
    cursor: pointer;
    font-size: pxToRem(14);
    box-shadow: none;
    transition: transform 0.2s ease;

    &:hover,
    &:focus-visible {
      transform: translateY(pxToRem(-1));
    }

    @include focus-ring($color: color(orange-200));
  }

  .summary-total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: pxToRem(1) solid color(black-50);
    padding-top: space(16);
    gap: space(12);

    .total-label {
      display: flex;
      flex-direction: column;
      gap: space(4);
      font-weight: $font-weight-semibold;

      small {
        font-size: pxToRem(12);
        color: color(black-300);
        font-weight: $font-weight-medium;
      }
    }

    .total-value {
      font-size: pxToRem(24);
      font-weight: $font-weight-bold;
    }
  }

  .checkout-btn {
    width: 100%;
    justify-content: center;
    text-align: center;
  }
}
</style>
