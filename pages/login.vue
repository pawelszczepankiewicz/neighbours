<template>
  <section class="login-section">
    <ClassicLogin />
  </section>
</template>

<script lang="ts" setup>
definePageMeta({
  middleware: 'already-auth',
  layout: 'clean',
});
</script>

<style lang="scss" scoped>
.login-section {
  display: flex;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  min-height: 100dvh; /* dynamic viewport height */
}
</style>
