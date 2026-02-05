<template>
  <div class="footer-simple">
    <div class="low-level container">
      <p>© {{ currentYear }} Sticketa — All rights reserved</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
const currentYear = new Date().getFullYear();
</script>

<style lang="scss" scoped>
.footer-simple {
  padding-top: space(48);
  background: color(black-0);
  padding-bottom: space(48);

  .low-level {
    color: color(black-500);
  }
}
</style>
