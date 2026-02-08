<template>
  <div class="profile-card-header" :class="{ 'is-compact': props.compact }">
    <div class="title-wrap">
      <span
        class="icon icon--title"
        aria-hidden="true"
        v-html="props.icon"></span>
      <h3 class="title">{{ props.title }}</h3>
    </div>

    <button
      v-if="showEditButton"
      type="button"
      class="edit-link"
      @click="emit('edit')">
      <span class="icon icon--edit" aria-hidden="true" v-html="editIcon"></span>
      {{ props.editLabel }}
    </button>
  </div>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import editIcon from "~/assets/images/icons/edit-pencil.svg?raw";
import type {
  ProfileCardHeaderEmits,
  ProfileCardHeaderProps,
} from "~/types/components";

const props = withDefaults(defineProps<ProfileCardHeaderProps>(), {
  compact: false,
  editable: true,
  isEditing: false,
  editLabel: "Edit",
});

const emit = defineEmits<ProfileCardHeaderEmits>();

const showEditButton = computed(() => props.editable && !props.isEditing);
</script>

<style lang="scss" scoped>
.profile-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: space(8);
  margin-bottom: space(16);

  .title-wrap {
    display: inline-flex;
    align-items: center;
    gap: space(8);
  }

  .title {
    margin: 0;
    font-size: pxToRem(16);
    font-weight: $font-weight-semibold;
  }

  .icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    :deep(svg) {
      width: pxToRem(20);
      height: pxToRem(20);
      display: block;
    }

    :deep(svg *) {
      stroke: currentColor;
    }
  }

  .icon--title {
    color: color(black-800);
  }

  .icon--edit {
    color: color(orange-500);
  }

  .edit-link {
    appearance: none;
    border: none;
    background: color(orange-0);
    color: color(orange-500);
    display: inline-flex;
    align-items: center;
    gap: space(8);
    border-radius: space(24);
    padding: space(12);
    font-family: $font-body;
    font-size: pxToRem(14);
    cursor: pointer;
    line-height: 1;
    font-weight: $font-weight-semibold;
    transition: color 0.2s ease;

    &:hover {
      text-decoration: underline;
    }
  }
}
</style>
