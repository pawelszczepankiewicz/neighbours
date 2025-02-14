<template>
  <section>
    <h2>Add offer</h2>
    <NeighborsAddForm />
  </section>
</template>

<script lang="ts" setup>
definePageMeta({
  middleware: 'auth',
});
</script>
