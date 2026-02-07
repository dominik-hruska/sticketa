<template>
  <div class="app-shell">
    <Navbar simple />

    <main class="app-content">
      <slot />
    </main>

    <FooterSimple />
  </div>
</template>

<script lang="ts" setup>
import FooterSimple from "~/components/FooterSimple.vue";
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
