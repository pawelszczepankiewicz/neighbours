<template>
  <div class="default-layout">
    <AppHeader />
    <slot />
    <AppMenu />
  </div>
</template>

<style lang="scss" scoped>
.default-layout {
  margin-top: 50px;
}
</style>
