<template>
  <div class="wrapper container">
    <h3>
      Creative solutions, <br />
      <span>made for your brand.</span>
    </h3>

    <Button>Go Editor</Button>
  </div>
</template>

<script lang="ts" setup>
import Button from "./Button.vue";
</script>

<style lang="scss" scoped>
.wrapper {
  display: grid;
  place-items: center;
  text-align: center;

  h3 {
    text-align: center;
    font-weight: $font-weight-medium;

    span {
      color: color(black-300);
    }
  }
}
</style>
