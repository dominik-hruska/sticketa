<template>
  <div class="profile-edit-actions">
    <button type="button" class="cancel-btn" @click="emit('cancel')">
      <span class="cancel-icon" aria-hidden="true" v-html="closeIcon"></span>
      {{ props.cancelLabel }}
    </button>

    <Button
      secondary
      small
      class="save-btn"
      type="button"
      :disabled="props.saveDisabled"
      @click="emit('save')">
      {{ props.saveLabel }}
    </Button>
  </div>
</template>

<script lang="ts" setup>
import Button from "~/components/Button.vue";
import closeIcon from "~/assets/images/icons/close.svg?raw";
import type {
  ProfileEditActionsEmits,
  ProfileEditActionsProps,
} from "~/types/components";

const props = withDefaults(defineProps<ProfileEditActionsProps>(), {
  saveDisabled: false,
  saveLabel: "Save",
  cancelLabel: "Cancel",
});

const emit = defineEmits<ProfileEditActionsEmits>();
</script>

<style lang="scss" scoped>
.profile-edit-actions {
  display: flex;
  flex-direction: column-reverse;
  align-items: stretch;
  gap: space(8);

  @include media-up(md) {
    flex-direction: row;
    justify-content: flex-end;
    align-items: center;
    gap: space(16);
  }

  .cancel-btn {
    border: none;
    background: transparent;
    color: color(black-300);
    font-size: pxToRem(14);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: pxToRem(4);
    padding: space(8) 0;
    width: 100%;
    cursor: pointer;

    &:hover {
      color: color(black-800);
    }
  }

  .cancel-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: currentColor;
    flex-shrink: 0;

    :deep(svg) {
      width: pxToRem(16);
      height: pxToRem(16);
      display: block;
    }

    :deep(svg *) {
      stroke: currentColor;
    }
  }

  .save-btn.btn {
    border-width: pxToRem(1);
    font-size: pxToRem(14);
    font-weight: $font-weight-semibold;
    height: pxToRem(36);
    padding: 0 space(16);
    width: 100%;
    line-height: 1;
  }

  @include media-up(md) {
    .cancel-btn,
    .save-btn.btn {
      width: auto;
    }
  }
}
</style>
