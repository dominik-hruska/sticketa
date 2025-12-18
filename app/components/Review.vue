<template>
  <div class="wrapper container">
    <h3 class="mb-32">
      I used Sticketa to design stickers for our motorcycle club — now every
      trip has its own badge. The quality is unreal.
    </h3>

    <img class="mb-16" src="../assets/images/avatar.png" alt="" />

    <p class="title mb-8">Name</p>

    <p class="position">Work position</p>
  </div>
</template>

<style lang="scss" scoped>
.wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;

  h3 {
    font-weight: $font-weight-medium;
    text-align: center;

    @include media-up(lg) {
      padding: 0 space(32);
    }
  }

  .title {
    font-size: pxToRem(18);
    font-weight: $font-weight-medium;
  }

  .position {
    color: color(black-300);
  }
}
</style>
