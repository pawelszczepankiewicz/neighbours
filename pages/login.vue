<template>
  <section>
    <ClassicLogin />
  </section>
</template>

<script lang="ts" setup>
import ClassicLogin from '~/components/ClassicLogin.vue';

definePageMeta({
  middleware: 'already-auth',
  layout: 'clean',
});
</script>

<style lang="scss" scoped>
section {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 90vh;
}
</style>
