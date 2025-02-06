<template>
  <section>
    <h1>Add offer</h1>
    <NeightbourAddForm />
  </section>
</template>

<script lang="ts" setup>
definePageMeta({
  middleware: 'auth',
});
</script>
