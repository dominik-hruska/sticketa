<template>
  <label class="atom-input">
    <span class="label">{{ props.label }}</span>
    <input
      :id="props.id"
      :name="props.name"
      :type="props.type"
      :placeholder="props.placeholder"
      :autocomplete="props.autocomplete"
      :value="props.modelValue"
      @input="onInput" />
  </label>
</template>

<script lang="ts" setup>
import type {
  AtomTextInputEmits,
  AtomTextInputProps,
} from "~/types/components";

const props = withDefaults(defineProps<AtomTextInputProps>(), {
  type: "text",
  placeholder: "",
  modelValue: "",
});

const emit = defineEmits<AtomTextInputEmits>();

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement | null;
  emit("update:modelValue", target?.value ?? "");
};
</script>

<style lang="scss" scoped>
.atom-input {
  display: grid;
  gap: space(8);

  .label {
    font-weight: $font-weight-semibold;
  }

  input {
    border: pxToRem(1) solid color(black-50);
    border-radius: space(8);
    padding: space(12);
    font-size: pxToRem(14);
    font-family: $font-body;
    color: color(black-800);

    &:focus-visible {
      outline: pxToRem(2) solid color(orange-200);
      outline-offset: pxToRem(2);
    }
  }
}
</style>
