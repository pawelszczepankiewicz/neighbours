<template>
  <div class="default-layout">
    <AppPullDownToRefresh
      v-if="
        !$route.path.includes('/offers') && !$route.path.includes('/settings')
      "
      @refresh="handleRefresh"
    />
    <ConnectionStatusIcon class="connection-status-icon" />
    <AppHeader />
    <slot />
    <AppMenu />
  </div>
</template>

<script setup>
const handleRefresh = async () => {
  window.location.reload();
};
</script>

<style lang="scss" scoped>
.default-layout {
  margin: calc(50px + env(safe-area-inset-top)) 0
    calc(70px + env(safe-area-inset-bottom)) 0;
}

.connection-status-icon {
  position: fixed;
  top: calc(70px + env(safe-area-inset-top));
  right: 10px;
}
</style>
