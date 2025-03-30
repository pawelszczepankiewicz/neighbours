<template>
  <div class="offers-cards">
    <NeighborsCards :cards-list="offers" :loading="loading" />

    <div class="flex justify-center mt-4">
      <button
        v-if="hasMore && offers.length > 0"
        class="load-btn"
        :disabled="loading"
        @click="handleLoadMore"
      >
        {{ loading ? $t('common.loading') : $t('common.loadMore') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
});

const { offers, loading, hasMore, fetchInitialOffers, handleLoadMore } =
  useOffers();

const selectedLocation = useState('selectedLocation');

const radius = useState('radius');

const userLat = computed(() => selectedLocation.value?.lat);
const userLon = computed(() => selectedLocation.value?.lon);

watch(radius, async (newRadius, oldRadius) => {
  if (newRadius !== oldRadius) {
    await handleRadiusChange();
  }
});

watch(
  [userLat, userLon],
  async ([newLat, newLon], [oldLat, oldLon]) => {
    if (newLat && newLon && (newLat !== oldLat || newLon !== oldLon)) {
      await fetchInitialOffers(newLat, newLon, radius.value);
    }
  },
  { immediate: true }
);

const handleRadiusChange = async () => {
  if (userLat.value && userLon.value) {
    await fetchInitialOffers(userLat.value, userLon.value, radius.value);
  }
};
</script>

<style lang="scss" scoped>
.offers-cards {
  margin: calc(70px + env(safe-area-inset-top)) 10px 10px 10px;
}

.load-btn {
  margin: 10px 0 0 0;
}
</style>
