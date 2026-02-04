<template>
  <div class="faq" :class="{ open }">
    <button class="question" type="button" @click="emit('toggle', index)">
      <p>{{ item.question }}</p>

      <span class="toggle" aria-hidden="true" />
    </button>

    <transition name="faq-answer">
      <div v-if="open" class="answer">
        {{ item.answer }}
      </div>
    </transition>
  </div>
</template>

<script lang="ts" setup>
import type { FaqItemEmits, FaqItemProps } from "~/types/components";

defineProps<FaqItemProps>();

const emit = defineEmits<FaqItemEmits>();
</script>

<style lang="scss" scoped>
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
