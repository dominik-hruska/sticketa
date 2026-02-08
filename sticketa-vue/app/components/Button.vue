<template>
  <NuxtLink
    v-if="isLink"
    :to="props.to"
    :class="buttonClasses"
    :aria-disabled="props.disabled ? 'true' : undefined">
    <span
      v-if="useDetailSvg"
      class="btn-icon btn-icon--svg"
      v-html="props.detailIconSvg"
      aria-hidden="true" />
    <img
      v-else-if="showDetailIcon"
      :src="props.detailIconSrc"
      :alt="props.detailIconAlt"
      class="btn-icon"
      loading="lazy" />

    <span>
      <slot />
    </span>
  </NuxtLink>
  <button
    v-else
    :type="props.type"
    :class="buttonClasses"
    :disabled="props.disabled">
    <span
      v-if="useDetailSvg"
      class="btn-icon btn-icon--svg"
      v-html="props.detailIconSvg"
      aria-hidden="true" />
    <img
      v-else-if="showDetailIcon"
      :src="props.detailIconSrc"
      :alt="props.detailIconAlt"
      class="btn-icon"
      loading="lazy" />

    <span>
      <slot />
    </span>
  </button>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import type { ButtonProps } from "~/types/components";

const props = withDefaults(defineProps<ButtonProps>(), {
  type: "button",
  secondary: false,
  remove: false,
  small: false,
  invalid: false,
  disabled: false,
  detail: false,
  detailIconAlt: "",
});

const isLink = computed(() => props.to !== undefined);
const showDetailIcon = computed(
  () =>
    props.detail &&
    (Boolean(props.detailIconSrc) || Boolean(props.detailIconSvg))
);
const useDetailSvg = computed(
  () => props.detail && Boolean(props.detailIconSvg)
);
const buttonClasses = computed(() => {
  if (props.detail) {
    return ["btn", "btn--detail"];
  }

  return [
    "btn",
    {
      "btn--secondary": props.secondary,
      "btn--remove": props.remove,
      "btn--small": props.small,
      "btn--invalid": props.invalid,
      "btn--disabled-link": isLink.value && props.disabled,
    },
  ];
});
</script>

<style lang="scss" scoped>
.btn {
  box-shadow: space(4) space(4) 0 0 color(black-800);
  border: pxToRem(2) solid color(black-800);
  border-radius: space(48);
  padding: space(16) space(32);
  font-family: $font-body;
  font-size: pxToRem(20);
  font-weight: $font-weight-bold;
  background: transparent;
  color: color(black-800);
  width: fit-content;
  cursor: pointer;
  transition: all 0.2s ease-in-out;

  &:hover,
  &:focus-visible {
    box-shadow: none;
  }

  @include focus-ring($color: color(orange-200));

  &:disabled {
    box-shadow: none;
    opacity: 0.5;
    cursor: not-allowed;
  }

  &--secondary {
    background: color(orange-200);
    color: color(white);
  }

  &--remove {
    background: #fef2f2;
    border-color: #dc2626;
    color: #dc2626;
    box-shadow: none;

    &:hover,
    &:focus-visible {
      background: #dc2626;
      color: color(white);
    }

    &:disabled {
      background: #fef2f2;
      color: #dc2626;
    }

    &:disabled:hover,
    &:disabled:focus-visible {
      background: #fef2f2;
      color: #dc2626;
    }
  }

  &--invalid {
    background: color(orange-50);
    border-color: color(orange-100);
    color: color(orange-500);
    box-shadow: none;
    cursor: not-allowed;
  }

  &--invalid:hover,
  &--invalid:focus-visible {
    box-shadow: none;
  }

  &--small {
    padding: space(8) space(16);
    font-size: pxToRem(14);
  }

  &--detail {
    border-color: color(black-50);
    box-shadow: none;
    font-size: space(16);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: space(8);
    height: space(48);

    @include media-up(xxl) {
      width: 100%;
    }

    &:hover,
    &:focus-visible {
      border-color: color(black-800);

      .btn-icon--svg {
        color: color(black-800);
      }
    }

    .btn-icon {
      width: pxToRem(24);
      height: pxToRem(24);
    }

    .btn-icon--svg {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: color(black-50);
      transition: color 0.2s ease-in-out;

      svg {
        width: 100%;
        height: 100%;
        display: block;
      }
    }
  }

  &--disabled-link {
    box-shadow: none;
    opacity: 0.5;
    pointer-events: none;
  }
}
</style>
