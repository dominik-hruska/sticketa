<template>
  <div class="container">
    <h1>
      Custom stickers & labels<br />
      made for your brand.
    </h1>

    <div class="labels">
      <span>Made in EU</span>
      <span>Free shiping</span>
      <span>100% Custom design</span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
h1 {
  font-weight: $font-weight-bold;
  text-align: center;
}

.labels {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: space(32);
  font-weight: $font-weight-semibold;

  @include media-up(lg) {
    font-size: pxToRem(18);
  }
}
</style>
