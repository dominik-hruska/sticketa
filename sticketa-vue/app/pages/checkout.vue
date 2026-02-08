<template>
  <div class="checkout-page">
    <div class="checkout-main">
      <div class="container">
        <div class="steps" :style="{ '--steps-progress': stepsProgress }">
          <div
            v-for="step in steps"
            :key="step.id"
            class="step"
            :class="{
              'is-complete': currentStep > step.id,
              'is-active': currentStep === step.id,
            }">
            <div
              class="step-circle"
              :class="{
                'is-complete': currentStep > step.id,
                'is-active': currentStep === step.id,
                'is-upcoming': currentStep < step.id,
              }">
              <span
                v-if="currentStep > step.id"
                class="step-check"
                v-html="checkIcon"
                aria-hidden="true"></span>
              <span v-else>{{ step.id }}</span>
            </div>
            <span
              class="step-label"
              :class="{
                'is-active': currentStep === step.id,
                'is-complete': currentStep > step.id,
              }">
              {{ step.name }}
            </span>
          </div>
        </div>

        <div class="checkout-grid">
          <section class="checkout-form">
            <template v-if="currentStep === 1">
              <div class="checkout-card">
                <div class="checkout-card__header">
                  <h3>Delivery metod</h3>
                </div>

                <div class="delivery-options">
                  <div
                    v-for="group in visibleDeliveryGroups"
                    :key="group.id"
                    class="delivery-group">
                    <div
                      v-if="group.title && showAllDeliveryOptions"
                      class="delivery-separator">
                      <span>{{ group.title }}</span>
                    </div>

                    <label
                      v-for="option in group.options"
                      :key="option.id"
                      class="delivery-option"
                      :class="{ 'is-active': deliveryMethod === option.id }">
                      <AtomRadioButton
                        v-model="deliveryMethod"
                        name="delivery"
                        :value="option.id" />
                      <div class="option-main">
                        <div class="option-icon">
                          <img :src="option.icon" :alt="option.iconAlt" />
                        </div>
                        <div class="option-text">
                          <div class="option-title">
                            <span>{{ option.title }}</span>
                            <span v-if="option.badge" class="badge">
                              {{ option.badge }}
                            </span>
                          </div>
                          <p>{{ option.description }}</p>
                          <button
                            v-if="option.linkLabel"
                            type="button"
                            class="option-link">
                            {{ option.linkLabel }}
                          </button>
                        </div>
                      </div>
                      <div class="option-meta">
                        <span class="meta-time">{{ option.time }}</span>
                        <span
                          class="meta-price"
                          :class="{ 'is-free': option.price === 0 }">
                          {{
                            option.price === 0
                              ? "Free"
                              : formatPrice(option.price)
                          }}
                        </span>
                      </div>
                    </label>
                  </div>
                </div>

                <button
                  v-if="!showAllDeliveryOptions && selectedDeliveryOption"
                  type="button"
                  class="change-delivery"
                  @click="showAllDeliveryOptions = true">
                  Change delivery
                </button>
              </div>

              <div class="checkout-card">
                <div class="checkout-card__header">
                  <h3>Payment Method</h3>
                </div>

                <label
                  v-for="option in paymentOptions"
                  :key="option.id"
                  class="payment-option"
                  :class="{ 'is-active': paymentMethod === option.id }">
                  <div class="payment-main">
                    <AtomRadioButton
                      v-model="paymentMethod"
                      name="payment"
                      :value="option.id" />
                    <div class="payment-icon">
                      <img :src="paymentCardIcon" alt="" />
                    </div>
                    <div>
                      <p class="payment-title">{{ option.title }}</p>
                      <p class="payment-subtitle">{{ option.subtitle }}</p>
                    </div>
                  </div>
                  <div class="payment-meta">
                    <div class="payment-badges">
                      <img
                        v-for="badge in option.badges"
                        :key="badge.alt"
                        :src="badge.src"
                        :alt="badge.alt" />
                    </div>
                    <span
                      class="meta-price"
                      :class="{ 'is-free': option.price === 0 }">
                      {{
                        option.price === 0 ? "Free" : formatPrice(option.price)
                      }}
                    </span>
                  </div>
                </label>
              </div>
            </template>

            <template v-else-if="currentStep === 2">
              <p class="login-prompt">
                Have an account with us?
                <button
                  type="button"
                  class="login-link"
                  @click="openLoginModal">
                  Log In
                </button>
                and we'll fill everything in for you.
              </p>

              <div class="checkout-card">
                <div class="checkout-card__header checkout-card__header--icon">
                  <img class="card-icon" :src="userIcon" alt="" />
                  <h3>Contact details</h3>
                </div>

                <div
                  v-for="group in contactFieldGroups"
                  :key="group.id"
                  class="input-grid">
                  <AtomTextInput
                    v-for="field in group.fields"
                    :key="field.key"
                    v-model="contactForm[field.key]"
                    :id="`contact-${field.key}`"
                    :label="field.label"
                    :type="field.type"
                    :placeholder="field.placeholder"
                    :autocomplete="field.autocomplete" />
                </div>
              </div>

              <AtomCheckbox v-model="differentBilling">
                I want to enter different billing details
              </AtomCheckbox>

              <div v-if="differentBilling" class="checkout-card">
                <div class="checkout-card__header">
                  <h3>Billing Address</h3>
                </div>

                <div
                  v-for="group in billingFieldGroups"
                  :key="group.id"
                  :class="[
                    'input-grid',
                    {
                      'input-grid--thirds': group.columns === 'thirds',
                      'input-grid--single': group.columns === 'single',
                    },
                  ]">
                  <AtomTextInput
                    v-for="field in group.fields"
                    :key="field.key"
                    v-model="billingForm[field.key]"
                    :id="`billing-${field.key}`"
                    :label="field.label"
                    :type="field.type"
                    :placeholder="field.placeholder"
                    :autocomplete="field.autocomplete" />
                </div>
              </div>
            </template>

            <template v-else>
              <div class="checkout-card">
                <div class="checkout-card__header">
                  <h3>Order Review</h3>
                </div>
                <p class="review-intro">
                  Please review your order before confirming.
                </p>

                <div class="review-list">
                  <div
                    v-for="row in reviewRows"
                    :key="row.label"
                    class="review-row">
                    <span>{{ row.label }}</span>
                    <span>{{ row.value }}</span>
                  </div>
                </div>

                <div class="review-checks">
                  <AtomCheckbox v-model="termsAccepted">
                    I agree to the
                    <NuxtLink
                      to="/terms-and-conditions"
                      target="_blank"
                      rel="noopener">
                      Terms &amp; Conditions
                    </NuxtLink>
                    and
                    <NuxtLink
                      to="/privacy-policy"
                      target="_blank"
                      rel="noopener">
                      Privacy Policy
                    </NuxtLink>
                    *
                  </AtomCheckbox>
                  <AtomCheckbox v-model="designAccepted">
                    I confirm that my uploaded designs are correct and ready for
                    print *
                  </AtomCheckbox>
                </div>
              </div>
            </template>
          </section>

          <aside class="summary-card">
            <div class="summary-header">
              <h5>Order Summary</h5>
              <button
                type="button"
                class="summary-toggle"
                @click="showCartItems = !showCartItems">
                <span class="summary-link">
                  {{ cartCount }} items in cart
                </span>
                <span
                  class="toggle-icon"
                  :class="{ 'is-open': showCartItems }"
                  v-html="arrowBasicIcon"
                  aria-hidden="true"></span>
              </button>
            </div>

            <div v-show="showCartItems" class="summary-items">
              <div
                v-for="item in cartItems"
                :key="item.id"
                class="summary-item">
                <div class="summary-thumb">
                  <img :src="previewImage" alt="" />
                </div>
                <div class="summary-info">
                  <p>{{ item.name }}</p>
                  <span>
                    {{ item.material }} · {{ item.finish }} · {{ item.size }} ·
                    {{ item.quantity }} pcs
                  </span>
                  <strong class="summary-price">
                    {{ formatPrice(item.lineTotal) }}
                  </strong>
                </div>
              </div>
            </div>

            <div class="summary-section summary-prices">
              <SummaryRow
                label="Subtotal (excl. VAT)"
                :value="formatPrice(subtotalWithoutVat)" />
              <SummaryRow label="VAT (21 %)" :value="formatPrice(vatAmount)" />
              <SummaryRow label="Shipping">
                <template #value>
                  <span :class="{ 'is-free': shipping === 0 }">
                    {{ shippingLabel }}
                  </span>
                </template>
              </SummaryRow>

              <div
                v-if="paymentMethod || (currentStep >= 2 && deliveryMethod)"
                class="summary-extra">
                <SummaryRow v-if="currentStep >= 2 && deliveryMethod">
                  <template #label>
                    <span>GLS — Cbweed Praha 3</span>
                    <p>Vinohradská 2341/158, 130 00 Praha, Česko</p>
                  </template>
                  <template #value>
                    <span class="is-free">Free</span>
                  </template>
                </SummaryRow>
                <SummaryRow v-if="paymentMethod" label="Credit card">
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

            <div class="summary-actions">
              <Button
                v-if="currentStep === 1"
                class="summary-cta"
                secondary
                :disabled="isStepOneInvalid"
                :invalid="isStepOneInvalid"
                @click="goNext">
                Continue to personal details
              </Button>
              <Button
                v-else-if="currentStep === 2"
                class="summary-cta"
                secondary
                @click="goNext">
                Continue to review
              </Button>
              <template v-else>
                <NuxtLink
                  v-if="isReviewValid"
                  to="/order-confirmation"
                  class="summary-link-btn">
                  <Button class="summary-cta" secondary> Confirm order </Button>
                </NuxtLink>
                <Button v-else class="summary-cta" secondary invalid disabled>
                  Confirm order
                </Button>
              </template>

              <NuxtLink
                v-if="currentStep === 1"
                to="/cart"
                class="sidebar-back">
                <span
                  class="back-icon"
                  v-html="arrowRightIcon"
                  aria-hidden="true"></span>
                Back
              </NuxtLink>
              <button v-else type="button" class="sidebar-back" @click="goBack">
                <span
                  class="back-icon"
                  v-html="arrowRightIcon"
                  aria-hidden="true"></span>
                Back
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, reactive, ref, watch } from "vue";
import Button from "~/components/Button.vue";
import AtomRadioButton from "~/components/AtomRadioButton.vue";
import AtomTextInput from "~/components/AtomTextInput.vue";
import AtomCheckbox from "~/components/AtomCheckbox.vue";
import SummaryRow from "~/components/SummaryRow.vue";
import userIcon from "~/assets/images/icons/user.svg";
import checkIcon from "~/assets/images/icons/check.svg?raw";
import arrowBasicIcon from "~/assets/images/icons/arrow-basic.svg?raw";
import arrowRightIcon from "~/assets/images/icons/arrow-right.svg?raw";
import zasilkovnaImage from "~/assets/images/zasilkovna.png";
import glsImage from "~/assets/images/gls.png";
import previewImage from "~/assets/images/products/sticker.png";
import paymentCardIcon from "~/assets/images/icons/payment-card.svg";
import visaLogo from "~/assets/images/payments/visa.svg";
import masterCardLogo from "~/assets/images/payments/master-card.svg";
import applePayLogo from "~/assets/images/payments/apple-pay.svg";
import googlePayLogo from "~/assets/images/payments/google-pay.svg";
import { formatPrice } from "~/utils/currency";
import { useCart } from "~/composables/useCart";
import type {
  CheckoutBillingForm,
  CheckoutContactForm,
  CheckoutFieldGroup,
  CheckoutStep,
  DeliveryGroup,
  DeliveryOption,
  PaymentOption,
} from "~/types/checkout";

definePageMeta({
  layout: "checkout",
});

const isLoginOpen = useState<boolean>("auth-modal-open", () => false);

const openLoginModal = () => {
  isLoginOpen.value = true;
};

const { lineItems: cartItems, count: cartCount, total: subtotalWithVat } =
  useCart();

const steps: CheckoutStep[] = [
  { id: 1, name: "Delivery & Payment" },
  { id: 2, name: "Contact" },
  { id: 3, name: "Review" },
];

const pickupOptions: DeliveryOption[] = [
  {
    id: "zasilkovna-pickup",
    title: "Zásilkovna – pickup point or Z-BOX",
    description: "Lorem ipsun",
    time: "friday",
    price: 0,
    badge: "Best value",
    linkLabel: "Select a pickup points",
    icon: zasilkovnaImage,
    iconAlt: "Zásilkovna",
  },
  {
    id: "gls-pickup",
    title: "GLS – pickup point or AlzaBox",
    description: "Loren ipsun",
    time: "friday",
    price: 6,
    linkLabel: "Select a pickup points",
    icon: glsImage,
    iconAlt: "GLS",
  },
];

const homeOptions: DeliveryOption[] = [
  {
    id: "zasilkovna-home",
    title: "Zásilkovna – home delivery",
    description: "2-4 business days",
    time: "friday - monday",
    price: 6,
    icon: zasilkovnaImage,
    iconAlt: "Zásilkovna",
  },
  {
    id: "gls-home",
    title: "GLS – home delivery",
    description: "2-4 business days",
    time: "friday - monday",
    price: 6,
    icon: glsImage,
    iconAlt: "GLS",
  },
];

const deliveryGroups: DeliveryGroup[] = [
  { id: "pickup", options: pickupOptions },
  { id: "home", title: "Home delivery", options: homeOptions },
];

const deliveryOptions = [...pickupOptions, ...homeOptions];

const paymentOptions: PaymentOption[] = [
  {
    id: "card",
    title: "Card Payment",
    subtitle: "Visa, Mastercard, Apple Pay, Google Pay",
    price: 0,
    badges: [
      { src: visaLogo, alt: "Visa" },
      { src: masterCardLogo, alt: "Mastercard" },
      { src: applePayLogo, alt: "Apple Pay" },
      { src: googlePayLogo, alt: "Google Pay" },
    ],
  },
];

const contactForm = reactive<CheckoutContactForm>({
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
});

const billingForm = reactive<CheckoutBillingForm>({
  company: "",
  street: "",
  city: "",
  zip: "",
  country: "",
});

const contactFieldGroups: CheckoutFieldGroup<keyof CheckoutContactForm>[] = [
  {
    id: "name",
    fields: [
      {
        key: "firstName",
        label: "First name *",
        placeholder: "Name",
        autocomplete: "given-name",
      },
      {
        key: "lastName",
        label: "Last name *",
        placeholder: "Last name",
        autocomplete: "family-name",
      },
    ],
  },
  {
    id: "contact",
    fields: [
      {
        key: "email",
        label: "Email",
        type: "email",
        placeholder: "julie@kirchnerova.com",
        autocomplete: "email",
      },
      {
        key: "phone",
        label: "Phone",
        type: "tel",
        placeholder: "+420 777 123 456",
        autocomplete: "tel",
      },
    ],
  },
];

const billingFieldGroups: CheckoutFieldGroup<keyof CheckoutBillingForm>[] = [
  {
    id: "company",
    columns: "single",
    fields: [
      {
        key: "company",
        label: "Company name (optional)",
        placeholder: "Company Ltd.",
        autocomplete: "organization",
      },
    ],
  },
  {
    id: "street",
    columns: "single",
    fields: [
      {
        key: "street",
        label: "Street address *",
        placeholder: "Main Street 123",
        autocomplete: "address-line1",
      },
    ],
  },
  {
    id: "location",
    columns: "thirds",
    fields: [
      {
        key: "city",
        label: "City *",
        placeholder: "Prague",
        autocomplete: "address-level2",
      },
      {
        key: "zip",
        label: "ZIP code *",
        placeholder: "110 00",
        autocomplete: "postal-code",
      },
      {
        key: "country",
        label: "Country *",
        placeholder: "Czech Republic",
        autocomplete: "country-name",
      },
    ],
  },
];

const reviewRows = computed(() => [
  { label: "Delivery", value: "GLS — 2-4 business days" },
  { label: "Payment", value: "Credit card" },
  {
    label: "Contact",
    value: contactForm.email || "julie@kirchnerova.com",
  },
]);

const route = useRoute();
const router = useRouter();
const maxStep = steps.length;

const parseStep = (value: unknown) => {
  const raw = Array.isArray(value) ? value[0] : value;
  const parsed = Number(raw);

  if (!Number.isFinite(parsed)) return 1;

  return Math.min(maxStep, Math.max(1, Math.trunc(parsed)));
};

const currentStep = ref(parseStep(route.query.step));
const showCartItems = ref(true);
const showAllDeliveryOptions = ref(true);
const deliveryMethod = ref("");
const paymentMethod = ref("card");
const differentBilling = ref(false);
const termsAccepted = ref(false);
const designAccepted = ref(false);
const isStepOneInvalid = computed(
  () => !deliveryMethod.value || !paymentMethod.value,
);
const isReviewValid = computed(
  () => termsAccepted.value && designAccepted.value,
);
const selectedDeliveryOption = computed(() =>
  deliveryOptions.find((option) => option.id === deliveryMethod.value),
);
const visibleDeliveryGroups = computed<DeliveryGroup[]>(() => {
  if (showAllDeliveryOptions.value || !selectedDeliveryOption.value) {
    return deliveryGroups;
  }

  return deliveryGroups
    .map((group) => ({
      ...group,
      options: group.options.filter(
        (option) => option.id === deliveryMethod.value,
      ),
    }))
    .filter((group) => group.options.length > 0);
});

watch(
  () => route.query.step,
  (value) => {
    const nextStep = parseStep(value);
    if (nextStep !== currentStep.value) {
      currentStep.value = nextStep;
    }
  },
);

watch(currentStep, (value) => {
  const currentQuery = route.query.step;
  const currentValue = Array.isArray(currentQuery)
    ? currentQuery[0]
    : currentQuery;
  const nextValue = String(value);

  if (currentValue === nextValue) return;

  router.replace({
    query: {
      ...route.query,
      step: nextValue,
    },
  });
});

watch(deliveryMethod, (value) => {
  if (!value) return;
  if (showAllDeliveryOptions.value) {
    showAllDeliveryOptions.value = false;
  }
});

const stepsProgress = computed(() => {
  if (steps.length <= 1) return "0%";
  const progress = (Math.max(1, currentStep.value) - 1) / (steps.length - 1);
  return `${progress * 100}%`;
});

const vatRate = 0.21;

const subtotalWithoutVat = computed(
  () => subtotalWithVat.value / (1 + vatRate),
);

const vatAmount = computed(
  () => subtotalWithVat.value - subtotalWithoutVat.value,
);

const shipping = computed(() => {
  const selected = deliveryOptions.find(
    (option) => option.id === deliveryMethod.value,
  );
  return selected?.price ?? 0;
});

const total = computed(() => subtotalWithVat.value + shipping.value);

const shippingLabel = computed(() => {
  if (shipping.value === 0) return "Free";
  return formatPrice(shipping.value);
});

const scrollToTop = () => {
  if (typeof window === "undefined") return;
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const goNext = () => {
  currentStep.value = Math.min(maxStep, currentStep.value + 1);
  scrollToTop();
};

const goBack = () => {
  currentStep.value = Math.max(1, currentStep.value - 1);
  scrollToTop();
};
</script>

<style lang="scss" scoped>
.checkout-page {
  background: color(white);
  padding-bottom: space(64);

  .checkout-main {
    padding: space(32) 0;
  }

  .steps {
    position: relative;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: space(12);
    margin: 0 auto pxToRem(40);
    max-width: pxToRem(560);
    width: 100%;
    padding: 0 space(4);

    &::before,
    &::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      top: pxToRem(16);
      height: pxToRem(2);
      border-radius: pxToRem(2);
    }

    &::before {
      background: color(black-50);
    }

    &::after {
      right: auto;
      width: var(--steps-progress, 0%);
      background: color(black-600);
    }

    @include media-up(md) {
      gap: space(24);
    }
  }

  .step {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: space(8);
    flex: 1 1 0;
    min-width: 0;
    z-index: 1;
  }

  .step-circle {
    width: pxToRem(32);
    height: pxToRem(32);
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: pxToRem(14);
    font-weight: $font-weight-semibold;
    background: color(black-50);
    color: color(black-200);

    &.is-active {
      background: color(black-600);
      color: color(white);
    }

    &.is-complete {
      background: color(black-800);
      color: color(white);
    }

    .step-check {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: inherit;

      :deep(svg) {
        width: pxToRem(16);
        height: pxToRem(16);
      }

      :deep(path) {
        stroke: currentColor;
      }
    }
  }

  .step-label {
    font-size: pxToRem(12);
    color: color(black-200);
    text-align: center;
    max-width: pxToRem(120);

    &.is-active {
      color: color(black-600);
      font-weight: $font-weight-semibold;
    }

    &.is-complete {
      color: color(black-400);
    }

    @include media-up(md) {
      max-width: none;
    }
  }

  .checkout-grid {
    display: grid;
    gap: space(32);
    min-width: 0;
    align-items: start;

    @include media-up(lg) {
      grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    }
  }

  .checkout-form {
    display: grid;
    gap: space(24);
    min-width: 0;
    align-content: start;
    align-items: start;
  }

  .checkout-card {
    background: color(white);
    border: pxToRem(1) solid color(black-50);
    border-radius: space(32);
    padding: space(24);
    display: grid;
    gap: pxToRem(20);
    min-width: 0;
    max-width: 100%;
    align-content: start;

    h3 {
      font-size: pxToRem(18);
      font-weight: $font-weight-semibold;
    }

    &__header {
      display: flex;
      align-items: center;
      gap: space(8);
      padding-bottom: space(16);
      border-bottom: pxToRem(1) solid color(black-50);

      h3 {
        margin: 0;
      }

      .card-icon {
        width: pxToRem(20);
        height: pxToRem(20);
      }
    }
  }

  .delivery-options {
    display: grid;
    gap: 0;
  }

  .delivery-group {
    display: grid;
    gap: 0;
  }

  .delivery-option {
    position: relative;
    display: grid;
    grid-template-columns: auto 1fr;
    gap: space(16);
    align-items: start;
    padding: pxToRem(20) 0;
    border-bottom: pxToRem(1) solid color(black-50);
    cursor: pointer;

    &:last-of-type {
      border-bottom: none;
    }

    @include media-up(md) {
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: space(24);
    }

    .atom-radio {
      margin-top: pxToRem(4);
      flex-shrink: 0;

      @include media-up(md) {
        margin-top: 0;
      }
    }
  }

  .option-main {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: space(16);

    @include media-up(md) {
      flex-direction: row;
      align-items: center;
    }
  }

  .option-icon {
    width: pxToRem(56);
    height: pxToRem(56);
    border-radius: space(16);
    background: color(black-0);
    border: pxToRem(1) solid color(black-50);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: space(8);

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }

  .option-text {
    display: grid;
    gap: space(4);
    min-width: 0;

    @include media-up(md) {
      min-width: auto;
    }

    p {
      color: color(black-300);
      font-size: pxToRem(14);
    }
  }

  .option-title {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: space(8);
    font-weight: $font-weight-semibold;
    font-size: pxToRem(16);
  }

  .badge {
    background: #dcfce7;
    color: #15803d;
    font-size: pxToRem(11);
    font-weight: $font-weight-semibold;
    padding: space(4) space(8);
    border-radius: space(8);
  }

  .option-link {
    border: none;
    background: none;
    padding: 0;
    text-decoration: underline;
    text-decoration-thickness: pxToRem(2);
    text-underline-offset: pxToRem(3);
    font-size: pxToRem(14);
    font-weight: $font-weight-semibold;
    color: color(black-800);
    cursor: pointer;
    align-self: flex-start;
    text-align: left;
  }

  .change-delivery {
    border: none;
    background: none;
    padding: space(16) 0 0;
    margin-top: space(16);
    width: 100%;
    text-align: left;
    display: block;
    text-decoration: underline;
    text-decoration-thickness: pxToRem(2);
    text-underline-offset: pxToRem(3);
    font-size: pxToRem(14);
    font-weight: $font-weight-semibold;
    color: color(black-800);
    cursor: pointer;
    border-top: pxToRem(1) solid color(black-50);

    @include focus-ring($color: color(orange-200));
  }

  .option-meta {
    grid-column: 2 / -1;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: space(12);
    font-size: pxToRem(14);

    @include media-up(md) {
      grid-column: auto;
      display: grid;
      justify-items: end;
      gap: space(4);
    }
  }

  .meta-time {
    color: #16a34a;
    text-decoration: underline;
    text-decoration-style: dotted;
    text-underline-offset: pxToRem(2);
    font-weight: $font-weight-semibold;
  }

  .meta-price {
    font-weight: $font-weight-semibold;
    font-size: pxToRem(16);

    &.is-free {
      color: #16a34a;
    }
  }

  .delivery-separator {
    display: flex;
    align-items: center;
    gap: space(16);
    color: color(black-200);
    font-size: pxToRem(14);
    padding: space(12) 0;

    &::before,
    &::after {
      content: "";
      flex: 1;
      height: pxToRem(1);
      background: color(black-50);
    }
  }

  .payment-option {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    gap: space(16);
    padding: pxToRem(20);
    border-radius: pxToRem(20);
    border: pxToRem(1) solid color(black-50);
    background: color(black-0);
    cursor: pointer;
    width: 100%;
    text-align: left;

    @include media-up(md) {
      flex-direction: row;
      align-items: center;
    }

    &.is-active {
      border-color: color(black-800);
      background: color(white);
    }

    .atom-radio {
      flex-shrink: 0;
    }
  }

  .payment-main {
    display: flex;
    align-items: center;
    gap: space(16);
  }

  .payment-icon {
    width: pxToRem(40);
    height: pxToRem(40);
    border-radius: space(12);
    background: color(white);
    border: pxToRem(1) solid color(black-50);
    display: inline-flex;
    align-items: center;
    justify-content: center;

    img {
      width: pxToRem(22);
      height: pxToRem(22);
      display: block;
    }
  }

  .payment-title {
    font-weight: $font-weight-semibold;
  }

  .payment-subtitle {
    font-size: pxToRem(13);
    color: color(black-300);
  }

  .payment-meta {
    display: flex;
    align-items: center;
    gap: space(12);
    width: 100%;
    justify-content: space-between;
    flex-wrap: wrap;

    @include media-up(md) {
      width: auto;
      flex-wrap: nowrap;
    }
  }

  .payment-badges {
    display: flex;
    gap: space(4);
    flex-wrap: wrap;

    img {
      height: pxToRem(20);
      width: auto;
      display: block;
    }
  }

  .login-prompt {
    font-size: pxToRem(14);
    color: color(black-300);

    a,
    .login-link {
      color: color(orange-200);
      text-decoration: underline;
      font-weight: $font-weight-semibold;
    }

    .login-link {
      border: none;
      background: none;
      padding: 0;
      font-size: inherit;
      font-family: inherit;
      cursor: pointer;
    }
  }

  .input-grid {
    display: grid;
    gap: space(16);
    align-items: start;

    @include media-up(md) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    &--thirds {
      @include media-up(md) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    &--single {
      @include media-up(md) {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  }

  .review-intro {
    color: color(black-300);
    font-size: pxToRem(14);
  }

  .review-list {
    margin-top: space(16);
    border-top: pxToRem(1) solid color(black-50);
  }

  .review-row {
    display: flex;
    justify-content: space-between;
    padding: space(12) 0;
    border-bottom: pxToRem(1) solid color(black-50);
    font-size: pxToRem(14);

    span:first-child {
      color: color(black-300);
    }
  }

  .review-checks {
    margin-top: space(16);
    padding-top: space(16);
    border-top: pxToRem(1) solid color(black-50);
    display: grid;
    gap: space(12);

    a {
      color: color(orange-200);
      text-decoration: underline;
    }
  }

  .summary-card {
    background: color(black-0);
    border: pxToRem(1) solid color(black-50);
    border-radius: space(32);
    padding: space(32);
    display: grid;
    gap: space(24);
    position: sticky;
    top: space(96);

    h3 {
      font-weight: $font-weight-semibold;
      font-size: pxToRem(28);
    }
  }

  .summary-header {
    display: grid;
    gap: space(16);

    h5 {
      font-weight: $font-weight-bold;
      margin-bottom: 0;
    }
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

  .summary-section {
    display: grid;
    gap: space(12);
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

  .summary-cta {
    width: 100%;
    justify-content: center;
    text-align: center;

    &[disabled] {
      opacity: 0.6;
      cursor: not-allowed;
      box-shadow: none;
    }
  }

  .summary-link-btn {
    width: 100%;
    display: block;
  }

  .summary-actions {
    display: grid;
    gap: space(16);
  }

  .sidebar-back {
    display: inline-flex;
    align-items: center;
    gap: space(8);
    color: color(black-600);
    font-weight: $font-weight-semibold;
    width: fit-content;
    margin: 0 auto;
    border: none;
    background: none;
    padding: 0;
    font-size: inherit;
    font-family: inherit;
    cursor: pointer;

    &:hover {
      text-decoration: underline;
    }

    @include focus-ring($color: color(black-600));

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
}
</style>
