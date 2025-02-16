<template>
  <div class="default-layout">
    <AppHeader />
    <slot />
    <AppMenu />
  </div>
</template>

<style lang="scss" scoped>
.default-layout {
  margin-top: calc(50px + env(safe-area-inset-top));
}
</style>
