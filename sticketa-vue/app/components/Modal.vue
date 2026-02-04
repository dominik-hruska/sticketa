<template>
  <Teleport to="body">
    <transition name="modal">
      <div v-if="open" class="modal" @click.self="emit('close')">
        <div
          class="panel"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="labelledBy">
          <button
            class="close"
            type="button"
            aria-label="Close"
            @click="emit('close')">
            <span aria-hidden="true">×</span>
          </button>

          <slot />
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, watch } from "vue";
import type { ModalEmits, ModalProps } from "~/types/components";

const props = defineProps<ModalProps>();

const emit = defineEmits<ModalEmits>();

const isClient = import.meta.client;

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") emit("close");
};

const toggleListener = (enabled: boolean) => {
  if (!isClient) return;
  if (enabled) {
    window.addEventListener("keydown", handleKeydown);
  } else {
    window.removeEventListener("keydown", handleKeydown);
  }
};

watch(
  () => props.open,
  (value) => toggleListener(value),
  { immediate: true },
);

onBeforeUnmount(() => toggleListener(false));
</script>

<style lang="scss" scoped>
.modal {
  position: fixed;
  inset: 0;
  background: rgba(color(black-800), 0.7);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 0;
  z-index: 200;

  .panel {
    width: 100%;
    background: color(white);
    border-radius: space(24) space(24) 0 0;
    padding: space(24);
    position: relative;
    box-shadow: 0 pxToRem(24) pxToRem(80) rgba(color(black-800), 0.2);
    max-height: 82vh;
    overflow: auto;
    transform: translateY(0);

    @include media-up(md) {
      width: min(100%, #{pxToRem(540)});
      border-radius: space(24);
      padding: space(32);
      max-height: 90vh;
    }
  }

  .close {
    position: absolute;
    top: space(16);
    right: space(24);
    width: pxToRem(40);
    height: pxToRem(40);
    border: none;
    background: transparent;
    cursor: pointer;
    font-size: pxToRem(28);
    line-height: 1;
    color: color(black-800);
    display: inline-flex;
    align-items: center;
    justify-content: center;

    @include focus-ring($color: color(orange-200));
  }

  @include media-up(md) {
    align-items: center;
    padding: space(24);
  }
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .panel,
.modal-leave-active .panel {
  transition: transform 0.3s ease;
}

.modal-enter-from .panel,
.modal-leave-to .panel {
  transform: translateY(100%);
}

@include media-up(md) {
  .modal-enter-from .panel,
  .modal-leave-to .panel {
    transform: translateY(0);
  }
}
</style>
