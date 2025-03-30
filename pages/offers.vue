<template>
  <section>
    <h2>{{ $t('offers.addActivity') }}</h2>
    <NeighborsAddForm />
  </section>
</template>

<script lang="ts" setup>
definePageMeta({
  middleware: 'auth',
});
</script>

<style lang="scss" scoped>
section {
  margin: calc(70px + env(safe-area-inset-top)) 10px 10px 10px;
}

h2 {
  margin: 0 0 10px 0;
}
</style>
