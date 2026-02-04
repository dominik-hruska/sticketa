<template>
  <div class="stack pt-32">
    <HeroSection />

    <ProductsNav />

    <HowItWorks />

    <CallToAction v-bind="primaryCta" />

    <GallerySelection />

    <Creators />

    <CallToAction v-bind="secondaryCta" />

    <FAQs />
  </div>
</template>

<script lang="ts" setup>
import HeroSection from "~/components/HeroSection.vue";
import CallToAction from "~/components/CallToAction.vue";
import FAQs from "~/components/FAQs.vue";
import HowItWorks from "~/components/HowItWorks.vue";
import ProductsNav from "~/components/ProductsNav.vue";
import GallerySelection from "~/components/GallerySelection.vue";
import Creators from "~/components/Creators.vue";

import type { CallToActionProps } from "~/types/components";

const primaryCta: CallToActionProps = {
  titleLine1: "Get Your Stickers, Label",
  titleLine2: "and more easy and fast",
  description:
    "Design and order your stickers in minutes. Choose from various shapes, materials and finishes — all printed in the EU with top quality.",
  btnText: "Start your creation today",
  btnLink: "/editor",
};

const secondaryCta: CallToActionProps = {
  titleLine1: "Creative solutions,",
  titleLine2: "made for your brand.",
  btnText: "Go editor",
  btnLink: "/start",
};
</script>
