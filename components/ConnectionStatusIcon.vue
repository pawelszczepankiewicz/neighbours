<template>
  <div v-if="!isOnline" class="connection-status-icon">
    <div
      class="status-indicator"
      :class="{ online: isOnline, offline: !isOnline }"
    >
      <i
        :class="['fa-solid fa-wifi', isOnline ? 'online-icon' : 'offline-icon']"
      ></i>
    </div>
  </div>
</template>

<script setup lang="ts">
// Props for customization (optional)
const props = defineProps({
  showText: {
    type: Boolean,
    default: false,
  },
  showToast: {
    type: Boolean,
    default: true,
  },
});

// State
const isOnline = ref(navigator.onLine);

// Toast notification when status changes
const { showToast: displayToast } = useToast();

// Event handlers
const handleOnline = () => {
  isOnline.value = true;
  if (props.showToast) {
    displayToast('Connection restored', 'success');
  }
};

const handleOffline = () => {
  isOnline.value = false;
  if (props.showToast) {
    displayToast('Connection lost', 'error');
  }
};

// Set up event listeners
onMounted(() => {
  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);
});

// Clean up event listeners
onUnmounted(() => {
  window.removeEventListener('online', handleOnline);
  window.removeEventListener('offline', handleOffline);
});
</script>

<style lang="scss" scoped>
.connection-status-icon {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  z-index: 99;
}

.status-indicator {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  transition: all 2s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: var(--color-black);

  &.online {
    background-color: var(--color-green);
  }

  &.offline {
    background-color: var(--color-red);
  }
}

.status-text {
  font-size: 0.875rem;
  font-weight: 500;
}
</style>
