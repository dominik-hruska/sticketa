<template>
  <span class="atom-radio" :class="{ 'is-disabled': props.disabled }">
    <input
      :id="props.id"
      :name="props.name"
      type="radio"
      :value="props.value"
      :checked="isChecked"
      :disabled="props.disabled"
      @change="handleChange" />
    <span class="atom-radio__control" aria-hidden="true"></span>
  </span>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import type {
  AtomRadioButtonEmits,
  AtomRadioButtonProps,
} from "~/types/components";

const props = withDefaults(defineProps<AtomRadioButtonProps>(), {
  disabled: false,
});

const emit = defineEmits<AtomRadioButtonEmits>();

const isChecked = computed(() => props.modelValue === props.value);

const handleChange = () => {
  if (props.disabled) return;
  emit("update:modelValue", props.value);
};
</script>

<style lang="scss" scoped>
.atom-radio {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  input {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
    pointer-events: none;
  }

  .atom-radio__control {
    width: pxToRem(20);
    height: pxToRem(20);
    border-radius: 50%;
    border: pxToRem(2) solid color(black-200);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: border-color 0.2s ease-in-out;

    &::after {
      content: "";
      width: pxToRem(8);
      height: pxToRem(8);
      border-radius: 50%;
      background: transparent;
      transition: background 0.2s ease-in-out;
    }
  }

  input:checked + .atom-radio__control {
    border-color: color(orange-200);
  }

  input:checked + .atom-radio__control::after {
    background: color(orange-200);
  }

  input:focus-visible + .atom-radio__control {
    outline: pxToRem(2) solid color(orange-200);
    outline-offset: pxToRem(2);
  }

  &.is-disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
}
</style>
