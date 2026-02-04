<template>
  <div class="stack pt-32">
    <ProductDetail />

    <DetailDescription />

    <FeatureHighlights />

    <ProductsAlsoLike />

    <FAQs />
  </div>
</template>

<script lang="ts" setup>
import FAQs from "~/components/FAQs.vue";
import ProductsAlsoLike from "~/components/ProductsAlsoLike.vue";
import ProductDetail from "~/components/ProductDetail.vue";
import FeatureHighlights from "~/components/FeatureHighlights.vue";
import DetailDescription from "~/components/DetailDescription.vue";
</script>
