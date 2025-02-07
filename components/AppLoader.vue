<template>
  <div v-if="isAppLoaderVisible" class="loader">
    <RadarIcon class="loader-icon" />
  </div>
</template>

<script lang="ts" setup>
const { isAppLoaderVisible } = useUi();
</script>

<style lang="scss" scoped>
.loader {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 999;
  width: 100vw;
  height: 100vh;
  background-color: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  transition: opacity 0.3s ease-in-out;
}

.loader-icon {
  animation: pulse 2s ease-in-out infinite;

  @keyframes pulse {
    0% {
      transform: scale(0.95);
      opacity: 0.7;
    }
    50% {
      transform: scale(1);
      opacity: 0.9;
    }
    100% {
      transform: scale(0.95);
      opacity: 0.7;
    }
  }
}
</style>
