<template>
  <div class="wrapper">
    <div class="container">
      <div class="layout">
        <div class="intro">
          <h3 class="mb-64">
            <span>Join our creators</span><br />
            and make your mark
          </h3>

          <div class="buttons" v-show="canScrollPrev || canScrollNext">
            <button
              type="button"
              :disabled="!canScrollPrev"
              aria-label="Previous review"
              @click="scrollByStep(-1)">
              <img class="left" :src="IconArrowRight" alt="" />
            </button>
            <button
              type="button"
              :disabled="!canScrollNext"
              aria-label="Next review"
              @click="scrollByStep(1)">
              <img :src="IconArrowRight" alt="" />
            </button>
          </div>
        </div>

        <div ref="reviewsRail" class="reviews-rail">
          <div ref="reviewsTrack" class="reviews">
            <div v-for="review in reviews" :key="review.id" class="review">
              <img
                class="avatar mb-24"
                src="../assets/images/avatar.png"
                alt="" />

              <p class="description mb-32">
                {{ review.text }}
              </p>

              <p>{{ review.name }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import IconArrowRight from "~/assets/images/icons/arrow-right.svg";

const reviews = [
  {
    id: 1,
    text: "The stickers held up through rain and mud on our bikes. Colors stayed sharp.",
    name: "David K.",
  },
  {
    id: 2,
    text: "We used Sticketa for packaging labels and the print matched our brand perfectly.",
    name: "Anna L.",
  },
  {
    id: 3,
    text: "Fast turnaround and the editor was easy. We shipped a launch kit in a week.",
    name: "Tomas R.",
  },
  {
    id: 4,
    text: "The matte finish looked premium and did not scuff in transit.",
    name: "Petra M.",
  },
  {
    id: 5,
    text: "Customer support helped adjust sizes and the final cut was spot on.",
    name: "Lukas S.",
  },
];

const reviewsRail = ref<HTMLElement | null>(null);
const reviewsTrack = ref<HTMLElement | null>(null);
const canScrollPrev = ref(false);
const canScrollNext = ref(false);

const getScrollStep = () => {
  const rail = reviewsRail.value;
  const track = reviewsTrack.value;
  const card = track?.querySelector<HTMLElement>(".review");

  if (!rail || !card || !track) {
    return rail?.clientWidth ?? 0;
  }

  const styles = getComputedStyle(track);
  const gap = Number.parseFloat(styles.columnGap || styles.gap) || 0;
  return card.offsetWidth + gap;
};

const updateScrollState = () => {
  const rail = reviewsRail.value;
  if (!rail) return;
  const maxScroll = rail.scrollWidth - rail.clientWidth;
  canScrollPrev.value = rail.scrollLeft > 0;
  canScrollNext.value = rail.scrollLeft < maxScroll - 1;
};

const scrollByStep = (direction: number) => {
  const rail = reviewsRail.value;
  if (!rail) return;
  const step = getScrollStep();
  rail.scrollBy({ left: step * direction, behavior: "smooth" });
};

const handleResize = () => {
  updateScrollState();
};

onMounted(() => {
  updateScrollState();

  const rail = reviewsRail.value;
  if (rail) {
    rail.addEventListener("scroll", updateScrollState, { passive: true });
  }

  window.addEventListener("resize", handleResize);
});

onBeforeUnmount(() => {
  const rail = reviewsRail.value;
  if (rail) {
    rail.removeEventListener("scroll", updateScrollState);
  }

  window.removeEventListener("resize", handleResize);
});
</script>

<style lang="scss" scoped>
.wrapper {
  .layout {
    display: flex;
    flex-direction: column;
    gap: space(32);

    @include media-up(xl) {
      flex-direction: row;
      align-items: flex-start;
      gap: space(64);
    }
  }

  .intro {
    h3 {
      font-weight: $font-weight-semibold;

      span {
        color: color(orange-200);
      }
    }
  }

  .buttons {
    display: none;

    @include media-up(xl) {
      display: flex;
      gap: space(16);
    }

    button {
      border-radius: 50%;
      width: pxToRem(40);
      height: pxToRem(40);
      border: pxToRem(1) solid color(black-50);
      background: color(white);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      @include focus-ring($color: color(orange-200));

      &:disabled {
        background: color(black-100);
      }

      img {
        width: space(24);
      }

      .left {
        transform: rotate(180deg);
      }
    }
  }

  .reviews-rail {
    overflow-x: auto;
    margin-right: -#{space(24)};
    -webkit-overflow-scrolling: touch;

    @include media-up(lg) {
      margin-right: min(
        -#{space(32)},
        calc((100vw - #{pxToRem(1440)}) / -2 - #{space(32)})
      );
    }

    @include media-up(xl) {
      overflow: hidden;
      flex: 1;
      min-width: 0;
    }
  }

  .reviews {
    display: flex;
    gap: space(16);
    width: max-content;

    .review {
      flex: 0 0 auto;
      width: min(85vw, #{pxToRem(360)});
      max-width: pxToRem(385);
      text-align: center;
      padding: space(32) space(24);

      .avatar {
        width: pxToRem(94);
        height: pxToRem(94);
      }

      .description {
        font-weight: $font-weight-medium;
        color: color(black-800);
        line-height: 1.4;
      }
    }
  }
}
</style>
