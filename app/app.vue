<template>
  <div class="app-shell">
    <Navbar />

    <main class="app-content">
      <NuxtPage />
    </main>

    <Footer />
  </div>
</template>

<script lang="ts" setup>
import Footer from "~/components/Footer.vue";
import Navbar from "~/components/Navbar.vue";
</script>

<style lang="scss" scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  .app-content {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
}
</style>
