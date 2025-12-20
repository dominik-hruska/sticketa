<template>
  <div class="stack">
    <ProductDetail />

    <ProductsAlsoLike />

    <FAQs />
  </div>
</template>

<script lang="ts" setup>
import FAQs from "~/components/FAQs.vue";
import ProductsAlsoLike from "~/components/ProductsAlsoLike.vue";
import ProductDetail from "~/components/ProductDetail.vue";
</script>
