<template>
  <Modal :open="open" :labelled-by="titleId" @close="emit('close')">
    <div ref="contentRef" class="auth-modal">
      <h5 v-if="showTitle" :id="titleId" class="title">
        {{ titleText }}
      </h5>

      <div v-if="isForgotSent" class="sent">
        <img class="sent-icon" :src="emailIcon" alt="" aria-hidden="true" />
        <div class="sent-copy">
          <h5 :id="titleId" class="sent-title">
            We've sent you an email with a link to reset your password.
          </h5>
          <p class="sent-text">
            Check your spam and promotions folder if it doesn't appear in your
            main inbox.
          </p>
        </div>
      </div>

      <form v-else class="form" @submit.prevent="handleSubmit">
        <template v-if="isForgot">
          <p class="intro">
            Not to worry. Enter the email address you used when you joined and
            we'll send you instructions to reset your password.
          </p>

          <AtomTextInput
            v-model="email"
            label="Email Address"
            type="email"
            placeholder="your@mail.com"
            autocomplete="email" />

          <Button class="submit" secondary type="submit">
            Send Reset Instruction
          </Button>
        </template>

        <template v-else>
          <AtomTextInput
            v-model="email"
            label="E-mail"
            type="email"
            placeholder="your@mail.com"
            autocomplete="email" />

          <AtomTextInput
            v-model="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            autocomplete="current-password" />

          <div v-if="isSignup" class="checkbox-group">
            <AtomCheckbox v-model="agreeTerms">
              I agree to the
              <NuxtLink
                class="accent"
                to="/terms-and-conditions"
                @click="closeModal">
                Terms &amp; Conditions
              </NuxtLink>
              and
              <NuxtLink
                class="accent"
                to="/privacy-policy"
                @click="closeModal">
                Privacy Policy
              </NuxtLink>
            </AtomCheckbox>
            <AtomCheckbox
              v-model="subscribe"
              label="Subscribe to newsletter for tips and exclusive offers" />
          </div>

          <div v-else class="row">
            <AtomCheckbox v-model="remember" label="Remember for 30 days" />

            <button
              class="link link-reset"
              type="button"
              @click="setMode('forgot')">
              Forgot password?
            </button>
          </div>

          <Button class="submit" secondary type="submit">
            {{ isSignup ? "Create account" : "Log In" }}
          </Button>
        </template>
      </form>

      <div class="back-link-wrapper">
        <button
          v-if="showBackLink"
          class="back-link"
          type="button"
          @click="setMode('login')">
          Back to Sign In
        </button>
      </div>

      <template v-if="showAuthOptions">
        <div class="divider">
          <span>or</span>
        </div>

        <div class="socials">
          <button class="social" type="button">
            <img :src="googleIcon" alt="" aria-hidden="true" />
            Continue with Google
          </button>
          <button class="social" type="button">
            <img :src="facebookIcon" alt="" aria-hidden="true" />
            Continue with Facebook
          </button>
        </div>

        <p class="footer">
          <span v-if="isSignup">
            Already have an account?
            <button class="link-button" type="button" @click="setMode('login')">
              Log In
            </button>
          </span>
          <span v-else>
            Don't have an account?
            <button
              class="link-button"
              type="button"
              @click="setMode('signup')">
              Sign Up
            </button>
          </span>
        </p>
      </template>
    </div>
  </Modal>
</template>

<script lang="ts" setup>
import { computed, nextTick, ref, watch } from "vue";
import Modal from "~/components/Modal.vue";
import AtomTextInput from "~/components/AtomTextInput.vue";
import AtomCheckbox from "~/components/AtomCheckbox.vue";
import Button from "~/components/Button.vue";
import googleIcon from "~/assets/images/icons/google.svg";
import facebookIcon from "~/assets/images/icons/facebook.svg";
import emailIcon from "~/assets/images/icons/email.svg";
import type { AuthModalEmits, AuthModalProps } from "~/types/components";

const props = defineProps<AuthModalProps>();

const emit = defineEmits<AuthModalEmits>();

const titleId = "auth-modal-title";
type AuthMode = "login" | "signup" | "forgot" | "forgot-sent";

const mode = ref<AuthMode>("login");
const isSignup = computed(() => mode.value === "signup");
const isForgot = computed(() => mode.value === "forgot");
const isForgotSent = computed(() => mode.value === "forgot-sent");
const showTitle = computed(() => !isForgotSent.value);
const titleText = computed(() => {
  if (isForgot.value) return "Forgot Your Password?";
  if (isSignup.value) return "Create your account";
  return "Log In";
});
const showAuthOptions = computed(
  () => !isForgot.value && !isForgotSent.value,
);
const showBackLink = computed(() => isForgot.value);
const email = ref("");
const password = ref("");
const remember = ref(false);
const agreeTerms = ref(false);
const subscribe = ref(false);
const contentRef = ref<HTMLDivElement | null>(null);

const scrollToTopIfMobile = async () => {
  if (!import.meta.client) return;
  if (window.matchMedia("(min-width: 48rem)").matches) return;
  await nextTick();
  const panel = contentRef.value?.closest(".panel") as HTMLElement | null;
  panel?.scrollTo({ top: 0, behavior: "smooth" });
};

const handleSubmit = async () => {
  if (mode.value === "forgot") {
    await setMode("forgot-sent");
  }
};

const closeModal = () => emit("close");

const setMode = async (nextMode: AuthMode) => {
  mode.value = nextMode;
  await scrollToTopIfMobile();
};

watch(
  () => props.open,
  (value) => {
    if (value) {
      mode.value = "login";
    }
  },
);
</script>

<style lang="scss" scoped>
.auth-modal {
  font-family: $font-body;

  button {
    font-family: inherit;
  }

  .title {
    font-weight: $font-weight-bold;
    margin-bottom: space(32);
  }

  .sent {
    display: grid;
    gap: space(24);
    margin-bottom: space(24);

    .sent-icon {
      width: pxToRem(80);
      height: auto;
      margin: 0 auto;
      display: block;
    }

    .sent-copy {
      display: grid;
      gap: space(16);
    }

    .sent-title {
      font-weight: $font-weight-bold;
      margin: 0;
    }

    .sent-text {
      color: color(black-400);
      font-size: pxToRem(16);
      line-height: 1.6;
      margin: 0;
    }
  }

  .form {
    display: grid;
    gap: pxToRem(20);
    margin-bottom: space(24);
  }

  .intro {
    color: color(black-400);
    font-size: pxToRem(16);
    line-height: 1.6;
    margin: 0 0 space(16);
  }

  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: space(16);
    flex-wrap: wrap;
  }

  .checkbox-group {
    display: grid;
    gap: space(16);
  }

  .link {
    color: color(black-400);
    font-weight: $font-weight-semibold;
    text-decoration: none;
    font-size: pxToRem(14);

    &:hover {
      color: color(black-800);
    }
  }

  .link-reset {
    border: none;
    background: none;
    padding: 0;
    cursor: pointer;
  }

  .accent {
    color: color(orange-200);
    font-weight: $font-weight-semibold;
  }

  .submit {
    width: 100%;
    justify-content: center;
    display: flex;
  }

  .back-link-wrapper {
    display: flex;
    justify-content: center;

    .back-link {
      display: inline-flex;
      align-items: center;
      border: none;
      background: none;
      padding: 0;
      color: color(orange-500);
      font-weight: $font-weight-semibold;
      font-size: pxToRem(14);
      cursor: pointer;
      margin-bottom: space(16);

      @include focus-ring($color: color(orange-200));

      &:hover {
        color: color(orange-800);
      }
    }
  }

  .divider {
    display: flex;
    align-items: center;
    gap: space(12);
    margin-bottom: space(24);
    color: color(black-200);
    font-weight: $font-weight-semibold;

    &::before,
    &::after {
      content: "";
      flex: 1;
      height: pxToRem(1);
      background: color(black-50);
    }
  }

  .socials {
    display: grid;
    gap: space(8);
    margin-bottom: space(24);
  }

  .social {
    border: none;
    background: color(black-0);
    border-radius: space(48);
    padding: pxToRem(12) space(24);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: space(12);
    font-size: pxToRem(14);
    font-weight: $font-weight-semibold;
    color: color(black-800);
    cursor: pointer;

    @include focus-ring($color: color(orange-200));

    img {
      width: pxToRem(24);
      height: pxToRem(24);
    }
  }

  .footer {
    text-align: center;
    color: color(black-300);
    font-size: pxToRem(14);
  }

  .link-button {
    border: none;
    background: none;
    padding: 0;
    color: color(orange-200);
    font-weight: $font-weight-semibold;
    cursor: pointer;
  }
}
</style>
