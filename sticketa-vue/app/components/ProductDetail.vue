<template>
  <div class="detail-wrapper container">
    <div class="wrapper-gallery">
      <div class="gallery">
        <div
          v-for="(placeholder, index) in galleryPlaceholders"
          :key="index"
          class="gallery-item"
          :class="{
            'gallery-item--large': placeholder.size === 'large',
            'gallery-item--square': placeholder.size === 'square',
          }"></div>
      </div>
    </div>

    <section>
      <Label class="mb-12" />

      <div class="product mb-24">
        <h5>Stickers rounded</h5>

        <p class="product-description">
          Tough vinyl stickers with smooth rounded corners that stay bright and
          stick to any surface
        </p>
      </div>

      <div class="selection-wrapper">
        <div
          v-for="selection in selections"
          :key="selection.title"
          class="selection">
          <p class="selection-title">{{ selection.title }}</p>
          <div class="selection-btn">
            <Button
              v-for="option in selection.options"
              :key="option.label"
              detail
              :detail-icon-src="option.iconSrc"
              :detail-icon-svg="option.iconSvg"
              :detail-icon-alt="option.iconAlt">
              {{ option.label }}
            </Button>
          </div>
        </div>

        <div class="selection">
          <p class="selection-title">Quantity</p>
          <Quantity />
        </div>

        <div class="lower-wrapper">
          <div class="wrapper-price">
            <p class="text-price">Price*</p>
            <p class="price">€80</p>
          </div>

          <Button class="wrapper-btn" secondary
            ><span>Upload Your Image <img :src="uploadIcon" alt="" /> </span>
          </Button>

          <p class="description">
            All selected options can be changed later in the editor.
          </p>

          <UploadGuideliens />
        </div>
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup>
import Button from "./Button.vue";
import type {
  ProductGalleryPlaceholder,
  ProductSelectionGroup,
} from "~/types/components";
import vinylIcon from "~/assets/images/material/vinyl.png";
import clearIcon from "~/assets/images/material/clear.png";
import holographicIcon from "~/assets/images/material/holographic.png";
import wallpaperIcon from "~/assets/images/material/wallpaper.png";
import roundedShapeIcon from "~/assets/images/shapes/rounded.svg?raw";
import squareShapeIcon from "~/assets/images/shapes/square.svg?raw";
import circleShapeIcon from "~/assets/images/shapes/circle.svg?raw";
import uploadIcon from "~/assets/images/icons/upload.svg";
import Label from "./Label.vue";
import UploadGuideliens from "./UploadGuideliens.vue";
import Quantity from "./Quantity.vue";

const galleryPlaceholders: ProductGalleryPlaceholder[] = [
  { size: "large" },
  { size: "square" },
  { size: "square" },
];

const selections: ProductSelectionGroup[] = [
  {
    title: "Select shape",
    options: [
      {
        label: "Rounded",
        iconSvg: roundedShapeIcon,
      },
      {
        label: "Square",
        iconSvg: squareShapeIcon,
      },
      {
        label: "Circle",
        iconSvg: circleShapeIcon,
      },
    ],
  },
  {
    title: "Select out",
    options: [{ label: "Die Cut" }, { label: "Kiss Cut" }],
  },
  {
    title: "Select material",
    options: [
      { label: "Vinyl", iconSrc: vinylIcon, iconAlt: "Vinyl" },
      {
        label: "Holographic",
        iconSrc: holographicIcon,
        iconAlt: "Holographic",
      },
      { label: "Wallpaper", iconSrc: wallpaperIcon, iconAlt: "Wallpaper" },
      { label: "Clear", iconSrc: clearIcon, iconAlt: "Clear" },
    ],
  },
  {
    title: "Select finish",
    options: [{ label: "Premium glose" }, { label: "Premium matte" }],
  },
  {
    title: "Select size",
    options: [
      { label: "2x2" },
      { label: "3x3" },
      { label: "4x4" },
      { label: "5x5" },
      { label: "Custom" },
    ],
  },
];
</script>

<style lang="scss" scoped>
.detail-wrapper {
  display: grid;
  gap: space(48);

  @include media-up(lg) {
    grid-template-columns: 1fr 1fr;
    align-items: start;
  }

  .wrapper-gallery {
    margin: 0;
    padding: 0 space(24) space(12);
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;

    .gallery {
      display: inline-flex;
      gap: space(12);
      min-width: max-content;

      .gallery-item {
        flex: 0 0 pxToRem(220);
        background: color(black-100);
        border-radius: space(16);
        scroll-snap-align: start;
      }

      .gallery-item--large {
        aspect-ratio: 16 / 11;
      }

      .gallery-item--square {
        aspect-ratio: 1 / 1;
      }
    }

    @include media-up(md) {
      margin: 0;
      padding: 0;
    }

    @include media-up(lg) {
      overflow: visible;
      scroll-snap-type: none;

      .gallery {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: space(16);
        min-width: auto;

        .gallery-item {
          flex: initial;
        }

        .gallery-item--large {
          grid-column: 1 / -1;
        }
      }
    }
  }

  section {
    .product {
      h5 {
        font-weight: $font-weight-bold;
      }

      .product-description {
        color: color(black-400);
      }
    }

    .selection-wrapper {
      display: grid;
      gap: space(32);

      .selection {
        .selection-title {
          font-weight: $font-weight-semibold;
          margin-bottom: space(12);
        }

        .selection-btn {
          display: flex;
          flex-wrap: wrap;
          gap: space(8);

          @include media-up(xxl) {
            flex-wrap: nowrap;
          }
        }
      }

      .lower-wrapper {
        display: grid;
        gap: space(16);

        .wrapper-price {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .text-price {
            font-weight: $font-weight-semibold;
          }

          .price {
            font-weight: $font-weight-bold;
            font-size: pxToRem(38);
          }
        }

        .wrapper-btn {
          width: 100%;

          span {
            display: inline-flex;
            gap: space(16);
          }
        }

        .description {
          text-align: center;
          font-weight: $font-weight-semibold;
          color: color(black-300);
        }
      }
    }
  }
}
</style>
