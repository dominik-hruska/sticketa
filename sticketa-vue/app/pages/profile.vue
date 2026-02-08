<template>
  <div class="profile-page">
    <div class="profile-inner container">
      <div class="tabs-nav" role="tablist" aria-label="Profile sections">
        <button
          type="button"
          class="tab-button"
          role="tab"
          :aria-selected="activeTab === 'orders'"
          :class="{ 'is-active': activeTab === 'orders' }"
          @click="setActiveTab('orders')">
          My orders
        </button>
        <button
          type="button"
          class="tab-button"
          role="tab"
          :aria-selected="activeTab === 'settings'"
          :class="{ 'is-active': activeTab === 'settings' }"
          @click="setActiveTab('settings')">
          Account settings
        </button>
      </div>

      <section v-if="activeTab === 'orders'" class="tab-content">
        <h2 class="section-title">My orders</h2>

        <div v-if="orders.length > 0" class="orders-list">
          <NuxtLink
            v-for="(order, index) in orders"
            :key="`${order.id}-${index}`"
            :to="orderLink(order.id)"
            class="order-card">
            <div class="order-info">
              <div class="order-info-top">
                <div class="order-id">
                  <span
                    class="order-id-icon"
                    aria-hidden="true"
                    v-html="packageIcon"></span>
                  <span class="order-id-value">{{ order.id }}</span>
                </div>
                <span
                  class="status-pill"
                  :class="{
                    'status-pill--production':
                      order.statusVariant === 'production',
                    'status-pill--delivered':
                      order.statusVariant === 'delivered',
                  }">
                  {{ order.status }}
                </span>
              </div>

              <div class="order-info-bottom">
                <span class="order-date">{{ order.date }}</span>
                <span class="order-total">€{{ order.total.toFixed(2) }}</span>
              </div>
            </div>

            <div class="order-visual">
              <div class="thumbs">
                <div class="thumb">
                  <img
                    class="thumb-inner"
                    :src="stickerImage"
                    alt=""
                    loading="lazy"
                    aria-hidden="true" />
                </div>
                <div v-if="order.thumbnails > 1" class="thumb">
                  <img
                    class="thumb-inner"
                    :src="stickerImage"
                    alt=""
                    loading="lazy"
                    aria-hidden="true" />
                </div>
                <div v-if="order.thumbnails > 2" class="thumb thumb--count">
                  +{{ order.thumbnails - 2 }}
                </div>
              </div>

              <span
                class="order-chevron"
                aria-hidden="true"
                v-html="chevronRightIcon"></span>
            </div>
          </NuxtLink>
        </div>

        <div v-else class="empty-orders">
          <span
            class="empty-icon"
            aria-hidden="true"
            v-html="packageIcon"></span>
          <p>No orders yet</p>
          <Button secondary small to="/">Start shopping</Button>
        </div>
      </section>

      <section v-else class="tab-content">
        <h2 class="section-title">Account settings</h2>

        <article class="settings-card">
          <ProfileCardHeader
            title="Personal information"
            :icon="userIcon"
            :is-editing="isEditing('personal')"
            @edit="openEditSection('personal')" />

          <div v-if="!isEditing('personal')" class="info-grid">
            <div>
              <p class="field-label">First name</p>
              <p class="field-value">{{ personalInfo.firstName }}</p>
            </div>
            <div>
              <p class="field-label">Last name</p>
              <p class="field-value">{{ personalInfo.lastName }}</p>
            </div>
            <div>
              <p class="field-label">Email</p>
              <p class="field-value field-value--break">
                {{ personalInfo.email }}
              </p>
            </div>
            <div>
              <p class="field-label">Phone</p>
              <p class="field-value">{{ personalInfo.phone }}</p>
            </div>
          </div>

          <div v-else class="edit-panel">
            <div class="form-grid">
              <AtomTextInput
                v-model="personalDraft.firstName"
                label="First name"
                autocomplete="given-name" />
              <AtomTextInput
                v-model="personalDraft.lastName"
                label="Last name"
                autocomplete="family-name" />
              <AtomTextInput
                v-model="personalDraft.email"
                label="Email"
                type="email"
                autocomplete="email" />
              <AtomTextInput
                v-model="personalDraft.phone"
                label="Phone"
                autocomplete="tel" />
            </div>

            <ProfileEditActions
              class="card-actions"
              @cancel="closeEditSection('personal')"
              @save="savePersonalInfo" />
          </div>
        </article>

        <article class="settings-card">
          <ProfileCardHeader
            title="Shipping address"
            :icon="truckIcon"
            :is-editing="isEditing('shipping')"
            @edit="openEditSection('shipping')" />

          <div v-if="!isEditing('shipping')" class="text-block">
            <p class="field-value">{{ shippingInfo.fullName }}</p>
            <p class="field-label-text">{{ shippingInfo.street }}</p>
            <p class="field-label-text">{{ shippingInfo.city }}</p>
            <p class="field-label-text">{{ shippingInfo.country }}</p>
          </div>

          <div v-else class="edit-panel">
            <div class="form-grid">
              <AtomTextInput
                v-model="shippingDraft.fullName"
                label="Full name"
                autocomplete="name" />
              <AtomTextInput
                v-model="shippingDraft.street"
                label="Street"
                autocomplete="street-address" />
              <AtomTextInput
                v-model="shippingDraft.city"
                label="Postal code and city"
                autocomplete="postal-code" />
              <AtomTextInput
                v-model="shippingDraft.country"
                label="Country"
                autocomplete="country-name" />
            </div>

            <ProfileEditActions
              class="card-actions"
              @cancel="closeEditSection('shipping')"
              @save="saveShippingInfo" />
          </div>
        </article>

        <article class="settings-card">
          <ProfileCardHeader
            title="Billing address"
            :icon="paymentCardIcon"
            :is-editing="isEditing('billing')"
            @edit="openEditSection('billing')" />

          <template v-if="!isEditing('billing')">
            <p v-if="billingInfo.sameAsShipping" class="field-label-text">
              Same as shipping address
            </p>
            <div v-else class="text-block">
              <p class="field-value">{{ billingInfo.fullName }}</p>
              <p class="field-label-text">{{ billingInfo.street }}</p>
              <p class="field-label-text">{{ billingInfo.city }}</p>
              <p class="field-label-text">{{ billingInfo.country }}</p>
            </div>
          </template>

          <div v-else class="edit-panel">
            <div class="inline-checkbox">
              <AtomCheckbox
                id="billing-same-as-shipping"
                v-model="billingDraft.sameAsShipping">
                Same as shipping address
              </AtomCheckbox>
            </div>

            <div v-if="!billingDraft.sameAsShipping" class="form-grid">
              <AtomTextInput
                v-model="billingDraft.fullName"
                label="Full name"
                autocomplete="name" />
              <AtomTextInput
                v-model="billingDraft.street"
                label="Street"
                autocomplete="street-address" />
              <AtomTextInput
                v-model="billingDraft.city"
                label="Postal code and city"
                autocomplete="postal-code" />
              <AtomTextInput
                v-model="billingDraft.country"
                label="Country"
                autocomplete="country-name" />
            </div>

            <ProfileEditActions
              class="card-actions"
              @cancel="closeEditSection('billing')"
              @save="saveBillingInfo" />
          </div>
        </article>

        <article class="settings-card">
          <ProfileCardHeader
            title="Password"
            :icon="lockIcon"
            compact
            :is-editing="isEditing('password')"
            @edit="openEditSection('password')" />

          <p v-if="!isEditing('password')" class="field-label-text">
            Last changed: {{ passwordMeta.lastChanged }}
          </p>

          <div v-else class="edit-panel">
            <div class="form-grid">
              <AtomTextInput
                v-model="passwordDraft.currentPassword"
                label="Current password"
                type="password"
                autocomplete="current-password" />
              <AtomTextInput
                v-model="passwordDraft.newPassword"
                label="New password"
                type="password"
                autocomplete="new-password" />
              <AtomTextInput
                v-model="passwordDraft.confirmPassword"
                label="Confirm password"
                type="password"
                autocomplete="new-password" />
            </div>

            <p v-if="passwordMismatch" class="form-error">
              New password and confirmation must match.
            </p>

            <ProfileEditActions
              class="card-actions"
              :save-disabled="isPasswordSaveDisabled"
              @cancel="closeEditSection('password')"
              @save="savePassword" />
          </div>
        </article>

        <article class="delete-card">
          <h3 class="delete-title">Delete account</h3>
          <p class="delete-text">
            Are you sure you want to delete your account? Please note that all
            stored data and saved designs will be permanently removed and cannot
            be recovered.
          </p>

          <div class="delete-confirm">
            <AtomCheckbox id="confirm-delete" v-model="deleteConfirmed">
              I understand that my account and all associated data will be
              permanently deleted.
            </AtomCheckbox>
          </div>

          <Button
            remove
            small
            class="delete-btn"
            type="button"
            :disabled="!deleteConfirmed">
            Delete account
          </Button>
        </article>
      </section>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "#imports";
import AtomCheckbox from "~/components/AtomCheckbox.vue";
import Button from "~/components/Button.vue";
import ProfileCardHeader from "~/components/ProfileCardHeader.vue";
import ProfileEditActions from "~/components/ProfileEditActions.vue";
import AtomTextInput from "~/components/AtomTextInput.vue";
import chevronRightIcon from "~/assets/images/icons/chevron-right.svg?raw";
import lockIcon from "~/assets/images/icons/lock.svg?raw";
import packageIcon from "~/assets/images/icons/package.svg?raw";
import paymentCardIcon from "~/assets/images/icons/payment-card.svg?raw";
import truckIcon from "~/assets/images/icons/truck.svg?raw";
import userIcon from "~/assets/images/icons/user.svg?raw";
import stickerImage from "~/assets/images/products/sticker.png";
import type {
  AddressInfo,
  BillingInfo,
  PasswordForm,
  PasswordMeta,
  PersonalInfo,
  ProfileEditSection,
  ProfileOrderItem,
  ProfileTab,
} from "~/types/profile";

const route = useRoute();
const router = useRouter();

const orders: ProfileOrderItem[] = [
  {
    id: "7658544",
    date: "Jan 10, 2026",
    status: "In production",
    statusVariant: "production",
    total: 170,
    thumbnails: 1,
  },
  {
    id: "7658544",
    date: "Dec 28, 2025",
    status: "Delivered",
    statusVariant: "delivered",
    total: 80,
    thumbnails: 5,
  },
  {
    id: "7658544",
    date: "Dec 15, 2025",
    status: "Delivered",
    statusVariant: "delivered",
    total: 245,
    thumbnails: 2,
  },
];

const initialPersonalInfo: PersonalInfo = {
  firstName: "Julie",
  lastName: "Kirchnerová",
  email: "julie@kirchnerova.com",
  phone: "+420 777 123 456",
};
const initialShippingInfo: AddressInfo = {
  fullName: "Julie Kirchnerová",
  street: "Main Street 123",
  city: "110 00 Prague",
  country: "Czech Republic",
};
const initialBillingInfo: BillingInfo = {
  sameAsShipping: true,
  fullName: "Julie Kirchnerová",
  street: "Main Street 123",
  city: "110 00 Prague",
  country: "Czech Republic",
};

const activeTab = ref<ProfileTab>("orders");
const activeEditSection = ref<ProfileEditSection | null>(null);
const deleteConfirmed = ref(false);

const personalInfo = ref<PersonalInfo>({
  ...initialPersonalInfo,
});
const personalDraft = ref<PersonalInfo>({ ...personalInfo.value });

const shippingInfo = ref<AddressInfo>({
  ...initialShippingInfo,
});
const shippingDraft = ref<AddressInfo>({ ...shippingInfo.value });

const billingInfo = ref<BillingInfo>({
  ...initialBillingInfo,
});
const billingDraft = ref<BillingInfo>({ ...billingInfo.value });

const passwordMeta = ref<PasswordMeta>({
  lastChanged: "Never",
});
const passwordDraft = ref<PasswordForm>({
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
});

const isEditing = (section: ProfileEditSection) =>
  activeEditSection.value === section;

watch(
  () => route.query.tab,
  (tab) => {
    activeTab.value = tab === "settings" ? "settings" : "orders";
  },
  { immediate: true },
);

const resetDraft = (section: ProfileEditSection) => {
  switch (section) {
    case "personal":
      personalDraft.value = { ...personalInfo.value };
      return;
    case "shipping":
      shippingDraft.value = { ...shippingInfo.value };
      return;
    case "billing":
      billingDraft.value = { ...billingInfo.value };
      return;
    case "password":
      passwordDraft.value = {
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      };
      return;
  }
};

const openEditSection = (section: ProfileEditSection) => {
  resetDraft(section);
  activeEditSection.value = section;
};

const closeEditSection = (section: ProfileEditSection) => {
  resetDraft(section);
  if (activeEditSection.value === section) {
    activeEditSection.value = null;
  }
};

const setActiveTab = (tab: ProfileTab) => {
  activeTab.value = tab;

  const nextQuery = { ...route.query };
  if (tab === "settings") {
    nextQuery.tab = "settings";
  } else {
    delete nextQuery.tab;
  }

  router.replace({ query: nextQuery });
};

const commitDraft = <T extends object>(target: { value: T }, draft: { value: T }) => {
  target.value = { ...draft.value };
  activeEditSection.value = null;
};

const savePersonalInfo = () => commitDraft(personalInfo, personalDraft);

const saveShippingInfo = () => commitDraft(shippingInfo, shippingDraft);

const saveBillingInfo = () => commitDraft(billingInfo, billingDraft);

const passwordMismatch = computed(
  () =>
    Boolean(passwordDraft.value.confirmPassword) &&
    passwordDraft.value.newPassword !== passwordDraft.value.confirmPassword,
);

const isPasswordSaveDisabled = computed(
  () =>
    !passwordDraft.value.newPassword.trim() ||
    passwordDraft.value.newPassword !== passwordDraft.value.confirmPassword,
);

const formatDate = (value: Date) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(value);

const savePassword = () => {
  if (isPasswordSaveDisabled.value) {
    return;
  }

  passwordMeta.value = {
    lastChanged: formatDate(new Date()),
  };
  resetDraft("password");
  activeEditSection.value = null;
};

const orderLink = (id: string) => `/orders/STK-2024-${id}`;
</script>

<style lang="scss" scoped>
.profile-page {
  width: 100%;
  background: color(white);

  .profile-inner {
    width: 100%;
    padding-top: space(24);
    padding-bottom: space(32);

    @include media-up(md) {
      padding-top: space(32);
      padding-bottom: space(48);
    }
  }

  .tabs-nav {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: stretch;
    border-radius: space(16);
    box-shadow: 0 space(8) pxToRem(20) rgba(7, 7, 7, 0.14);
    padding: 0 space(4);
    margin-bottom: space(48);
    overflow: hidden;

    @include media-up(lg) {
      width: auto;
      display: inline-flex;
    }
  }

  .tab-button {
    position: relative;
    border: none;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    min-height: pxToRem(45);
    padding: pxToRem(10) space(12) pxToRem(9);
    font-family: $font-body;
    font-size: pxToRem(16);
    font-weight: $font-weight-semibold;
    color: color(black-200);
    cursor: pointer;
    transition: color 0.2s ease;

    @include media-up(md) {
      padding-left: space(24);
      padding-right: space(24);
    }

    &.is-active {
      color: color(black-800);
    }

    &.is-active::after {
      content: "";
      position: absolute;
      left: space(8);
      right: space(8);
      bottom: 0;
      height: pxToRem(2);
      background: color(orange-200);
      border-radius: pxToRem(2) pxToRem(2) 0 0;
    }
  }

  .tab-content {
    display: grid;
    gap: space(16);
  }

  .section-title {
    margin: 0;
    font-size: pxToRem(18);
    font-weight: $font-weight-semibold;
  }

  .orders-list {
    display: grid;
    gap: space(12);
  }

  .order-card {
    display: grid;
    gap: space(16);
    background: color(white);
    border: pxToRem(1) solid color(black-50);
    border-radius: space(24);
    padding: space(16);
    transition: background 0.2s ease;

    @include media-up(md) {
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      padding: pxToRem(20);
    }

    &:hover {
      background: #f9fafb;
    }
  }

  .order-info {
    display: grid;
    gap: space(8);

    @include media-up(md) {
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      justify-content: space-between;
      gap: space(16);
    }
  }

  .order-info-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: space(12);

    @include media-up(md) {
      justify-content: flex-start;
      gap: space(16);
    }
  }

  .order-info-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: space(12);

    @include media-up(md) {
      justify-content: flex-end;
      gap: space(16);
    }
  }

  .order-id {
    display: inline-flex;
    align-items: center;
    gap: space(8);
  }

  .order-id-icon,
  .order-chevron,
  .empty-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: color(black-300);
    flex-shrink: 0;

    :deep(svg) {
      display: block;
    }

    :deep(svg *) {
      stroke: currentColor;
    }
  }

  .order-id-icon {
    :deep(svg) {
      width: pxToRem(16);
      height: pxToRem(16);
    }
  }

  .order-chevron {
    :deep(svg) {
      width: pxToRem(20);
      height: pxToRem(20);
    }
  }

  .empty-icon {
    margin-bottom: space(16);

    :deep(svg) {
      width: pxToRem(48);
      height: pxToRem(48);
    }
  }

  .order-id-value {
    font-weight: $font-weight-semibold;
  }

  .status-pill {
    font-size: pxToRem(12);
    font-weight: $font-weight-medium;
    padding: pxToRem(4) pxToRem(10);
    border-radius: space(32);

    &--production {
      background: #fef9c3;
      color: #854d0e;
    }

    &--delivered {
      background: #dcfce7;
      color: #166534;
    }
  }

  .order-date {
    font-size: pxToRem(14);
    color: color(black-300);
  }

  .order-total {
    font-size: pxToRem(16);
    font-weight: $font-weight-semibold;
  }

  .order-visual {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: space(12);

    @include media-up(md) {
      justify-content: flex-end;
    }
  }

  .thumbs {
    display: flex;
    margin-right: pxToRem(2);
  }

  .thumb {
    width: pxToRem(40);
    height: pxToRem(40);
    margin-left: pxToRem(-8);
    background: #f3f4f6;
    border-radius: space(8);
    border: pxToRem(2) solid color(white);
    display: inline-flex;
    align-items: center;
    justify-content: center;

    @include media-up(md) {
      width: pxToRem(48);
      height: pxToRem(48);
    }

    &:first-child {
      margin-left: 0;
    }

    &--count {
      font-size: pxToRem(12);
      font-weight: $font-weight-semibold;
      color: color(black-300);
    }
  }

  .thumb-inner {
    width: 74%;
    height: 74%;
    object-fit: contain;
    display: block;
  }

  .empty-orders {
    text-align: center;
    padding: space(48);
    background: #f9fafb;
    border-radius: space(24);

    p {
      margin: 0 0 space(16);
      color: color(black-300);
    }
  }

  .settings-card {
    background: color(black-0);
    border-radius: space(24);
    padding: space(16);

    @include media-up(md) {
      padding: space(24);
    }
  }

  .info-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: space(12);

    @include media-up(sm) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: space(16);
    }
  }

  .text-block {
    display: grid;
    gap: pxToRem(4);
  }

  .field-label {
    margin: 0;
    font-size: pxToRem(12);
    color: color(black-300);

    @include media-up(md) {
      font-size: pxToRem(14);
    }
  }

  .field-value {
    margin: 0;
    font-size: pxToRem(14);
    font-weight: $font-weight-semibold;
    color: color(black-800);

    @include media-up(md) {
      font-size: pxToRem(16);
    }
  }

  .field-value--break {
    word-break: break-all;
  }

  .field-label-text {
    margin: 0;
    font-size: pxToRem(14);
    color: color(black-300);
  }

  .edit-panel {
    display: grid;
    gap: space(16);
  }

  .form-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: space(16);

    @include media-up(md) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    :deep(.atom-input input) {
      font-size: pxToRem(14);
      font-weight: $font-weight-semibold;
    }
  }

  .inline-checkbox,
  .delete-confirm {
    :deep(.atom-checkbox) {
      color: color(black-300);
      width: 100%;
    }

    :deep(.atom-checkbox .text) {
      line-height: 1.45;
    }
  }

  .delete-confirm {
    margin-bottom: space(16);

    :deep(.atom-checkbox .box) {
      border-color: #fca5a5;
    }

    :deep(.atom-checkbox input:checked + .box) {
      background: #dc2626;
      border-color: #dc2626;
    }
  }

  .card-actions {
    margin-top: space(4);
  }

  .form-error {
    margin: 0;
    font-size: pxToRem(12);
    color: #dc2626;
  }

  .delete-card {
    background: #fef2f2;
    border: pxToRem(1) solid #fee2e2;
    border-radius: space(24);
    padding: space(16);

    @include media-up(md) {
      padding: space(24);
    }
  }

  .delete-title {
    margin: 0 0 space(8);
    font-size: pxToRem(16);
    font-weight: $font-weight-semibold;
    color: #dc2626;
  }

  .delete-text {
    margin: 0 0 space(16);
    font-size: pxToRem(14);
    color: color(black-300);
  }

  .delete-btn.btn {
    box-shadow: none;
    border-width: pxToRem(1);
    font-size: pxToRem(14);
    font-weight: $font-weight-semibold;
    height: pxToRem(36);
    padding: 0 space(16);
    line-height: 1;
  }
}
</style>
