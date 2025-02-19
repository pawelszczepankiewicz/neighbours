<template>
  <section>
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
section {
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
}
</style>
