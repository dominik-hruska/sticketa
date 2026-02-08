<template>
  <div class="order-detail-page">
    <div class="order-detail-main container">
      <NuxtLink to="/profile" class="back-link">
        <span
          class="back-icon inline-icon inline-icon--sm"
          aria-hidden="true"
          v-html="arrowRightIcon"></span>
        Back to all orders
      </NuxtLink>

      <div class="order-detail-grid">
        <div class="left-column">
          <section class="detail-card">
            <div class="order-info-header">
              <div>
                <p class="detail-label">Order number</p>
                <div class="order-number-row">
                  <p class="detail-value">{{ orderId }}</p>
                  <button
                    type="button"
                    class="icon-button"
                    aria-label="Copy order number"
                    @click="copyOrderNumber">
                    <span
                      class="inline-icon inline-icon--sm"
                      aria-hidden="true"
                      v-html="copyIcon"></span>
                  </button>
                  <span v-if="copied" class="copy-status">Copied!</span>
                </div>
              </div>

              <div class="order-date-wrap">
                <p class="detail-label">Order date</p>
                <p class="detail-value">{{ orderDate }}</p>
              </div>
            </div>

            <div class="divider"></div>

            <div>
              <p class="detail-label detail-label--spaced">Estimated Delivery</p>
              <div class="delivery-row">
                <span
                  class="inline-icon inline-icon--md"
                  aria-hidden="true"
                  v-html="truckIcon"></span>
                <p class="detail-value">{{ estimatedDelivery }}</p>
              </div>
            </div>

            <button type="button" class="tracking-link">
              Tracking package
              <span
                class="inline-icon inline-icon--sm"
                aria-hidden="true"
                v-html="chevronRightIcon"></span>
            </button>
          </section>

          <section v-for="card in infoCards" :key="card.id" class="detail-card">
            <OrderSectionHeader :icon="card.icon" :title="card.title" />

            <div
              class="card-content"
              :class="{ 'card-content--compact': card.compact }">
              <p
                v-for="(line, lineIndex) in card.lines"
                :key="`${card.id}-${lineIndex}`"
                :class="[
                  line.tone === 'primary' ? 'content-primary' : 'content-muted',
                  { 'content-muted--top': line.spacedTop },
                ]">
                {{ line.value }}
              </p>

              <div v-if="card.status" class="status-row">
                <span class="content-muted">{{ card.status.label }}</span>
                <span
                  class="status-value"
                  :class="{ 'status-paid': card.status.success }">
                  {{ card.status.value }}
                </span>
              </div>
            </div>
          </section>

          <div class="action-buttons">
            <Button type="button" secondary class="action-btn">Repeat order</Button>
            <Button type="button" class="action-btn action-btn--download">
              <span class="download-content">
                <span
                  class="inline-icon inline-icon--sm"
                  aria-hidden="true"
                  v-html="downloadIcon"></span>
                Download PDF
              </span>
            </Button>
          </div>
        </div>

        <div class="right-column">
          <section class="detail-card summary-card">
            <h2 class="summary-title">Order Summary</h2>

            <button
              type="button"
              class="summary-toggle"
              @click="showCartItems = !showCartItems">
              <span class="summary-link">{{ cartItems.length }} items in cart</span>
              <span
                class="inline-icon inline-icon--sm"
                aria-hidden="true"
                v-html="showCartItems ? chevronUpIcon : chevronDownIcon"></span>
            </button>

            <div v-if="showCartItems" class="summary-items">
              <article
                v-for="item in cartItems"
                :key="item.id"
                class="summary-item">
                <div class="summary-thumb">
                  <img :src="summaryImage" :alt="item.name" loading="lazy" />
                </div>
                <div class="summary-item-content">
                  <p class="content-primary">{{ item.name }}</p>
                  <p class="content-muted summary-meta">{{ formatItemMeta(item) }}</p>
                  <p class="summary-price">{{ formatPrice(item.price) }}</p>
                </div>
              </article>
            </div>

            <div class="price-list">
              <div
                v-for="row in summaryPriceRows"
                :key="row.label"
                class="price-row"
                :class="{ 'price-row--spaced': row.spaced }">
                <span>{{ row.label }}</span>
                <span :class="{ 'status-paid': row.success }">{{ row.value }}</span>
              </div>
            </div>

            <div class="summary-total">
              <span class="summary-total-label">Total</span>
              <div class="summary-total-value">
                <span class="summary-total-amount">{{ formatPrice(total) }}</span>
                <small>incl. VAT (21 %)</small>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, onBeforeUnmount, ref } from "vue";
import { useRoute } from "#imports";
import Button from "~/components/Button.vue";
import OrderSectionHeader from "~/components/OrderSectionHeader.vue";
import arrowRightIcon from "~/assets/images/icons/arrow-right.svg?raw";
import chevronDownIcon from "~/assets/images/icons/chevron-down.svg?raw";
import chevronRightIcon from "~/assets/images/icons/chevron-right.svg?raw";
import chevronUpIcon from "~/assets/images/icons/chevron-up.svg?raw";
import copyIcon from "~/assets/images/icons/copy.svg?raw";
import downloadIcon from "~/assets/images/icons/download.svg?raw";
import paymentCardIcon from "~/assets/images/icons/payment-card.svg?raw";
import truckIcon from "~/assets/images/icons/truck.svg?raw";
import userIcon from "~/assets/images/icons/user.svg?raw";
import summaryImage from "~/assets/images/products/sticker.png";
import type {
  OrderDetailCartItem,
  OrderDetailInfoCard,
  OrderDetailPriceRow,
} from "~/types/order";
import { formatPrice } from "~/utils/currency";

const route = useRoute();

const FALLBACK_ORDER_ID = "STK-2024-78542";
const ORDER_DATE = "January 6, 2026";
const ESTIMATED_DELIVERY = "Jan 14-18, 2026";
const VAT_RATE = 0.21;
const SHIPPING_COST = 6;
const COPY_FEEDBACK_TIMEOUT_MS = 2000;

const cartItems: OrderDetailCartItem[] = [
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
    price: 90,
  },
];

const infoCards: OrderDetailInfoCard[] = [
  {
    id: "payment",
    title: "Payment Method",
    icon: paymentCardIcon,
    compact: true,
    lines: [
      { value: "Credit Card", tone: "primary" },
      { value: "— — — — 4242", tone: "muted" },
    ],
    status: {
      label: "Payment status",
      value: "Paid",
      success: true,
    },
  },
  {
    id: "delivery",
    title: "Delivery Method",
    icon: truckIcon,
    lines: [{ value: "Same as contact address", tone: "muted" }],
  },
  {
    id: "contact",
    title: "Contact Details",
    icon: userIcon,
    lines: [
      { value: "Julie Kirchnerová", tone: "primary" },
      { value: "Main Street 123", tone: "muted" },
      { value: "110 00 Prague", tone: "muted" },
      { value: "Czech Republic", tone: "muted" },
      { value: "+420 602 123 488", tone: "muted", spacedTop: true },
    ],
  },
];

const showCartItems = ref(true);
const copied = ref(false);

const resolveOrderId = (value: string | string[] | undefined) => {
  if (Array.isArray(value)) {
    return value[0]?.trim() || FALLBACK_ORDER_ID;
  }

  if (typeof value === "string" && value.trim()) {
    return value;
  }

  return FALLBACK_ORDER_ID;
};

const formatItemMeta = (item: OrderDetailCartItem) =>
  `${item.material} · ${item.finish} · ${item.size} · ${item.quantity} pcs`;

const orderId = computed(() => resolveOrderId(route.params.id));
const subtotalWithVat = computed(() =>
  cartItems.reduce((sum, item) => sum + item.price, 0),
);
const subtotalWithoutVat = computed(
  () => subtotalWithVat.value / (1 + VAT_RATE),
);
const vatAmount = computed(
  () => subtotalWithVat.value - subtotalWithoutVat.value,
);
const total = computed(() => subtotalWithVat.value + SHIPPING_COST);

const summaryPriceRows = computed<OrderDetailPriceRow[]>(() => [
  {
    label: "Subtotal (excl. VAT)",
    value: formatPrice(subtotalWithoutVat.value),
  },
  {
    label: "VAT (21 %)",
    value: formatPrice(vatAmount.value),
  },
  {
    label: "Zásilkovna - Home delivery",
    value: formatPrice(SHIPPING_COST),
    spaced: true,
  },
  {
    label: "Credit card",
    value: "Free",
    success: true,
  },
]);

let copyTimeout: ReturnType<typeof setTimeout> | null = null;

const copyOrderNumber = async () => {
  try {
    await navigator.clipboard.writeText(orderId.value);
  } catch {
    // Ignore clipboard errors and still show feedback.
  }

  copied.value = true;

  if (copyTimeout) {
    clearTimeout(copyTimeout);
  }

  copyTimeout = setTimeout(() => {
    copied.value = false;
  }, COPY_FEEDBACK_TIMEOUT_MS);
};

onBeforeUnmount(() => {
  if (copyTimeout) {
    clearTimeout(copyTimeout);
  }
});

const orderDate = ORDER_DATE;
const estimatedDelivery = ESTIMATED_DELIVERY;
</script>

<style lang="scss" scoped>
.order-detail-page {
  width: 100%;
  background: color(white);

  .order-detail-main {
    width: 100%;
    padding-top: space(24);
    padding-bottom: space(48);

    @include media-up(md) {
      padding-top: space(32);
    }
  }

  .back-link {
    width: fit-content;
    display: inline-flex;
    align-items: center;
    gap: space(8);
    margin-bottom: space(24);
    color: color(orange-200);
    font-size: pxToRem(14);
    font-weight: $font-weight-semibold;

    &:hover {
      text-decoration: underline;
    }

    @include focus-ring($color: color(orange-200));

    .back-icon {
      :deep(svg) {
        transform: rotate(180deg);
      }
    }
  }

  .inline-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: currentColor;

    :deep(svg) {
      width: 100%;
      height: 100%;
      display: block;
    }

    :deep(svg *) {
      stroke: currentColor;
    }

    &--md {
      width: pxToRem(20);
      height: pxToRem(20);
    }

    &--sm {
      width: pxToRem(16);
      height: pxToRem(16);
    }
  }

  .order-detail-grid {
    display: grid;
    gap: space(24);

    @include media-up(lg) {
      grid-template-columns: minmax(0, 1fr) minmax(pxToRem(320), pxToRem(420));
      align-items: start;
    }
  }

  .left-column {
    display: grid;
    gap: space(16);
  }

  .detail-card {
    display: grid;
    gap: space(16);
    padding: space(16);
    background: color(black-0);
    border-radius: space(24);

    @include media-up(md) {
      padding: space(24);
    }
  }

  @include media-up(lg) {
    .summary-card {
      position: sticky;
      top: space(24);
    }
  }

  .order-info-header {
    display: grid;
    gap: space(16);

    @include media-up(sm) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: start;
    }
  }

  .order-date-wrap {
    @include media-up(sm) {
      text-align: right;
    }
  }

  .order-number-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: space(8);
  }

  .detail-label {
    margin: 0;
    font-size: pxToRem(14);
    color: color(black-300);

    &--spaced {
      margin-bottom: space(4);
    }
  }

  .detail-value {
    margin: 0;
    font-size: pxToRem(16);
    font-weight: $font-weight-semibold;
    color: color(black-800);
  }

  .divider {
    height: pxToRem(1);
    background: color(black-50);
  }

  .delivery-row {
    display: inline-flex;
    align-items: center;
    gap: space(8);
    color: color(black-800);
  }

  .icon-button {
    width: pxToRem(24);
    height: pxToRem(24);
    border: none;
    border-radius: pxToRem(6);
    background: transparent;
    color: color(black-800);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.2s ease;

    &:hover,
    &:focus-visible {
      background: color(black-50);
    }

    @include focus-ring($color: color(orange-200));
  }

  .copy-status {
    font-size: pxToRem(12);
    color: #16a34a;
    font-weight: $font-weight-semibold;
  }

  .tracking-link {
    width: fit-content;
    border: none;
    background: transparent;
    padding: 0;
    display: inline-flex;
    align-items: center;
    gap: pxToRem(4);
    color: color(black-800);
    font-size: pxToRem(14);
    font-weight: $font-weight-semibold;
    cursor: pointer;

    &:hover {
      text-decoration: underline;
    }

    @include focus-ring($color: color(orange-200));
  }

  .card-content {
    display: grid;
    gap: pxToRem(4);

    &--compact {
      gap: pxToRem(2);
    }
  }

  .content-primary {
    margin: 0;
    font-size: pxToRem(14);
    font-weight: $font-weight-semibold;
    color: color(black-800);
  }

  .content-muted {
    margin: 0;
    font-size: pxToRem(14);
    color: color(black-300);

    &--top {
      margin-top: space(8);
    }
  }

  .status-row {
    margin-top: space(12);
    padding-top: space(12);
    border-top: pxToRem(1) solid color(black-50);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: space(12);
  }

  .status-value {
    color: color(black-800);
    font-weight: $font-weight-semibold;
  }

  .status-paid {
    color: #16a34a;
  }

  .action-buttons {
    display: grid;
    gap: space(12);

    @include media-up(sm) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    :deep(.btn.action-btn) {
      width: 100%;
      height: pxToRem(48);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      font-size: pxToRem(14);
      font-weight: $font-weight-semibold;
      padding: 0 space(16);
      line-height: 1;
    }

    :deep(.btn.action-btn--download) {
      background: color(white);
      color: color(black-800);
    }

    :deep(.btn.action-btn--download > span) {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    :deep(.btn.action-btn--download .download-content) {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: space(8);
      line-height: 1;
    }

    :deep(.btn.action-btn--download .download-content .inline-icon) {
      line-height: 0;
    }
  }

  .summary-card {
    gap: space(16);

    .summary-title {
      margin: 0;
      font-size: pxToRem(20);
      font-weight: $font-weight-semibold;
      color: color(black-800);
    }

    .summary-toggle {
      width: 100%;
      margin: 0;
      padding: 0 0 space(16);
      border: none;
      border-bottom: pxToRem(1) solid color(black-50);
      background: transparent;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: space(8);
      color: color(black-800);
      font-size: pxToRem(14);
      font-weight: $font-weight-semibold;
      cursor: pointer;

      @include focus-ring($color: color(orange-200));
    }

    .summary-link {
      text-decoration: underline;
    }

    .summary-items {
      display: grid;
      gap: space(12);
      margin-bottom: space(4);
      padding-bottom: space(16);
      border-bottom: pxToRem(1) solid color(black-50);
    }

    .summary-item {
      display: flex;
      align-items: flex-start;
      gap: space(12);
      border-radius: space(12);
      background: color(white);
      padding: space(12);
    }

    .summary-thumb {
      width: pxToRem(56);
      height: pxToRem(56);
      border-radius: space(8);
      background: color(black-0);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;

      img {
        width: 72%;
        height: 72%;
        object-fit: contain;
      }
    }

    .summary-item-content {
      min-width: 0;
      display: grid;
      gap: pxToRem(2);
    }

    .summary-meta {
      font-size: pxToRem(12);
    }

    .summary-price {
      margin: pxToRem(2) 0 0;
      font-size: pxToRem(14);
      font-weight: $font-weight-semibold;
      color: color(black-800);
    }

    .price-list {
      display: grid;
      gap: space(8);
      font-size: pxToRem(14);
    }

    .price-row {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: space(12);

      span:first-child {
        color: color(black-300);
      }

      span:last-child {
        color: color(black-800);
        font-weight: $font-weight-medium;
        text-align: right;
        white-space: nowrap;

        &.status-paid {
          color: #16a34a;
          font-weight: $font-weight-semibold;
        }
      }

      &--spaced {
        padding-top: space(8);
      }
    }

    .summary-total {
      margin-top: space(8);
      padding-top: space(16);
      border-top: pxToRem(1) solid color(black-50);
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: space(16);
    }

    .summary-total-label {
      font-size: pxToRem(20);
      font-weight: $font-weight-semibold;
      color: color(black-800);
    }

    .summary-total-value {
      text-align: right;
      display: grid;
      gap: pxToRem(2);

      small {
        color: color(black-300);
        font-size: pxToRem(12);
      }
    }

    .summary-total-amount {
      font-size: pxToRem(32);
      line-height: 1;
      font-weight: $font-weight-bold;
      color: color(black-800);
    }
  }
}
</style>
