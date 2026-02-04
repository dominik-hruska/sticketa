<template>
  <NuxtLayout>
    <div class="error pt-32 pb-120">
      <div class="container wrapper">
        <h1 class="mb-8">Oops!</h1>
        <p class="mb-64">{{ description }}</p>
        <img :src="errorImageSrc" :alt="imageAlt" class="mb-32" />

        <Button v-if="isServerError" class="mb-16" @click="handleTryAgain">
          Try again
        </Button>
        <Button secondary to="/">Go back to our homepage</Button>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { NuxtError } from "#app";
import error404 from "~/assets/images/404.png";
import error500 from "~/assets/images/500.png";
import Button from "./components/Button.vue";

const props = defineProps<{ error?: NuxtError }>();

const statusCode = computed(() => props.error?.statusCode ?? 404);
const isServerError = computed(() => statusCode.value >= 500);
const errorImageSrc = computed(() =>
  statusCode.value === 404 ? error404 : error500,
);

const description = computed(() =>
  isServerError.value
    ? "We hit a snag on our side. Please try again in a moment."
    : "This page seems to be missing.",
);
const imageAlt = computed(() => (isServerError.value ? "500" : "404"));

const handleTryAgain = () => {
  if (import.meta.client) {
    window.location.reload();
  }
};
</script>

<style lang="scss" scoped>
.error {
  background-color: color(orange-0);

  .wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  h1 {
    font-family: "Cherry Bomb One", cursive;
    color: color(orange-800);
  }

  p {
    font-weight: $font-weight-semibold;
    color: color(orange-800);
    font-size: pxToRem(20);
  }

  img {
    width: 100%;
    max-width: pxToRem(720);
    height: auto;
  }
}
</style>
