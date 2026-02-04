<template>
  <section class="legal-page pt-32 pb-120">
    <div class="container">
      <header class="intro mb-48">
        <h1 class="mb-16">{{ title }}</h1>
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
            <h4>{{ block.title }}</h4>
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
.legal-page {
  .intro {
    display: flex;
    align-items: center;
    flex-direction: column;
    text-align: center;

    h1 {
      font-weight: $font-weight-bold;
    }

    .lead {
      font-size: pxToRem(20);
      color: color(black-300);
      max-width: pxToRem(800);
    }
  }

  .content {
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

    h4 {
      margin: 0;
      font-weight: $font-weight-semibold;
    }

    p {
      color: color(black-300);
      line-height: 1.7;
    }
  }
}
</style>
