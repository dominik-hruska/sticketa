<template>
  <div class="order-confirmation">
    <div class="order-confirmation-main container">
      <section class="success">
        <div class="success-icon" aria-hidden="true" v-html="heartIcon"></div>
        <div class="success-text">
          <h1>Thank you for your order, {{ userName }}!</h1>
          <p>
            Once your order is handed over to the carrier, we will notify you by
            email.
          </p>
        </div>
      </section>

      <section class="order-card order-info">
        <div class="order-info-row">
          <div class="order-info-block">
            <p class="order-label">Order number</p>
            <div class="order-number">
              <span class="order-number-value">{{ orderNumber }}</span>
              <button
                type="button"
                class="icon-button"
                aria-label="Copy order number"
                @click="copyOrderNumber">
                <span class="icon" aria-hidden="true" v-html="copyIcon"></span>
              </button>
              <span v-if="copied" class="copy-status">Copied!</span>
            </div>
          </div>
          <div class="order-info-block order-info-block--right">
            <p class="order-label">Order date</p>
            <p class="order-value">{{ orderDate }}</p>
          </div>
        </div>
        <div class="order-info-row order-info-row--border">
          <p class="order-label">Estimated Delivery</p>
          <div class="order-delivery">
            <span class="icon" aria-hidden="true" v-html="truckIcon"></span>
            <p class="order-value">{{ estimatedDelivery }}</p>
          </div>
        </div>
      </section>

      <section class="order-card summary-card">
        <div class="summary-header">
          <h5>Order Summary</h5>
          <button
            type="button"
            class="summary-toggle"
            @click="showCartItems = !showCartItems">
            <span class="summary-link">{{ cartItems.length }} items in cart</span>
            <span
              class="toggle-icon"
              :class="{ 'is-open': showCartItems }"
              v-html="arrowBasicIcon"
              aria-hidden="true"></span>
          </button>
        </div>

        <div v-show="showCartItems" class="summary-items">
          <article
            v-for="item in cartItems"
            :key="item.id"
            class="summary-item">
            <div class="summary-thumb">
              <img :src="summaryImage" :alt="item.name" loading="lazy" />
            </div>
            <div class="summary-info">
              <p>{{ item.name }}</p>
              <span>
                {{ item.material }} · {{ item.finish }} · {{ item.size }} ·
                {{ item.quantity }} pcs
              </span>
              <strong class="summary-price">
                {{ formatPrice(item.price) }}
              </strong>
            </div>
          </article>
        </div>

        <div class="summary-section summary-prices">
          <SummaryRow
            label="Subtotal (excl. VAT)"
            :value="formatPrice(subtotalWithoutVat)" />
          <SummaryRow label="VAT (21 %)" :value="formatPrice(vatAmount)" />

          <div class="summary-extra">
            <SummaryRow>
              <template #label>
                <span>GLS — GLS BOX Cbweed Praha 3</span>
                <p>Vinohradská 2341/158, 130 00 Praha, Česko</p>
              </template>
              <template #value>
                <span :class="{ 'is-free': shipping === 0 }">
                  {{ shippingLabel }}
                </span>
              </template>
            </SummaryRow>
            <SummaryRow>
              <template #label>Credit card</template>
              <template #value>
                <span class="is-free">Free</span>
              </template>
            </SummaryRow>
          </div>
        </div>

        <div class="summary-total">
          <span class="total-label">Total</span>
          <div class="total-value">
            <span class="total-amount">{{ formatPrice(total) }}</span>
            <small>incl. VAT (21 %)</small>
          </div>
        </div>
      </section>

      <section class="order-card">
        <OrderSectionHeader :icon="userIcon" title="Contact Details" />
        <div class="contact-details">
          <p class="contact-details-name">Julie Kirchnerová</p>
          <p>Main Street 123</p>
          <p>110 00 Prague</p>
          <p>Czech Republic</p>
          <p class="contact-details-phone">+420 602 123 488</p>
        </div>
      </section>

      <section class="info-grid">
        <div class="order-card">
          <OrderSectionHeader :icon="truckIcon" title="Delivery Method" />
          <p class="muted-text">Same as contact details</p>
        </div>

        <div class="order-card">
          <OrderSectionHeader :icon="paymentIcon" title="Payment Method" />
          <div class="payment-details">
            <p class="payment-details-name">Credit Card</p>
            <p class="muted-text">— — — — 4242</p>
            <div class="payment-details-status">
              <span class="muted-text">Payment status</span>
              <span class="status status--success">Paid</span>
            </div>
          </div>
        </div>
      </section>

      <section class="order-card">
        <div class="cta-header">
          <p class="cta-title">Create an account to track your order</p>
          <p class="cta-text">
            Save your designs, track orders, and reorder easily. We'll use your
            order email.
          </p>
        </div>
        <div class="cta-row">
          <AtomTextInput
            v-model="email"
            id="order-email"
            label="E-mail"
            type="email"
            placeholder="your@mail.com"
            autocomplete="email"
            class="email-input" />
          <Button class="cta-apply" type="button">Create Account</Button>
        </div>
      </section>

      <section class="action-row">
        <Button type="button">Download invoice</Button>
        <Button secondary to="/">Continue shopping</Button>
      </section>

      <section class="support">
        <p>
          Questions about your order? Contact us at
          <a href="mailto:info@sticketa.com">info@sticketa.com</a>
          or call
          <a href="tel:+420777876522">+420 777 876 522</a>
        </p>
      </section>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, onBeforeUnmount, ref } from "vue";
import AtomTextInput from "~/components/AtomTextInput.vue";
import Button from "~/components/Button.vue";
import OrderSectionHeader from "~/components/OrderSectionHeader.vue";
import SummaryRow from "~/components/SummaryRow.vue";
import heartIcon from "~/assets/images/icons/heart.svg?raw";
import copyIcon from "~/assets/images/icons/copy.svg?raw";
import truckIcon from "~/assets/images/icons/truck.svg?raw";
import arrowBasicIcon from "~/assets/images/icons/arrow-basic.svg?raw";
import userIcon from "~/assets/images/icons/user.svg?raw";
import paymentIcon from "~/assets/images/icons/payment-card.svg?raw";
import summaryImage from "~/assets/images/products/sticker.png";
import { formatPrice } from "~/utils/currency";
import type { OrderConfirmationItem } from "~/types/order";

const cartItems: OrderConfirmationItem[] = [
  {
    id: 1,
    name: "Square Stickers",
    material: "Holographic",
    finish: "Premium matte",
    size: "3x3 cm",
    quantity: 200,
    price: 90,
  },
  {
    id: 2,
    name: "Rounded Stickers",
    material: "Vinyl",
    finish: "Premium gloss",
    size: "4x4 cm",
    quantity: 100,
    price: 40,
  },
];

const showCartItems = ref(true);
const copied = ref(false);
const email = ref("");

const orderNumber = "STK-2024-78542";
const orderDate = "January 6, 2026";
const estimatedDelivery = "Jan 14-18, 2026";
const userName = "Julie";

const vatRate = 0.21;
const shipping: number = 6;

const subtotalWithVat = computed(() =>
  cartItems.reduce((sum, item) => sum + item.price, 0),
);
const subtotalWithoutVat = computed(
  () => subtotalWithVat.value / (1 + vatRate),
);
const vatAmount = computed(
  () => subtotalWithVat.value - subtotalWithoutVat.value,
);
const total = computed(() => subtotalWithVat.value + shipping);
const shippingLabel = computed(() =>
  shipping === 0 ? "Free" : formatPrice(shipping),
);

let copyTimeout: ReturnType<typeof setTimeout> | null = null;

const copyOrderNumber = async () => {
  try {
    await navigator.clipboard.writeText(orderNumber);
  } catch {
    // Ignore clipboard errors and still show feedback.
  }

  copied.value = true;
  if (copyTimeout) {
    clearTimeout(copyTimeout);
  }
  copyTimeout = setTimeout(() => {
    copied.value = false;
  }, 2000);
};

onBeforeUnmount(() => {
  if (copyTimeout) {
    clearTimeout(copyTimeout);
  }
});
</script>

<style lang="scss" scoped>
.order-confirmation {
  background: color(white);
  padding: space(48) 0 space(64);

  .order-confirmation-main {
    max-width: pxToRem(768);
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: space(24);
  }

  .success {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: space(16);
    margin-bottom: space(16);

    h1 {
      font-size: pxToRem(24);
      font-weight: $font-weight-bold;
      margin-bottom: space(8);
    }

    p {
      color: color(black-300);
      font-size: pxToRem(14);
      max-width: pxToRem(512);
    }
  }

  .success-icon {
    width: pxToRem(64);
    height: pxToRem(64);
    border-radius: 50%;
    background: #dcfce7;
    color: #16a34a;
    display: grid;
    place-items: center;

    :deep(svg) {
      width: space(32);
      height: space(32);
    }
  }

  .order-card {
    background: color(black-0);
    border-radius: space(24);
    padding: space(24);
    display: flex;
    flex-direction: column;
    gap: space(16);
  }

  .order-info {
    gap: pxToRem(20);

    .order-info-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: space(16);
      flex-wrap: wrap;

      &--border {
        padding-top: space(16);
        border-top: pxToRem(1) solid color(black-50);
        flex-direction: column;
        justify-content: flex-start;
        align-items: flex-start;
      }
    }

    .order-info-block {
      display: flex;
      flex-direction: column;
      gap: space(8);

      &--right {
        text-align: right;
        min-width: pxToRem(144);
      }
    }
  }

  .order-label {
    font-size: pxToRem(12);
    color: color(black-300);
  }

  .order-value {
    font-weight: $font-weight-semibold;
  }

  .order-number {
    display: flex;
    align-items: center;
    gap: space(8);

    .order-number-value {
      font-weight: $font-weight-semibold;
    }
  }

  .icon-button {
    border: none;
    background: transparent;
    padding: space(4);
    border-radius: space(8);
    cursor: pointer;
    color: color(black-800);
    transition: background 0.2s ease;

    &:hover {
      background: color(black-50);
    }
  }

  .copy-status {
    font-size: pxToRem(12);
    color: #16a34a;
  }

  .order-delivery {
    display: flex;
    align-items: center;
    gap: space(8);

    .order-value {
      font-weight: $font-weight-semibold;
    }
  }

  .icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: color(black-800);

    :deep(svg) {
      width: pxToRem(20);
      height: pxToRem(20);
    }

    :deep(svg *) {
      stroke: currentColor;
    }
  }

  .summary-card {
    border: pxToRem(1) solid color(black-50);
    border-radius: space(32);
    padding: space(32);
    display: grid;
    gap: space(24);

    h5 {
      font-weight: $font-weight-bold;
      margin-bottom: 0;
    }
  }

  .summary-header {
    display: grid;
    gap: space(16);
  }

  .summary-toggle {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    border: none;
    background: none;
    font-size: pxToRem(14);
    padding: 0;
    cursor: pointer;
  }

  .summary-link {
    text-decoration: underline;
    font-weight: $font-weight-semibold;
    text-decoration-thickness: pxToRem(2);
    text-underline-offset: pxToRem(3);
  }

  .toggle-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: pxToRem(14);
    height: pxToRem(14);
    color: color(black-800);
    transform: rotate(180deg);
    transition: transform 0.2s ease-in-out;

    &.is-open {
      transform: rotate(0deg);
    }

    :deep(svg) {
      width: 100%;
      height: 100%;
      display: block;
    }
  }

  .summary-items {
    display: grid;
    gap: space(16);
  }

  .summary-item {
    display: flex;
    gap: space(16);
    border-radius: space(24);
    padding: space(16);
    align-items: center;
    background-color: color(white);
  }

  .summary-thumb {
    width: pxToRem(88);
    height: pxToRem(88);
    flex: 0 0 pxToRem(88);
    border-radius: space(16);
    background: $gradient-black-100;
    border: pxToRem(1) solid color(black-50);
    display: inline-flex;
    align-items: center;
    justify-content: center;

    img {
      width: 70%;
      height: 70%;
      object-fit: contain;
    }
  }

  .summary-info {
    display: grid;
    gap: space(4);
    font-size: pxToRem(14);
    min-width: 0;

    p {
      font-weight: $font-weight-semibold;
      font-size: pxToRem(16);
    }

    span {
      color: color(black-300);
    }

    .summary-price {
      font-size: pxToRem(18);
    }
  }

  .summary-section {
    display: grid;
    gap: space(12);
  }

  .summary-prices {
    display: grid;
    gap: space(8);
    font-size: pxToRem(14);
  }

  .summary-extra {
    padding-top: space(12);
    margin-top: space(12);
    border-top: pxToRem(1) solid color(black-50);
    display: grid;
    gap: space(8);
  }

  .is-free {
    color: #16a34a;
    font-weight: $font-weight-semibold;
  }

  .summary-total {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    border-top: pxToRem(1) solid color(black-50);
    padding-top: pxToRem(20);
    gap: space(16);

    .total-label {
      font-size: pxToRem(22);
      font-weight: $font-weight-bold;
    }

    .total-value {
      text-align: right;
    }

    .total-amount {
      display: block;
      font-size: pxToRem(22);
      font-weight: $font-weight-bold;
    }

    small {
      display: block;
      font-size: pxToRem(12);
      color: color(black-300);
    }
  }

  .status {
    font-weight: $font-weight-semibold;

    &--success {
      color: #16a34a;
    }
  }

  .contact-details {
    display: grid;
    gap: space(4);
    font-size: pxToRem(14);
    color: color(black-300);

    .contact-details-name {
      font-weight: $font-weight-semibold;
      color: color(black-800);
    }

    .contact-details-phone {
      margin-top: space(8);
    }
  }

  .info-grid {
    display: grid;
    gap: space(16);

    @include media-up(md) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .payment-details {
    display: grid;
    gap: space(8);
    font-size: pxToRem(14);

    .payment-details-name {
      font-weight: $font-weight-semibold;
    }

    .payment-details-status {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: space(12);
      border-top: pxToRem(1) solid color(black-50);
    }
  }

  .muted-text {
    font-size: pxToRem(14);
    color: color(black-300);
  }

  .cta-header {
    display: grid;
    gap: space(8);

    .cta-title {
      font-size: pxToRem(16);
      font-weight: $font-weight-semibold;
      color: color(orange-500);
      margin: 0;
    }

    .cta-text {
      font-size: pxToRem(14);
      color: color(black-300);
    }
  }

  .cta-row {
    display: flex;
    flex-direction: column;
    gap: space(16);

    @include media-up(sm) {
      flex-direction: row;
      align-items: flex-end;
    }

    .cta-apply.btn {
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
  }

  .email-input {
    flex: 1;

    :deep(input) {
      background: color(white);
      border-color: color(black-50);
      border-radius: space(12);
      height: pxToRem(44);
    }
  }

  .action-row {
    display: flex;
    flex-direction: column;
    gap: space(12);

    @include media-up(sm) {
      flex-direction: row;
      justify-content: center;
    }

    .btn {
      width: 100%;
      justify-content: center;
      text-align: center;

      @include media-up(sm) {
        width: auto;
      }
    }
  }

  .support {
    border-top: pxToRem(1) solid color(black-50);
    padding-top: space(24);
    text-align: center;

    p {
      font-size: pxToRem(14);
      color: color(black-300);
    }

    a {
      color: color(orange-200);
      font-weight: $font-weight-semibold;

      &:hover {
        text-decoration: underline;
      }
    }
  }

  @media (max-width: pxToRem(560)) {
    .order-info-block--right {
      text-align: left;
    }
  }
}
</style>
