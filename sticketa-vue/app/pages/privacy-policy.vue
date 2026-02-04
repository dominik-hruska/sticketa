<template>
  <LegalPage
    title="Privacy Policy"
    lead="We care about your privacy. This policy explains what information we collect, why we collect it, and how we keep it safe."
    :sections="sections" />
</template>

<script lang="ts" setup>
import LegalPage from "~/components/LegalPage.vue";

const sections = [
  {
    title: "Information We Collect",
    blocks: [
      {
        title: "Details you provide",
        paragraphs: [
          "We may collect your name, email address, shipping address, and other details you share when placing an order or contacting support.",
          "When you upload artwork, we process the files only to fulfill your order and improve print quality.",
        ],
      },
      {
        title: "Usage data",
        paragraphs: [
          "We collect basic usage data such as pages viewed, device type, and approximate location to improve performance and user experience.",
          "This data is aggregated and does not directly identify you.",
        ],
      },
      {
        title: "How we use your data",
        paragraphs: [
          "We use your information to process orders, provide customer support, and communicate important updates about your purchase.",
          "You can opt out of marketing messages at any time using the link in our emails.",
        ],
      },
    ],
  },
];
</script>
