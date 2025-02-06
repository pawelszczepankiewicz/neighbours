<template>
  <div>
    <NeightbourCard :cards-list="testNeightbours" />
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
});

const testNeightbours = useState('testNeightbours');
</script>
