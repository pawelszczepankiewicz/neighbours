<template>
  <div class="clean-layout">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.clean-layout {
  margin: 10px;
  padding: env(safe-area-inset-top) env(safe-area-inset-right)
    env(safe-area-inset-bottom) env(safe-area-inset-left);
}
</style>
