<template>
  <Transition
    enter-active-class="enter-active"
    enter-from-class="enter-from"
    enter-to-class="enter-to"
    leave-active-class="leave-active"
    leave-from-class="leave-from"
    leave-to-class="leave-to"
  >
    <div v-if="toast.show" class="toast-container" :class="toast.type">
      <div class="toast-content">
        <span :class="toastIconClasses[toast.type]" class="toast-icon"></span>
        <p>{{ toast.message }}</p>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const { toast } = useToast();

const toastIconClasses = {
  success: 'fa-solid fa-circle-check',
  error: 'fa-solid fa-circle-xmark',
  info: 'fa-solid fa-circle-info',
};
</script>

<style lang="scss" scoped>
// Animation classes
.enter-active {
  transition: all 0.3s ease-out;
}

.leave-active {
  transition: all 0.2s ease-in;
}

.enter-from,
.leave-to {
  transform: translateY(100%) translateX(-50%);
  opacity: 0;
}

.enter-to,
.leave-from {
  transform: translateY(0) translateX(-50%);
  opacity: 1;
}

.toast-container {
  position: fixed;
  bottom: 100px;
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  max-width: 80%;
  padding: 12px 20px;
  border-left-width: 4px;
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  z-index: 9999;

  &.success {
    background-color: #f0fdf4;
    border-color: #22c55e;
    color: #15803d;
  }

  &.error {
    background-color: #fef2f2;
    border-color: #ef4444;
    color: #b91c1c;
  }

  &.info {
    background-color: #fefce8;
    border-color: #eab308;
    color: #854d0e;
  }
}

.toast-content {
  display: flex;
  align-items: center;
  gap: 10px;

  p {
    margin: 0;
    font-size: 14px;
    font-weight: 500;
  }
}

.toast-icon {
  font-size: 18px;
}
</style>
