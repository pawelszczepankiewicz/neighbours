<template>
  <section>
    <NeightbourCard v-if="myFavourites.length > 0" :cards-list="myFavourites" />
    <div v-else>No favs now</div>
  </section>
</template>

<script setup lang="ts">
const { myFavourites, loading } = useFavorites();

const { showAppLoader, hideAppLoader } = useUi();

watch(
  loading,
  (newVal) => {
    if (newVal) {
      showAppLoader();
    } else {
      hideAppLoader();
    }
  },
  { immediate: true }
);
</script>
