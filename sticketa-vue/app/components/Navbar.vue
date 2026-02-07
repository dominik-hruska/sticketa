<template>
  <div class="navbar">
    <div class="container">
      <nav
        ref="navbarEl"
        :style="navbarStyle"
        @keydown.esc.prevent="closeMenu(true)">
        <div class="nav-bar">
          <div class="nav-wrapper">
            <NuxtLink to="/" class="logo logo--mobile">
              <img
                src="./../assets/images/logo-mobile.svg"
                alt="Sticketa home" />
            </NuxtLink>
            <NuxtLink to="/" class="logo logo--desktop">
              <img src="./../assets/images/logo.svg" alt="Sticketa home" />
            </NuxtLink>

            <ul v-if="!props.simple" class="nav-links">
              <li><NuxtLink to="/stickers">Stickers</NuxtLink></li>
              <li><NuxtLink to="/labels">Labels</NuxtLink></li>
            </ul>
          </div>

          <div class="nav-actions">
            <button
              class="icon-btn"
              type="button"
              aria-label="Account"
              aria-haspopup="dialog"
              :aria-expanded="isLoginOpen ? 'true' : 'false'"
              @click="openLogin">
              <img src="./../assets/images/icons/user.svg" alt="User account" />
            </button>
            <NuxtLink
              v-if="!props.simple"
              class="icon-btn icon-btn--cart"
              to="/cart"
              :aria-label="cartCount > 0 ? `Cart, ${cartCount} items` : 'Cart'">
              <img
                src="./../assets/images/icons/cart.svg"
                alt="Shopping cart" />
              <span v-if="cartCount > 0" class="cart-badge">
                {{ cartCount }}
              </span>
            </NuxtLink>

            <button
              v-if="!props.simple"
              ref="menuToggleEl"
              class="menu-toggle"
              type="button"
              aria-label="Menu"
              aria-controls="navbar-mobile-menu"
              :aria-expanded="isMenuOpen ? 'true' : 'false'"
              @click="toggleMenu">
              <span class="hamburger" aria-hidden="true">
                <span class="line" />
                <span class="line" />
                <span class="line" />
              </span>
            </button>
          </div>
        </div>

        <div
          v-if="!props.simple && isMenuOpen"
          class="mobile-backdrop"
          aria-hidden="true"
          @click="closeMenu(true)" />

        <aside
          v-if="!props.simple"
          id="navbar-mobile-menu"
          class="mobile-drawer"
          :class="{ open: isMenuOpen }"
          :aria-hidden="isMenuOpen ? 'false' : 'true'">
          <div class="mobile-drawer-inner">
            <ul class="mobile-links">
              <li>
                <NuxtLink to="/stickers" @click="closeMenu(false)"
                  >Stickers</NuxtLink
                >
              </li>
              <li>
                <NuxtLink to="/labels" @click="closeMenu(false)"
                  >Labels</NuxtLink
                >
              </li>
            </ul>
          </div>
        </aside>
      </nav>
    </div>

    <AuthModal :open="isLoginOpen" @close="closeLogin" />
  </div>
</template>
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import AuthModal from "~/components/AuthModal.vue";
import { useCart } from "~/composables/useCart";

const props = withDefaults(defineProps<{ simple?: boolean }>(), {
  simple: false,
});

const isClient = import.meta.client;
const BREAKPOINT_MD = "48rem";

const isMenuOpen = ref(false);
const isLoginOpen = useState<boolean>("auth-modal-open", () => false);
const navbarEl = ref<HTMLElement | null>(null);
const menuToggleEl = ref<HTMLButtonElement | null>(null);
const navbarHeight = ref(0);
const { count: cartCount } = useCart();
const navbarStyle = computed(() => ({
  "--navbar-height": `${navbarHeight.value}px`,
}));

let mediaQuery: MediaQueryList | null = null;
let resizeObserver: ResizeObserver | null = null;

const updateNavbarHeight = () => {
  navbarHeight.value = navbarEl.value?.offsetHeight ?? 0;
};

const lockScroll = (lock: boolean) => {
  if (!isClient) return;

  const docEl = document.documentElement;

  if (lock) {
    const scrollbarWidth = window.innerWidth - docEl.clientWidth;
    docEl.style.overflow = "hidden";
    docEl.style.paddingRight = scrollbarWidth > 0 ? `${scrollbarWidth}px` : "";
    return;
  }

  docEl.style.overflow = "";
  docEl.style.paddingRight = "";
};

const setMenuOpen = (open: boolean, returnFocus = false) => {
  isMenuOpen.value = open;
  if (!open && returnFocus) menuToggleEl.value?.focus();
};

const toggleMenu = () => {
  if (props.simple) return;
  const nextState = !isMenuOpen.value;
  setMenuOpen(nextState, !nextState);
};

const closeMenu = (returnFocus = false) => setMenuOpen(false, returnFocus);

const openLogin = () => {
  isLoginOpen.value = true;
  closeMenu();
};

const closeLogin = () => {
  isLoginOpen.value = false;
};

const handleMediaChange = (event: MediaQueryList | MediaQueryListEvent) => {
  const { matches } = event;
  if (matches) closeMenu();
};

watch(isMenuOpen, lockScroll);

const attachResizeObserver = () => {
  if (!navbarEl.value) return;
  resizeObserver = new ResizeObserver(updateNavbarHeight);
  resizeObserver.observe(navbarEl.value);
};

const detachResizeObserver = () => {
  resizeObserver?.disconnect();
  resizeObserver = null;
};

const addMediaQueryListener = () =>
  mediaQuery?.addEventListener("change", handleMediaChange);

const removeMediaQueryListener = () =>
  mediaQuery?.removeEventListener("change", handleMediaChange);

onMounted(() => {
  if (!isClient) return;

  updateNavbarHeight();
  attachResizeObserver();
  mediaQuery = window.matchMedia(`(min-width: ${BREAKPOINT_MD})`);
  handleMediaChange(mediaQuery);
  addMediaQueryListener();
});

watch(
  () => props.simple,
  (value) => {
    if (value) closeMenu();
  },
);

onBeforeUnmount(() => {
  if (!isClient) return;
  lockScroll(false);
  detachResizeObserver();
  removeMediaQueryListener();
});
</script>

<style lang="scss" scoped>
.navbar {
  border-bottom: pxToRem(1) solid color(black-50);

  nav {
    padding: space(16) 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: space(16);
    position: relative;
    z-index: 60;

    @include media-up(md) {
      flex-wrap: nowrap;
      gap: 0;
    }

    .nav-bar {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;

      @include media-up(md) {
        width: auto;
        flex: 1 1 auto;
      }
    }

    .nav-wrapper {
      display: flex;
      gap: space(16);
      align-items: center;

      @include media-up(md) {
        gap: space(48);
      }

      .logo {
        display: inline-flex;
        align-items: center;

        @include focus-ring($color: color(orange-200));
      }

      .logo--desktop {
        display: none;

        @include media-up(md) {
          display: inline-flex;
        }
      }

      .logo--mobile {
        display: inline-flex;

        @include media-up(md) {
          display: none;
        }
      }

      .nav-links {
        display: none;
        align-items: center;
        list-style: none;
        padding: 0;
        gap: pxToRem(40);
        font-weight: $font-weight-bold;

        @include media-up(md) {
          display: flex;
        }

        a {
          @include focus-ring($color: color(orange-200));
        }
      }
    }

    .nav-actions {
      display: flex;
      gap: space(24);
      align-items: center;

      .icon-btn {
        background: transparent;
        border: none;
        padding: 0;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;

        @include focus-ring($color: color(orange-200));
      }

      .icon-btn--cart {
        position: relative;
      }

      .cart-badge {
        position: absolute;
        top: pxToRem(-6);
        right: pxToRem(-6);
        min-width: pxToRem(16);
        height: pxToRem(16);
        padding: 0 pxToRem(4);
        border-radius: pxToRem(999);
        background: color(orange-200);
        color: color(white);
        font-size: pxToRem(10);
        font-weight: $font-weight-semibold;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        box-shadow: 0 0 0 pxToRem(2) color(white);
        pointer-events: none;
      }

      .menu-toggle {
        background: transparent;
        border: none;
        padding: 0;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;

        @include focus-ring($color: color(orange-200));

        @include media-up(md) {
          display: none;
        }
      }

      .hamburger {
        width: pxToRem(24);
        height: pxToRem(18);
        display: inline-flex;
        flex-direction: column;
        justify-content: space-between;
        color: color(black-800);

        .line {
          width: 100%;
          height: pxToRem(2);
          background: currentColor;
          border-radius: pxToRem(2);
          transition:
            transform 0.2s ease,
            opacity 0.2s ease;
          transform-origin: center;
        }
      }

      .menu-toggle[aria-expanded="true"] {
        .hamburger {
          .line:nth-child(1) {
            transform: translateY(#{pxToRem(8)}) rotate(45deg);
          }

          .line:nth-child(2) {
            opacity: 0;
          }

          .line:nth-child(3) {
            transform: translateY(-#{pxToRem(8)}) rotate(-45deg);
          }
        }
      }
    }
  }

  .mobile-backdrop {
    position: fixed;
    top: var(--navbar-height, 0);
    right: 0;
    left: 0;
    bottom: 0;
    background: rgba(color(black-800), 0.32);
    z-index: 40;

    @include media-up(md) {
      display: none;
    }
  }

  .mobile-drawer {
    position: fixed;
    top: var(--navbar-height, 0);
    right: 0;
    height: calc(100dvh - var(--navbar-height, 0));
    width: min(82vw, #{pxToRem(360)});
    padding: space(24);
    background: color(white);
    border-left: pxToRem(1) solid color(black-50);
    will-change: transform;
    transform: translateX(100%);
    transition: transform 0.25s ease;
    z-index: 50;
    pointer-events: none;
    visibility: hidden;

    @include media-up(md) {
      display: none;
    }

    &.open {
      transform: translateX(0);
      pointer-events: auto;
      visibility: visible;
    }

    .mobile-drawer-inner {
      height: 100%;
      overflow: auto;
      -webkit-overflow-scrolling: touch;
      overscroll-behavior: contain;
    }
  }

  .mobile-links {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: space(12);

    a {
      display: inline-flex;
      align-items: center;
      padding: space(12) 0;
      font-weight: $font-weight-semibold;
      @include focus-ring($color: color(orange-200));
    }
  }
}
</style>
