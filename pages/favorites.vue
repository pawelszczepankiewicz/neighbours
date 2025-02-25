<template>
  <section class="favs-section">
    <h2>{{ $t('favorites.title') }}</h2>
    <NeighborsCards
      v-if="myFavourites.length > 0"
      :cards-list="myFavourites"
      :loading="loading"
    />
    <div v-else-if="loading" class="no-favs">{{ $t('common.loading') }}</div>
    <div v-else class="no-favs">{{ $t('offers.noFavsFound') }}</div>
  </section>
</template>

<script setup lang="ts">
const { myFavourites, loading } = useFavorites();
</script>

<style lang="scss" scoped>
.favs-section {
  margin: calc(70px + env(safe-area-inset-top)) 10px 10px 10px;
}

h2 {
  margin: 0 0 10px 0;
}

.no-favs {
  padding: 1rem;
  text-align: center;
  color: var(--color-gray);
}
</style>
