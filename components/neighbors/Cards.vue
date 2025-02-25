<template>
  <section v-if="cardsList.length > 0" class="neightbours">
    <NeighborsCategories
      v-model="selectedCategory"
      :categories="uniqueCategories"
    />

    <NeighborsSearch @search="handleSearch" />

    <NeighborsCard
      v-for="neightbour in filteredCards"
      :key="neightbour.id"
      :card="neightbour"
    />
  </section>

  <div v-else-if="cardsList.length == 0 && !loading" class="no-results">
    <div v-if="!$route.path.includes('/my-offers')" class="start-search">
      <h2 class="start-search-title">{{ $t('offers.noActivitiesFound') }}</h2>
      <h3>{{ $t('offers.changeRadiusOrLocation') }}</h3>
      <RadarIcon />
    </div>
    <div v-else class="no-activities-added">
      <h2>{{ $t('offers.card.noActivities') }}</h2>
    </div>
  </div>

  <section v-else-if="loading">
    <div v-if="!$route.path.includes('/my-offers')" class="start-search">
      <h2 class="start-search-title">Searching</h2>
      <h3>for activities around</h3>
      <RadarIcon />
    </div>
    <div v-else class="no-activities-added">
      <h2>{{ $t('offers.card.noActivities') }}</h2>
    </div>
  </section>

  <section v-else>
    <div v-if="!$route.path.includes('/my-offers')" class="start-search">
      <i class="fa-regular fa-circle-up fa-xl"></i>
      <h2 class="start-search-title">Where to look?</h2>
      <h3>Select location in top menu</h3>
      <RadarIcon />
    </div>
    <div v-else class="no-activities-added">
      <h2>{{ $t('offers.card.noActivities') }}</h2>
    </div>
  </section>
</template>

<script lang="ts" setup>
const props = defineProps({
  cardsList: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
});

const searchQuery = ref('');
const selectedCategory = ref(null);

const uniqueCategories = computed(() => {
  return [...new Set(props.cardsList.map((card) => card.category))].filter(
    Boolean
  );
});

const filteredCards = computed(() => {
  let filtered = props.cardsList;

  // Filter by search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(
      (card) =>
        card.title.toLowerCase().includes(query) ||
        card.description.toLowerCase().includes(query)
    );
  }

  // Filter by category
  if (selectedCategory.value) {
    filtered = filtered.filter(
      (card) => card.category === selectedCategory.value
    );
  }

  return filtered;
});

const handleSearch = (query: string) => {
  searchQuery.value = query;
};
</script>

<style lang="scss" scoped>
.start-search {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  text-align: center;
  height: 80vh;

  &-title {
    margin-bottom: 10px;
  }
}

.neightbours {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.no-results {
  text-align: center;
  color: var(--color-gray);
  margin-top: 20px;
  font-style: italic;
}

.no-activities-added {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  text-align: center;
}

.fa-circle-up {
  position: fixed;
  top: 90px;
  left: 12px;

  animation: moveUpDown 2s ease-in-out infinite;
}

@keyframes moveUpDown {
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0);
  }
}
</style>
