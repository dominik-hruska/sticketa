<template>
  <div class="how-it-works">
    <div class="how-it-works-wrapper container">
      <div class="steps" :style="stepsStyle">
        <h4>Create your stickers in 3 easy steps</h4>

        <div
          v-for="(step, index) in steps"
          :key="step.title"
          class="step"
          :class="{
            active: currentIndex === index,
            paused: isPaused && currentIndex === index,
          }"
          @mouseenter="handleHover(index)"
          @mouseleave="handleLeave">
          <span class="number">{{ index + 1 }}</span>
          <div>
            <p class="title">{{ step.title }}</p>
            <p>{{ step.description }}</p>
          </div>
          <span class="progress" aria-hidden="true" />
        </div>

        <Button class="btn-start-desktop" secondary>Start designing</Button>
      </div>

      <div class="preview">
        <img :src="currentStep.image" :alt="currentStep.title" />
      </div>
    </div>

    <div class="btn-start-mobile container">
      <Button secondary>Start designing</Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import howItWorks1 from "~/assets/images/how-it-works-1.png";
import howItWorks2 from "~/assets/images/how-it-works-2.png";
import howItWorks3 from "~/assets/images/how-it-works-3.png";
import type { HowItWorksStepProps } from "~/types/components";
import Button from "./Button.vue";

const steps: HowItWorksStepProps[] = [
  {
    title: "Choose your product",
    description:
      "Start with your preferred sticker type — single, sheet or label roll.",
    image: howItWorks1,
  },
  {
    title: "Upload or design",
    description:
      "Upload your artwork or build it in our editor with templates and fonts.",
    image: howItWorks2,
  },
  {
    title: "Approve & print",
    description:
      "Review the proof, confirm specs, and we’ll print and ship from the EU.",
    image: howItWorks3,
  },
];

const DURATION_MS = 5000;
const currentIndex = ref(0);
const isPaused = ref(false);
let timer: ReturnType<typeof setTimeout> | null = null;
let remainingTime = DURATION_MS; // keeps autoplay and CSS progress aligned after pause/resume
let stepStartedAt = 0;
const currentStep = computed<HowItWorksStepProps>(
  () => steps[currentIndex.value] ?? steps[0]!
);

const clearTimer = () => {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
};

const startTimer = (delay = DURATION_MS) => {
  clearTimer();
  remainingTime = delay;
  stepStartedAt = Date.now();
  timer = setTimeout(() => {
    currentIndex.value = (currentIndex.value + 1) % steps.length;
    startTimer(DURATION_MS);
  }, delay);
};

const pauseTimer = () => {
  if (!timer) return;
  const elapsed = Date.now() - stepStartedAt;
  remainingTime = Math.max(remainingTime - elapsed, 0);
  clearTimer();
};

const handleHover = (index: number) => {
  const previousIndex = currentIndex.value;

  pauseTimer();
  isPaused.value = true;
  currentIndex.value = index;

  if (previousIndex !== index) {
    remainingTime = DURATION_MS;
  }
};

const handleLeave = () => {
  if (!isPaused.value) return;

  isPaused.value = false;
  startTimer(Math.max(remainingTime, 0));
};

const stepsStyle = computed(() => ({
  "--howitworks-duration": `${DURATION_MS}ms`,
}));

onMounted(() => startTimer(DURATION_MS));
onBeforeUnmount(clearTimer);
</script>

<style lang="scss" scoped>
.how-it-works {
  background: color(black-0);
  padding: space(64) 0;

  @include media-up(xxl) {
    padding: space(120) 0;
  }

  .how-it-works-wrapper {
    display: flex;
    justify-content: space-between;
    gap: space(64);
    flex-wrap: wrap;

    @include media-up(xxl) {
      padding: 0 space(120);
    }

    h4 {
      font-weight: $font-weight-bold;
      margin-bottom: 0;

      @include media-up(xxl) {
        margin-bottom: space(64);
      }
    }

    .steps {
      display: flex;
      flex-direction: column;
      gap: space(32);
      flex: 1 1 pxToRem(320);

      .step {
        display: none;
        gap: space(32);
        padding-bottom: space(24);
        border-bottom: pxToRem(1) solid color(black-50);
        position: relative;
        align-items: flex-start;

        &.active {
          display: flex;
        }

        .number {
          padding-top: space(4);
          width: pxToRem(10);
          font-size: space(24);

          @include media-up(lg) {
            font-size: pxToRem(20);
          }
        }

        .title {
          font-weight: $font-weight-semibold;
          font-size: pxToRem(20);
          margin-bottom: space(4);
        }

        .progress {
          position: absolute;
          left: 0;
          bottom: 0;
          height: pxToRem(2);
          width: 100%;
          background: color(black-800);
          transform-origin: left;
          animation-fill-mode: forwards;
          transform: scaleX(0);
        }

        &.active .progress {
          animation: progress var(--howitworks-duration) linear forwards;
        }

        &.paused .progress {
          animation-play-state: paused;
        }

        @include media-up(md) {
          display: flex;
        }
      }
    }

    .preview {
      flex: 1 1 pxToRem(320);
      display: flex;
      justify-content: center;
      align-items: center;

      img {
        max-width: 100%;
        height: auto;
        border-radius: space(16);
      }
    }
  }
}

.btn-start-mobile {
  display: block;
  margin-top: space(64);

  @include media-up(md) {
    display: none;
    margin-top: 0;
  }
}

.btn-start-desktop {
  display: none;

  @include media-up(md) {
    display: block;
  }
}

@keyframes progress {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}
</style>
