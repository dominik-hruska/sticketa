<template>
  <label class="atom-checkbox">
    <input
      :id="props.id"
      :name="props.name"
      type="checkbox"
      :checked="props.modelValue"
      @change="onChange" />
    <span class="box" aria-hidden="true"></span>
    <span class="text">
      <slot>{{ props.label }}</slot>
    </span>
  </label>
</template>

<script lang="ts" setup>
import type { AtomCheckboxEmits, AtomCheckboxProps } from "~/types/components";

const props = withDefaults(defineProps<AtomCheckboxProps>(), {
  modelValue: false,
  label: "",
});

const emit = defineEmits<AtomCheckboxEmits>();

const onChange = (event: Event) => {
  const target = event.target as HTMLInputElement | null;
  emit("update:modelValue", target?.checked ?? false);
};
</script>

<style lang="scss" scoped>
.atom-checkbox {
  display: inline-flex;
  align-items: flex-start;
  gap: space(8);
  font-size: pxToRem(14);
  color: color(black-400);
  cursor: pointer;

  input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  .text {
    margin-top: pxToRem(2);
  }

  .box {
    width: pxToRem(20);
    height: pxToRem(20);
    border: pxToRem(1) solid color(black-200);
    flex-shrink: 0;
    border-radius: pxToRem(6);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: color(white);
  }

  input:checked + .box {
    background: color(orange-200);
    border-color: color(orange-200);
    box-shadow: inset 0 0 0 pxToRem(2) color(white);
  }
}
</style>
