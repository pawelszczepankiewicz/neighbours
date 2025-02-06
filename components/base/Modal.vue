<!-- components/BaseModal.vue -->
<template>
  <Transition name="modal">
    <div v-if="modelValue" class="modal-wrapper">
      <div
        class="modal-backdrop"
        @click="$emit('update:modelValue', false)"
      ></div>
      <div class="modal-container">
        <button
          class="modal-close"
          aria-label="Close modal"
          @click="handleClose"
        >
          <span class="fa-solid fa-xmark fa-sm"></span>
        </button>
        <div class="modal-content">
          <slot></slot>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
defineProps({
  modelValue: {
    type: Boolean,
    required: true,
  },
});

const emit = defineEmits(['update:modelValue', 'closed']);

const handleClose = () => {
  emit('update:modelValue', false);
  emit('closed');
};
</script>

<style lang="scss" scoped>
$backdrop-color: rgba(0, 0, 0, 0.5);
$modal-bg: #ffffff;
$close-btn-color: #666;
$animation-duration: 0.3s;
$modal-padding: 1rem;
$close-btn-size: 1.5rem;

.modal {
  &-wrapper {
    position: fixed;
    inset: 0;
    z-index: 50;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &-backdrop {
    position: fixed;
    inset: 0;
    background-color: $backdrop-color;
  }

  &-container {
    position: fixed;
    inset: 1rem;
    background-color: $modal-bg;
    border-radius: 0.5rem;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    overflow: auto;
  }

  &-close {
    position: absolute;
    top: $modal-padding;
    right: $modal-padding;
    font-size: $close-btn-size;
    color: $close-btn-color;
    transition: color $animation-duration ease;
    background-color: transparent;
    border: none;
    padding: 0;
  }

  &-content {
    padding: $modal-padding;
    margin-top: $close-btn-size;
  }

  // Transitions
  &-enter-active,
  &-leave-active {
    transition: all $animation-duration ease;
  }

  &-enter-from {
    opacity: 0;
    transform: scale(0.98);
  }

  &-leave-to {
    opacity: 0;
    transform: scale(1.02);
  }
}
</style>
