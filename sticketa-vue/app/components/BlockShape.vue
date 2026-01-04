<template>
  <div class="wrapper" @click="handleCardClick">
    <div class="shape-wrapper">
      <div v-if="variant === 'all'" class="shape-grid">
        <div v-for="s in allShapes" :key="s" :class="['shape', 'mini', s]" />
      </div>

      <div v-else :class="shapeClasses" />
    </div>

    <div class="low-wrapper">
      <div class="text mb-16">
        <p class="title mb-8">{{ title }}</p>
        <p>{{ description }}</p>
      </div>

      <div class="price">
        <p>{{ priceText }}</p>
        <Button :to="detailLink" small>Detail</Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import Button from "./Button.vue";
import type { BlockShapeProps, ShapeVariant } from "~/types/components";

const props = withDefaults(defineProps<BlockShapeProps>(), {
  shape: "square",
  square: false,
  rectangle: false,
  oval: false,
  circle: false,
  all: false,
  title: "Square Stickers",
  description: "Perfect for unique shapes and logo stickers.",
  priceText: "10 stickers from €90",
});

const variant = computed<ShapeVariant>(() => {
  if (props.all) return "all";
  if (props.rectangle) return "rectangle";
  if (props.oval) return "oval";
  if (props.circle) return "circle";
  if (props.square) return "square";
  return props.shape ?? "square";
});

const shapeClasses = computed(() => ["shape", variant.value]);

const allShapes: Exclude<ShapeVariant, "all">[] = [
  "square",
  "circle",
  "oval",
  "rectangle",
];

const title = computed(() => props.title);
const description = computed(() => props.description);
const priceText = computed(() => props.priceText);

const detailLink = "/detail";
const router = useRouter();

const handleCardClick = (event: MouseEvent) => {
  const target = event.target as HTMLElement | null;
  if (target?.closest("a,button")) return;
  router.push(detailLink);
};
</script>

<style lang="scss" scoped>
.wrapper {
  background: color(black-0);
  width: 100%;
  height: 100%;
  border-radius: space(24);
  border: pxToRem(1) solid color(black-50);
  display: grid;
  grid-template-rows: 1fr auto;
  gap: space(16);
  cursor: pointer;

  &:hover {
    :deep(.btn) {
      box-shadow: none;
    }
  }

  .shape-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: space(24);

    .shape-grid {
      display: grid;
      grid-template-columns: repeat(2, auto);
      gap: space(12);
      align-items: center;
      justify-items: center;
    }

    .shape {
      background: color(orange-200);
      border: space(4) solid color(black-600);
      box-shadow: pxToRem(7) pxToRem(10) 0 0 color(black-600);

      &.square {
        width: clamp(pxToRem(88), 12vw, pxToRem(128));
        height: clamp(pxToRem(88), 12vw, pxToRem(128));
      }

      &.rectangle {
        width: clamp(pxToRem(128), 16vw, pxToRem(176));
        height: clamp(pxToRem(88), 11vw, pxToRem(120));
        border-radius: pxToRem(30);
      }

      &.oval {
        width: clamp(pxToRem(144), 18vw, pxToRem(200));
        height: clamp(pxToRem(84), 10vw, pxToRem(112));
        border-radius: pxToRem(70);
      }

      &.circle {
        width: clamp(pxToRem(96), 12vw, pxToRem(136));
        height: clamp(pxToRem(96), 12vw, pxToRem(136));
        border-radius: 50%;
      }

      &.mini {
        border-width: pxToRem(3);
        box-shadow: pxToRem(4) pxToRem(6) 0 0 color(black-600);

        &.square {
          width: space(48);
          height: space(48);
        }

        &.circle {
          width: space(48);
          height: space(48);
          border-radius: 50%;
        }

        &.oval {
          width: pxToRem(64);
          height: space(48);
          border-radius: pxToRem(70);
        }

        &.rectangle {
          width: pxToRem(64);
          height: space(48);
          border-radius: pxToRem(18);
        }
      }
    }
  }

  .low-wrapper {
    display: grid;
    gap: space(12);
    padding: space(24);
    border-top: pxToRem(1) solid color(black-100);
    align-content: start;

    .text {
      text-align: center;

      .title {
        font-weight: $font-weight-bold;
        font-size: pxToRem(20);
      }
    }

    .price {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: space(12);

      @include media-up(md) {
        justify-content: space-between;
      }
    }
  }
}
</style>
