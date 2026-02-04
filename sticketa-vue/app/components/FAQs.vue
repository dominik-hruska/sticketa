<template>
  <div class="container">
    <div class="faqs-wrapper">
      <h3>Frequently asked questions about Custom Stickers</h3>

      <div class="faqs">
        <FaqItem
          v-for="(item, index) in faqs"
          :key="item.question"
          :item="item"
          :index="index"
          :open="isOpen(index)"
          @toggle="toggle" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import FaqItem from "~/components/FaqItem.vue";
import type { FaqItem as FaqItemData } from "~/types/components";

const faqs: FaqItemData[] = [
  {
    question: "What materials are your stickers made of?",
    answer:
      "We use durable vinyl with weather-resistant laminate, so they’re waterproof, UV resistant, and safe for indoor or outdoor use.",
  },
  {
    question: "Can I order custom sizes and shapes?",
    answer:
      "Yes—upload your design and choose die-cut, kiss-cut, or sheet formats in any size from 1 cm up to poster scale.",
  },
  {
    question: "How long does production and delivery take?",
    answer:
      "Production usually takes 2–3 business days, and EU shipping adds another 2–5 days depending on your location.",
  },
  {
    question: "Do you offer design help?",
    answer:
      "Absolutely. You can start with templates in our editor or request a quick design assist from our team after checkout.",
  },
  {
    question: "Are the stickers easy to remove?",
    answer:
      "Our standard vinyl adheres firmly but removes cleanly from most smooth surfaces without leaving sticky residue.",
  },
  {
    question: "Is there a minimum order quantity?",
    answer:
      "We keep MOQs low—single prototypes are fine, and larger runs get automatic volume discounts at checkout.",
  },
];

const openIndexes = ref<number[]>([]);

const toggle = (index: number) => {
  if (openIndexes.value.includes(index)) {
    openIndexes.value = openIndexes.value.filter((i) => i !== index);
  } else {
    openIndexes.value = [...openIndexes.value, index];
  }
};

const isOpen = (index: number) => openIndexes.value.includes(index);
</script>

<style lang="scss" scoped>
.faqs-wrapper {
  @include media-up(lg) {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }

  h3 {
    font-weight: $font-weight-semibold;
    flex: 1;
    max-width: pxToRem(300);
  }

  .faqs {
    @include media-up(lg) {
      max-width: 55%;
      width: 100%;
      flex-shrink: 0;
    }
  }
}
</style>
