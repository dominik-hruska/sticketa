<template>
  <div class="wrapper">
    <div
      v-for="(item, index) in quantityItems"
      :key="index"
      class="wrapper-quantity"
      :class="{ 'is-active': activeIndex === index }"
      @click="selectPreset(index)">
      <span class="quantity-item">
        <img v-if="activeIndex === index" :src="IconCheckQuantity" alt="" />
        {{ item.quantity }}
      </span>
      <span class="price-item">{{ item.price }}</span>
      <span class="unit-item">{{ item.unit }}</span>
      <span class="sale-item">{{ item.sale }}</span>
    </div>
    <div class="wrapper-custom-quantity">
      <button
        type="button"
        class="title"
        :aria-expanded="customOpen"
        @click="toggleCustom">
        <span>Enter custom quantity</span>
        <img
          class="icon"
          :class="{ 'is-collapsed': !customOpen }"
          :src="IconArrowBasic"
          alt="" />
      </button>

      <div
        v-show="customOpen"
        class="custom-quantity"
        :class="{ 'is-active': customActive }"
        @click="activateCustom"
        @focusin="handleCustomFocusIn">
        <input
          v-model="customQuantity"
          ref="customInput"
          class="quantity-input"
          type="text"
          maxlength="6"
          inputmode="numeric"
          pattern="[0-9]*"
          placeholder="0"
          aria-label="Custom quantity"
          @input="handleCustomInput" />
        <span class="price-item">{{ customDisplay.price }}</span>
        <span class="unit-item">{{ customDisplay.unit }}</span>
        <span class="sale-item">{{ customDisplay.sale }}</span>
      </div>
    </div>
  </div>

  <p v-if="showMaxNotice" class="notification">
    The max online order is 100,000. For larger projects you can send an email
    to
    <a href="mailto:sticketa@sticketa.com">sticketa@sticketa.com</a>.
  </p>
</template>

<script lang="ts" setup>
import { computed, nextTick, ref } from "vue";
import IconArrowBasic from "~/assets/images/icons/arrow-basic.svg";
import IconCheckQuantity from "~/assets/images/icons/check-quantity.svg";

type QuantityItem = {
  quantity: string;
  price: string;
  unit: string;
  sale: string;
};

type QuantityTier = QuantityItem & {
  quantityValue: number | null;
  unitValue: number | null;
};

const MAX_ONLINE_QUANTITY = 100000;
const MAX_CUSTOM_DIGITS = 6;
const EMPTY_DISPLAY = { price: "--", unit: "--", sale: "--" };

const quantityItems: QuantityItem[] = [
  { quantity: "50", price: "€55", unit: "€1.10/unit", sale: "- 5%" },
  { quantity: "100", price: "€95", unit: "€0.95/unit", sale: "- 10%" },
  { quantity: "250", price: "€200", unit: "€0.80/unit", sale: "- 15%" },
  { quantity: "500", price: "€360", unit: "€0.72/unit", sale: "- 20%" },
  { quantity: "1000", price: "€620", unit: "€0.62/unit", sale: "- 25%" },
];
const activeIndex = ref(0);
const customOpen = ref(false);
const customQuantity = ref("");
const customActive = ref(false);
const customInput = ref<HTMLInputElement | null>(null);

const parseNumber = (value: string) => {
  const parsed = Number.parseFloat(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(parsed) ? parsed : null;
};

const buildTier = (item: QuantityItem): QuantityTier => {
  const quantityRaw = Number(item.quantity);
  const quantityValue = Number.isFinite(quantityRaw) ? quantityRaw : null;
  const unitValue = parseNumber(item.unit);
  const priceValue = parseNumber(item.price);
  let resolvedUnitValue = unitValue;

  if (
    resolvedUnitValue === null &&
    priceValue !== null &&
    quantityValue !== null &&
    quantityValue !== 0
  ) {
    resolvedUnitValue = priceValue / quantityValue;
  }

  return {
    ...item,
    quantityValue,
    unitValue: resolvedUnitValue,
  };
};

const quantityTiers = quantityItems.map(buildTier);

const findTierForQuantity = (qty: number): QuantityTier | null => {
  let selected = quantityTiers.find((tier) => tier.quantityValue !== null) ?? null;

  if (!selected) {
    return null;
  }

  for (const tier of quantityTiers) {
    if (tier.quantityValue !== null && tier.quantityValue <= qty) {
      selected = tier;
    }
  }

  return selected;
};

const formatCurrency = (value: number) => {
  const rounded = Math.round(value * 100) / 100;
  const formatted = Number.isInteger(rounded)
    ? rounded.toString()
    : rounded.toFixed(2);

  return `€${formatted}`;
};

const customQuantityValue = computed(() => {
  if (customQuantity.value === "") {
    return null;
  }

  const parsed = Number.parseInt(customQuantity.value, 10);

  if (!Number.isFinite(parsed) || parsed <= 0) {
    return null;
  }

  return Math.floor(parsed);
});

const isOverMax = computed(() => {
  const qty = customQuantityValue.value;
  return qty !== null && qty > MAX_ONLINE_QUANTITY;
});

const customDisplay = computed(() => {
  const qty = customQuantityValue.value;

  if (qty === null || isOverMax.value) {
    return EMPTY_DISPLAY;
  }

  const tier = findTierForQuantity(qty);

  if (!tier || tier.unitValue === null) {
    return EMPTY_DISPLAY;
  }

  return {
    price: formatCurrency(qty * tier.unitValue),
    unit: `€${tier.unitValue.toFixed(2)}/unit`,
    sale: tier.sale,
  };
});

const showMaxNotice = computed(() => isOverMax.value);

const toggleCustom = () => {
  customOpen.value = !customOpen.value;
};

const selectPreset = (index: number) => {
  activeIndex.value = index;
  customActive.value = false;
};

const handleCustomFocusIn = () => {
  customActive.value = true;
  activeIndex.value = -1;
};

const activateCustom = () => {
  handleCustomFocusIn();
  nextTick(() => {
    customInput.value?.focus();
  });
};

const sanitizeDigits = (value: string) =>
  value.replace(/\D/g, "").slice(0, MAX_CUSTOM_DIGITS);

const handleCustomInput = (event: Event) => {
  const target = event.target as HTMLInputElement | null;

  if (!target) {
    return;
  }

  const digitsOnly = sanitizeDigits(target.value);

  if (digitsOnly !== target.value) {
    target.value = digitsOnly;
  }

  customQuantity.value = digitsOnly;
};
</script>

<style lang="scss" scoped>
.wrapper {
  border: pxToRem(1) solid color(black-50);
  border-radius: space(24);
  overflow: hidden;

  .price-item {
    font-weight: $font-weight-semibold;
  }

  .unit-item {
    color: color(black-300);
    font-size: pxToRem(14);
  }

  .sale-item {
    font-size: pxToRem(12);
    background: #ecfdf3;
    border-radius: space(24);
    display: inline-flex;
    padding: space(4) space(8);
    color: #027a48;
    font-weight: $font-weight-medium;
  }

  .wrapper-quantity {
    border-bottom: pxToRem(1) solid color(black-50);
    padding: space(8) space(16);
    display: grid;
    grid-template-columns:
      minmax(pxToRem(70), 1fr) minmax(pxToRem(50), 1fr) minmax(pxToRem(80), 1fr)
      auto;
    align-items: center;
    cursor: pointer;

    @include media-up(xl) {
      padding: space(8) space(24);
    }

    &:hover {
      background: color(black-0);
    }

    &.is-active {
      background: #cff7d3;
    }

    .quantity-item {
      font-weight: $font-weight-semibold;
    }

    .quantity-item {
      display: inline-flex;
      align-items: center;
      position: relative;
      padding-left: space(24);

      img {
        position: absolute;
        left: 0;
        width: space(16);
        height: space(16);
      }
    }
  }

  .wrapper-custom-quantity {
    .title {
      padding: space(8) space(16);
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      border: none;
      background: none;
      text-align: left;
      font: inherit;
      color: inherit;
      cursor: pointer;

      @include media-up(xl) {
        padding: space(8) space(24);
      }

      .icon {
        transition: transform 0.2s ease;
      }

      .icon.is-collapsed {
        transform: rotate(180deg);
      }
    }

    .custom-quantity {
      padding: space(8) space(16);
      border-top: pxToRem(1) solid color(black-50);

      display: grid;
      grid-template-columns:
        minmax(pxToRem(70), 1fr) minmax(pxToRem(50), 1fr) minmax(
          pxToRem(80),
          1fr
        )
        auto;
      align-items: center;
      cursor: pointer;

      @include media-up(xl) {
        padding: space(8) space(24);
      }

      &.is-active {
        background: #cff7d3;
      }

      .quantity-input {
        width: 80%;
        border: pxToRem(1) solid color(black-50);
        border-radius: space(8);
        padding: space(4) space(8);
        background: color(white);
        font: inherit;
        font-weight: $font-weight-semibold;
        color: inherit;
        cursor: text;

        &::placeholder {
          color: color(black-300);
        }
      }
    }
  }
}

.notification {
  margin-top: space(12);
  font-size: pxToRem(12);
  color: color(black-300);

  a {
    color: inherit;
    text-decoration: underline;

    &:hover {
      text-decoration: none;
    }
  }
}
</style>
