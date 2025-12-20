<template>
  <div class="detail-wrapper container">
    <div>
      <img src="../assets/images/avatar.png" alt="" />
    </div>

    <section>
      <div class="mb-24">
        <h5>Stickers rounded</h5>

        <p>
          Tough vinyl stickers with smooth rounded corners that stay bright and
          stick to any surface
        </p>
      </div>

      <div class="selection-wrapper">
        <div class="selection">
          <p class="selection-title">Select shape</p>
          <div class="selection-btn">
            <Button detail> Rounded </Button>
            <Button detail>Square</Button>
            <Button detail>Circle</Button>
          </div>
        </div>

        <div class="selection">
          <p class="selection-title">Select out</p>
          <div class="selection-btn">
            <Button detail>Die Cut</Button>
            <Button detail>Kiss Cut</Button>
          </div>
        </div>

        <div class="selection">
          <p class="selection-title">Select material</p>
          <div class="selection-btn">
            <Button detail :detail-icon-src="vinylIcon">Vinyl</Button>
            <Button detail :detail-icon-src="holographicIcon"
              >Holographic</Button
            >
            <Button detail :detail-icon-src="wallpaperIcon">Wallpaper</Button>
            <Button detail :detail-icon-src="clearIcon">Clear</Button>
          </div>
        </div>

        <div class="selection">
          <p class="selection-title">Select finish</p>
          <div class="selection-btn">
            <Button detail>Premium glose</Button>
            <Button detail>Premium matte</Button>
          </div>
        </div>

        <div class="selection">
          <p class="selection-title">Select size</p>
          <div class="selection-btn">
            <Button detail>2x2</Button>
            <Button detail>3x3</Button>
            <Button detail>4x4</Button>
            <Button detail>5x5</Button>
            <Button detail>Custom</Button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup>
import Button from "./Button.vue";
import vinylIcon from "~/assets/images/material/vinyl.png";
import clearIcon from "~/assets/images/material/clear.png";
import holographicIcon from "~/assets/images/material/holographic.png";
import wallpaperIcon from "~/assets/images/material/wallpaper.png";
</script>

<style lang="scss" scoped>
.detail-wrapper {
  display: grid;
  gap: space(48);

  @include media-up(lg) {
    grid-template-columns: 1fr 1fr;
  }

  section {
    h5 {
      font-weight: $font-weight-bold;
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
        }
      }
    }
  }
}
</style>
