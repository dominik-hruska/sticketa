<template>
  <div class="wrapper">
    <div class="wrapper-detail container py-120">
      <section class="section">
        <div class="section-header">
          <h5 class="mb-0">More about square stickers</h5>
          <button
            class="toggle"
            type="button"
            :aria-expanded="detailOpen"
            @click="detailOpen = !detailOpen">
            <img
              class="icon"
              :class="{ 'is-collapsed': !detailOpen }"
              :src="IconArrowBasic"
              alt="" />
          </button>
        </div>

        <div v-show="detailOpen" class="section-body">
          <p class="description">
            Custom square stickers are a fast and easy way to promote your
            business, brand or event. Thick, durable laminated vinyl protects
            your stickers from scratches, water & sunlight. They are even
            dishwasher safe!
          </p>
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <h5 class="mb-0">More about square stickers</h5>
          <button
            class="toggle"
            type="button"
            :aria-expanded="parametersOpen"
            @click="parametersOpen = !parametersOpen">
            <img
              class="icon"
              :class="{ 'is-collapsed': !parametersOpen }"
              :src="IconArrowBasic"
              alt="" />
          </button>
        </div>

        <div v-show="parametersOpen" class="section-body">
          <div class="parameters-list">
            <div class="parameters-info">
              <span>Waterproof</span>
              <span class="info">Waterproof</span>
            </div>
            <div class="parameters-info">
              <span>Displacement</span>
              <span class="info">Displacement</span>
            </div>
            <div class="parameters-info">
              <span>Gearbox</span>
              <span class="info"
                >Writable with Permanent Marker Writable with Permanent
                Marker</span
              >
            </div>
            <div class="parameters-info">
              <span>Technology</span>
              <span class="info">XXXXXX</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script lang="ts" setup>
import IconArrowBasic from "~/assets/images/icons/arrow-basic.svg";

const detailOpen = ref(true);
const parametersOpen = ref(true);
</script>

<style lang="scss" scoped>
.wrapper {
  background: color(black-0);

  .wrapper-detail {
    display: grid;
    gap: space(32);

    .section {
      @include media-up(xl) {
        display: flex;
        justify-content: space-evenly;
        align-items: flex-start;
      }

      .section-header {
        font-weight: $font-weight-semibold;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: space(12);
        margin-bottom: space(24);

        .toggle {
          border: none;
          background: none;
          padding: 0;
          line-height: 0;
          cursor: pointer;
          @include focus-ring($color: color(orange-200));

          @include media-up(xl) {
            display: none;
          }

          .icon {
            transition: transform 0.2s ease;

            &.is-collapsed {
              transform: rotate(180deg);
            }
          }
        }
      }

      .section-body {
        @include media-up(xl) {
          max-width: pxToRem(500);
        }

        .description {
          color: color(black-300);
        }

        .parameters-list {
          display: grid;
          gap: space(32);

          .parameters-info {
            display: grid;
            grid-template-columns: 1fr 1fr;
            padding-bottom: space(8);
            border-bottom: pxToRem(1) solid color(black-50);

            .info {
              font-weight: $font-weight-semibold;
            }
          }
        }
      }
    }
  }
}
</style>
