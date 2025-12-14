<template>
  <div class="container">
    <div class="faqs-wrapper">
      <h3>Frequently asked questions about Custom Stickers</h3>

      <div class="faqs">
        <div class="faq">
          <div class="question">
            <p>What materials are your stickers made of?</p>
            <div class="toggle" />
          </div>

          <div class="answer">Answer</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.faqs-wrapper {
  @include media-up(lg) {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }

  h3 {
    font-weight: $font-weight-semibold;
    flex: 1;
    max-width: pxToRem(300);
  }

  .faqs {
    border-bottom: pxToRem(1) solid color(black-50);

    @include media-up(lg) {
      max-width: 55%;
      width: 100%;
      flex-shrink: 0;
    }

    .faq {
      padding: space(24) 0;

      .question {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: space(16);
        margin-bottom: space(24);

        p {
          font-weight: $font-weight-semibold;
        }

        .toggle {
          width: space(24);
          height: space(24);
          background: color(black-50);
          border-radius: 50%;
        }
      }
    }
  }
}
</style>
