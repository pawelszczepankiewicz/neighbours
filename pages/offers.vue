<template>
  <section>
    <h2>Add offer</h2>
    <NeightbourAddForm />
  </section>
</template>

<script lang="ts" setup>
definePageMeta({
  middleware: 'auth',
});
</script>
