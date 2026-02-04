<template>
  <div class="container pt-32 pb-120">
    <div class="intro">
      <h1 class="mb-16">Otázky a odpovědi</h1>
      <p>
        Your privacy is important to us at Untitled. We respect your privacy
        regarding any information we may collect from you across our website.
      </p>
    </div>

    <FaqItem
      v-for="(item, index) in faqs"
      :key="item.question"
      :item="item"
      :index="index"
      :open="isOpen(index)"
      @toggle="toggle" />
  </div>
</template>

<script setup lang="ts">
import FaqItem from "~/components/FaqItem.vue";
import type { FaqItem as FaqItemData } from "~/types/components";

const faqs: FaqItemData[] = [
  {
    question: "How do I place an order?",
    answer:
      "Upload your design, pick size and material, and proceed to checkout. We will take it from there.",
  },
  {
    question: "Can I order a sample before a full run?",
    answer:
      "Yes. Small prototype orders are available so you can test print quality and sizing.",
  },
  {
    question: "What file formats are supported?",
    answer: "We accept PDF, AI, EPS, SVG, and high-resolution PNG files.",
  },
  {
    question: "Do you ship internationally?",
    answer:
      "We ship across the EU and selected international destinations. Shipping options appear at checkout.",
  },
  {
    question: "Can I edit my order after submitting?",
    answer:
      "Contact support within 12 hours of purchase and we will do our best to adjust it.",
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
.intro {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: space(64);

  h1 {
    font-weight: $font-weight-bold;
  }

  p {
    font-size: pxToRem(20);
    color: color(black-300);
    max-width: pxToRem(800);
  }
}
</style>
