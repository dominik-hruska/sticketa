<template>
  <div class="how-it-works">
    <div class="how-it-works-wrapper container">
      <div class="steps">
        <h4>Create your stickers in 3 easy steps</h4>

        <div v-for="(step, index) in steps" :key="step.title" class="step">
          <span class="number">{{ index + 1 }}</span>
          <div>
            <p class="title">{{ step.title }}</p>
            <p>{{ step.description }}</p>
          </div>
        </div>
      </div>

      <div>
        <img src="./../assets/images/how-it-works-1.png" alt="" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const steps = [
  {
    title: "Choose your product",
    description:
      "Start with your preferred sticker type — single, sheet or label roll.",
  },
  {
    title: "Upload or design",
    description:
      "Upload your artwork or build it in our editor with templates and fonts.",
  },
  {
    title: "Approve & print",
    description:
      "Review the proof, confirm specs, and we’ll print and ship from the EU.",
  },
];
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

    h4 {
      font-weight: $font-weight-bold;
      margin-bottom: 0;
    }

    .steps {
      display: flex;
      flex-direction: column;
      gap: space(32);

      .step {
        display: flex;
        gap: space(32);
        padding-bottom: space(24);
        border-bottom: pxToRem(1) solid color(black-50);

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
      }
    }
  }
}
</style>
