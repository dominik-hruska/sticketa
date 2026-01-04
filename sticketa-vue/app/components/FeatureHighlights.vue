<template>
  <div class="container">
    <div class="container-wrapper">
      <div v-for="feature in features" :key="feature.title" class="wrapper">
        <span class="icon" v-html="feature.icon" aria-hidden="true" />

        <div class="content">
          <h6 class="mb-8">{{ feature.title }}</h6>

          <p class="desc mb-12">
            {{ feature.description }}
          </p>

          <NuxtLink class="link" :to="feature.linkTo"
            >{{ feature.linkText }}<img :src="IconArrowRight" alt=""
          /></NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import IconTruck from "~/assets/images/icons/truck.svg?raw";
import IconFlag from "~/assets/images/icons/flag.svg?raw";
import IconPencil from "~/assets/images/icons/pencil.svg?raw";
import IconArrowRight from "~/assets/images/icons/arrow-right.svg";

const features = [
  {
    icon: IconTruck,
    title: "Fast production",
    description:
      "Your custom stickers are printed and shipped within a few days. No waiting, no hassle.",
    linkText: "Learn more",
    linkTo: "/",
  },
  {
    icon: IconFlag,
    title: "Made in EU",
    description:
      "All printing and materials sourced locally — sustainable, fast, reliable.",
    linkText: "Our process",
    linkTo: "/",
  },
  {
    icon: IconPencil,
    title: "100% custom design",
    description:
      "Upload your own artwork or create one in our editor — full creative control.",
    linkText: "Start designing",
    linkTo: "/",
  },
];
</script>

<style lang="scss" scoped>
.container-wrapper {
  display: flex;
  flex-direction: column;
  gap: space(32);

  @include media-up(md) {
    flex-direction: row;
    justify-content: space-evenly;
  }

  .wrapper {
    display: flex;
    align-items: start;
    gap: space(12);
    max-width: pxToRem(380);

    @include media-up(md) {
      flex-direction: column;
      align-items: center;
    }

    .icon {
      color: color(orange-200);
      padding: space(12);

      :deep(svg) {
        width: pxToRem(24);
        height: pxToRem(24);
        display: block;
      }
    }

    .content {
      h6 {
        font-weight: $font-weight-bold;
      }

      .desc {
        color: color(black-300);
      }

      .link {
        display: inline-flex;
        gap: space(8);
        @include focus-ring($color: color(orange-200));

        img {
          transition: transform 0.2s ease;
        }

        &:hover {
          text-decoration: underline;

          img {
            transform: translateX(pxToRem(6));
          }
        }
      }

      @include media-up(md) {
        text-align: center;
      }
    }
  }
}
</style>
