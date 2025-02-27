<template>
  <div class="pull-indicator" :class="{ 'is-visible': isVisible }">
    <div class="pull-indicator__content">
      <div class="pull-indicator__spinner">
        <span
          class="fa-solid fa-arrows-rotate"
          :class="{ 'is-spinning': isRefreshing }"
        ></span>
      </div>
      <span class="pull-indicator__text">
        {{ statusText }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';

const emit = defineEmits(['refresh']);

const isVisible = ref(false);
const isRefreshing = ref(false);
const isHolding = ref(false);
let startY = 0;
let holdTimer: NodeJS.Timeout | null = null;

const { t } = useI18n();

const statusText = computed(() => {
  if (isRefreshing.value) return t('pullToRefresh.refreshing');
  if (isHolding.value) return t('pullToRefresh.hold');
  return t('pullToRefresh.pull');
});

const startHoldTimer = () => {
  holdTimer = setTimeout(() => {
    if (isVisible.value) {
      isHolding.value = false;
      isRefreshing.value = true;
      emit('refresh');
    }
  }, 1000);
  isHolding.value = true;
};

const clearHoldTimer = () => {
  if (holdTimer) {
    clearTimeout(holdTimer);
    holdTimer = null;
  }
  isHolding.value = false;
};

const handleTouchStart = (e: TouchEvent) => {
  if (window.scrollY === 0) {
    startY = e.touches[0].clientY;
  }
};

const handleTouchMove = (e: TouchEvent) => {
  if (window.scrollY === 0 && !isRefreshing.value) {
    const currentY = e.touches[0].clientY;
    const diff = currentY - startY;

    if (diff > 50) {
      isVisible.value = true;
      if (!holdTimer) {
        startHoldTimer();
      }
    } else {
      isVisible.value = false;
      clearHoldTimer();
    }
  }
};

const handleTouchEnd = () => {
  clearHoldTimer();
  if (!isRefreshing.value) {
    isVisible.value = false;
  }
};

onMounted(() => {
  document.addEventListener('touchstart', handleTouchStart);
  document.addEventListener('touchmove', handleTouchMove);
  document.addEventListener('touchend', handleTouchEnd);
});

onUnmounted(() => {
  document.removeEventListener('touchstart', handleTouchStart);
  document.removeEventListener('touchmove', handleTouchMove);
  document.removeEventListener('touchend', handleTouchEnd);
  clearHoldTimer();
});
</script>

<style lang="scss" scoped>
.pull-indicator {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  transform: translateY(-100%);
  transition: transform 0.2s ease;

  &.is-visible {
    transform: translateY(0);
  }

  &__content {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    height: 60px;
    background-color: white;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  &__spinner {
    .fa-arrows-rotate {
      color: var(--color-gray);

      &.is-spinning {
        animation: spin 1s linear infinite;
      }
    }
  }

  &__text {
    font-size: 14px;
    color: var(--color-gray);
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
