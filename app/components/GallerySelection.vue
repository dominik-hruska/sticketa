<template>
  <div class="wrapper container">
    <img class="a" src="../assets/images/gallery-selection/1.png" alt="" />
    <img class="b" src="../assets/images/gallery-selection/2.png" alt="" />

    <div class="wrapper-c">
      <img class="c" src="../assets/images/gallery-selection/4.png" alt="" />
      <img class="c" src="../assets/images/gallery-selection/5.png" alt="" />
    </div>

    <img class="b" src="../assets/images/gallery-selection/6.png" alt="" />
    <img class="a" src="../assets/images/gallery-selection/3.png" alt="" />
  </div>
</template>

<style lang="scss" scoped>
.wrapper {
  display: grid;
  gap: space(16);
  width: auto;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    border-radius: pxToRem(20);
  }

  .wrapper-c {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: space(16);
    width: 100%;
  }

  .a {
    max-height: 350px;
  }

  .b,
  .c {
    max-height: 200px;
  }

  @include media-up(lg) {
    grid-template-columns: 1.35fr 1fr 1.35fr;
    grid-template-rows: 200px 200px 200px;
    align-items: stretch;

    > img:nth-child(1) {
      grid-column: 1;
      grid-row: 1 / 4;
    }

    > img:nth-child(2) {
      grid-column: 2;
      grid-row: 1;
    }

    > .wrapper-c {
      grid-column: 2;
      grid-row: 2;
    }

    > img:nth-child(4) {
      grid-column: 2;
      grid-row: 3;
    }

    > img:nth-child(5) {
      grid-column: 3;
      grid-row: 1 / 4;
    }

    .a,
    .b {
      max-height: none;
    }
  }
}
</style>
