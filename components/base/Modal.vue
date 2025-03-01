<!-- components/BaseModal.vue -->
<template>
  <Transition name="modal">
    <div v-if="modelValue" class="modal-wrapper">
      <div
        class="modal-backdrop"
        @click="$emit('update:modelValue', false)"
      ></div>
      <div
        class="modal-container"
        :style="{
          inset: setYinsetAuto ? 'auto 1rem' : '1rem',
          'min-height': minHeight,
          'max-height': maxHeight,
        }"
      >
        <div class="modal-title-close">
          <h3 class="modal-title">{{ title }}</h3>
          <button
            class="modal-close"
            aria-label="Close modal"
            @click="handleClose"
          >
            <i class="fa-regular fa-circle-xmark fa-xl"></i>
          </button>
        </div>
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
  setYinsetAuto: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: '',
  },
  minHeight: {
    type: String,
    default: 'auto',
  },
  maxHeight: {
    type: String,
    default: '90vh',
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
$animation-duration: 0.3s;
$modal-padding: 1rem;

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
    backdrop-filter: blur(2px);
  }

  &-container {
    position: fixed;
    margin: auto;
    background-color: $modal-bg;
    border-radius: 10px;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    overflow: auto;
    padding: 10px;
    display: flex; // Add this
    flex-direction: column; // Add this
  }

  &-title-close {
    display: flex;
    align-items: center;
    background-color: var(--color-gray-light);
    border-radius: 5px;
    padding: 10px;
  }

  &-title {
    overflow: hidden;
  }

  &-close {
    color: var(--color-black);
    transition: color $animation-duration ease;
    background-color: transparent;
    border: none;
    text-align: right;
    width: 30px;
    max-width: 30px;
    height: 30px;
    margin-left: auto;
    padding: 0;
  }

  &-content {
    display: flex;
    flex-direction: column;
    margin-top: 10px;
    flex: 1; // Replace height: 100% with flex: 1
    overflow: auto; // Add this to handle content overflow
    min-height: 0; // Add this to ensure flex child can shrink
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
