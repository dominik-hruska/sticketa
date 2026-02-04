<template>
  <section class="legal pt-32">
    <div class="container">
      <header class="intro">
        <h1>{{ title }}</h1>
        <p class="lead">{{ lead }}</p>
      </header>

      <div class="content">
        <template
          v-for="(section, sectionIndex) in sections"
          :key="sectionIndex">
          <h2>{{ section.title }}</h2>
          <div
            v-for="(block, blockIndex) in section.blocks"
            :key="blockIndex"
            class="block">
            <h3>{{ block.title }}</h3>
            <p
              v-for="(paragraph, paragraphIndex) in block.paragraphs"
              :key="paragraphIndex">
              {{ paragraph }}
            </p>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import type { LegalPageProps } from "~/types/page";

defineProps<LegalPageProps>();
</script>

<style lang="scss" scoped>
.legal {
  padding-block: space(96);

  @include media-up(lg) {
    padding-block: space(120);
  }

  .intro {
    text-align: center;
    max-width: pxToRem(720);
    margin: 0 auto space(64);

    h1 {
      font-weight: $font-weight-bold;
      margin-bottom: space(16);
    }

    .lead {
      margin: 0;
      color: color(black-300);
      font-size: pxToRem(16);
      line-height: 1.6;
    }
  }

  .content {
    max-width: pxToRem(760);
    margin: 0 auto;
    display: grid;
    gap: space(32);

    h2 {
      margin: 0;
      font-weight: $font-weight-semibold;
    }
  }

  .block {
    display: grid;
    gap: space(16);

    h3 {
      margin: 0;
      font-weight: $font-weight-semibold;
    }

    p {
      margin: 0;
      color: color(black-300);
      line-height: 1.7;
    }
  }
}
</style>
