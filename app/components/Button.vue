<template>
  <button type="button" class="btn">
    <span>
      <slot />
    </span>
  </button>
</template>

<style lang="scss" scoped>
.btn {
  box-shadow: space(4) space(4) 0 0 color(black-800);
  border: pxToRem(2) solid color(black-800);
  border-radius: space(48);
  padding: space(16) space(32);
  font-size: pxToRem(20);
  font-weight: $font-weight-bold;
  background: color(white);
  width: fit-content;
  cursor: pointer;
  transition: all 0.2s ease-in-out;

  &:hover,
  &:focus-visible {
    box-shadow: none;
  }

  @include focus-ring($color: color(orange-200));
}
</style>
