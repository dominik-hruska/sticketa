<template>
  <div class="footer">
    <div class="container">
      <div class="top-level">
        <div class="content">
          <h5>Create. Upload. Stick it.</h5>
          <p>
            Custom stickers and labels made just for you. High-quality printing,
            fast delivery, and full creative freedom.
          </p>
        </div>

        <Button class="btn" small>Go editor</Button>
      </div>

      <hr />

      <div class="center-level">
        <div class="logo-wrapper">
          <img class="logo" src="./../assets/images/logo.svg" />
          <div class="contacts">
            <a href="">info@sticketa.com</a>
            <a href="">+420 777 876 522</a>
          </div>
        </div>

        <div class="column">
          <p class="title">Help & Guides</p>
          <ul>
            <li>About stickers</li>
            <li>About labels</li>
            <li>Video tutorials</li>
            <li><NuxtLink to="/faqs">FAQ</NuxtLink></li>
          </ul>
        </div>
        <div class="column">
          <p class="title">Shopping Info</p>
          <ul>
            <li>Shipping & payment</li>
            <li>Delivery time</li>
            <li>
              <NuxtLink to="/terms-and-conditions">Terms & conditions</NuxtLink>
            </li>
            <li><NuxtLink to="/privacy-policy">Privacy policy</NuxtLink></li>
            <li>Return & refund policy</li>
          </ul>
        </div>
        <div class="column">
          <p class="title">About & Inspiration</p>
          <ul>
            <li>About stickers</li>
            <li>About labels</li>
            <li>Video tutorials</li>
            <li><NuxtLink to="/faqs">FAQ</NuxtLink></li>
          </ul>
        </div>
      </div>

      <hr />

      <div class="payments-level">
        <img :src="applePayLogo" alt="Apple Pay" />
        <img :src="googlePayLogo" alt="Google Pay" />
        <img :src="masterCardLogo" alt="Mastercard" />
        <img :src="paypalLogo" alt="PayPal" />
        <img :src="visaLogo" alt="Visa" />
      </div>

      <hr />

      <div class="low-level">
        <p>© {{ currentYear }} Sticketa — All rights reserved</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import Button from "./Button.vue";
import applePayLogo from "~/assets/images/payments/apple-pay.svg";
import googlePayLogo from "~/assets/images/payments/google-pay.svg";
import masterCardLogo from "~/assets/images/payments/master-card.svg";
import paypalLogo from "~/assets/images/payments/paypal.svg";
import visaLogo from "~/assets/images/payments/visa.svg";

const currentYear = new Date().getFullYear();
</script>

<style lang="scss" scoped>
.footer {
  padding-top: space(48);
  background: color(black-0);
  padding-bottom: space(48);

  @include media-up(lg) {
    padding-top: space(64);
  }

  .top-level {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: space(32);

    @include media-up(lg) {
      display: grid;
      grid-template-columns: 1fr 22%;
      align-items: start;
    }

    .content {
      @include media-up(lg) {
        max-width: pxToRem(680);
      }

      h5 {
        font-weight: $font-weight-semibold;
      }

      p {
        color: color(black-300);
        font-size: pxToRem(18);
        font-weight: $font-weight-semibold;

        @include media-up(lg) {
          font-size: pxToRem(20);
        }
      }
    }

    &:deep(.btn) {
      width: 100%;

      @include media-up(md) {
        width: initial;
      }
    }
  }

  .center-level {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: space(32);

    @include media-up(md) {
      gap: space(64);
      flex-direction: row;
    }

    @include media-up(xl) {
      padding-right: space(240);
    }

    .logo-wrapper {
      .logo {
        margin-bottom: space(16);

        @include media-up(lg) {
          margin-bottom: space(32);
        }
      }

      .contacts {
        display: grid;
        gap: space(8);
        color: color(black-400);
      }
    }

    .column {
      .title {
        margin-bottom: space(16);
        color: color(black-300);
      }

      ul {
        padding: 0;
        list-style-type: none;
        display: grid;
        gap: space(12);

        li {
          font-weight: $font-weight-semibold;
          color: color(black-300);
          letter-spacing: 0.02em;
        }
      }
    }
  }

  .payments-level {
    display: flex;
    gap: space(12);

    img {
      filter: drop-shadow(0 pxToRem(3) pxToRem(8) rgba(color(black-500), 0.1));
    }
  }

  .low-level {
    color: color(black-500);
  }

  hr {
    border: none;
    border-top: pxToRem(1) solid color(black-50);
    margin-top: space(32);
    padding-bottom: space(32);

    @include media-up(lg) {
      margin-top: space(48);
      padding-bottom: space(48);
    }
  }
}
</style>
