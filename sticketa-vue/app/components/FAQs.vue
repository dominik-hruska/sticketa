<template>
  <div class="container">
    <div class="faqs-wrapper">
      <h3>Frequently asked questions about Custom Stickers</h3>

      <div class="faqs">
        <div
          v-for="(item, index) in faqs"
          :key="item.question"
          class="faq"
          :class="{ open: isOpen(index) }">
          <button class="question" type="button" @click="toggle(index)">
            <p>{{ item.question }}</p>

            <span class="toggle" aria-hidden="true" />
          </button>

          <transition name="faq-answer">
            <div v-if="isOpen(index)" class="answer">
              {{ item.answer }}
            </div>
          </transition>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const faqs = [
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

    .faq {
      border-bottom: pxToRem(1) solid color(black-50);
      padding: space(24) 0;

      &.open {
        .question {
          margin-bottom: space(24);

          .toggle {
            background: color(black-700);

            &::before {
              transform: translate(-50%, -50%) rotate(90deg) scaleX(0);
              background: color(white);
            }

            &::after {
              background: color(white);
            }
          }
        }
      }

      .question {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: space(16);
        width: 100%;
        border: none;
        background: transparent;
        color: inherit;
        appearance: none;
        padding: 0;
        text-align: left;
        cursor: pointer;
        font-weight: $font-weight-semibold;
        font-family: $font-body;
        font-size: space(16);
        transition: background 0.2s ease, color 0.2s ease, margin 0.25s ease;

        @include focus-ring($color: color(orange-200));

        &:hover,
        &:focus-visible {
          .toggle {
            background: color(black-500);

            &::before,
            &::after {
              background: color(white);
            }
          }
        }

        .toggle {
          position: relative;
          width: space(24);
          height: space(24);
          background: color(black-50);
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;

          &::before,
          &::after {
            content: "";
            position: absolute;
            background: color(black-700);
            transition: transform 0.2s ease, background 0.2s ease;
          }

          &::after {
            width: pxToRem(10);
            height: pxToRem(2);
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
          }

          &::before {
            width: pxToRem(10);
            height: pxToRem(2);
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(90deg);
          }
        }
      }

      .answer {
        color: color(black-400);
        font-size: pxToRem(16);
        line-height: 1.6;
      }
    }
  }
}

.faq-answer-enter-active,
.faq-answer-leave-active {
  transition: max-height 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.35s ease, transform 0.45s ease;
  overflow: hidden;
}

.faq-answer-enter-from,
.faq-answer-leave-to {
  opacity: 0;
  transform: translateY(-#{space(4)});
  max-height: 0;
}

.faq-answer-enter-to,
.faq-answer-leave-from {
  max-height: #{pxToRem(400)};
}
</style>
