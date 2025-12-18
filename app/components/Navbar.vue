<template>
  <div class="navbar">
    <div class="container">
      <nav>
        <div class="nav-wrapper">
          <NuxtLink to="/" class="logo">
            <img src="./../assets/images/logo.png" alt="Sticketa home" />
          </NuxtLink>
          <ul>
            <NuxtLink to="/stickers">Stickers</NuxtLink>
            <NuxtLink to="/labels">Labels</NuxtLink>
          </ul>
        </div>

        <div class="nav-actions">
          <button type="button" aria-label="Account">
            <img src="./../assets/images/icons/user.svg" alt="User account" />
          </button>
          <button type="button" aria-label="Cart">
            <img src="./../assets/images/icons/cart.svg" alt="Shopping cart" />
          </button>
        </div>
      </nav>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.navbar {
  border-bottom: pxToRem(1) solid color(black-50);
  margin-bottom: space(32);

  nav {
    padding: space(16) 0;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .nav-wrapper {
      display: flex;
      gap: space(48);

      .logo {
        display: inline-flex;
        align-items: center;

        @include focus-ring($color: color(orange-200));
      }

      ul {
        display: flex;
        align-items: center;
        list-style: none;
        padding: 0;
        gap: pxToRem(40);

        a {
          @include focus-ring($color: color(orange-200));
        }
      }
    }

    .nav-actions {
      display: flex;
      gap: space(24);

      button {
        background: transparent;
        border: none;
        padding: 0;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;

        @include focus-ring($color: color(orange-200));
      }
    }
  }
}
</style>
