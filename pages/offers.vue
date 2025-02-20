<template>
  <section>
    <h2>Add activity</h2>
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
  margin: 70px 10px 10px 10px;
}

h2 {
  margin: 0 0 10px 0;
}
</style>
