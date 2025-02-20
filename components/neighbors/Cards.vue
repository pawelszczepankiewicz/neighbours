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

    <p v-if="filteredCards.length == 0" class="no-results">
      {{ $t('offers.card.noResults') }}
    </p>
  </section>

  <section v-else class="start-search">
    <div v-if="!$route.path.includes('/my-offers')">
      <h2 class="start-search-title">Where to look?</h2>
      <LocationAutocomplete @update:selected-location="setGlobalLocation" />
    </div>
    <div v-else>
      <h2>{{ $t('offers.card.noActivities') }}</h2>
    </div>
    <RadarIcon />
  </section>
</template>

<script lang="ts" setup>
const props = defineProps({
  cardsList: {
    type: Array,
    default: () => [],
  },
});

const searchQuery = ref('');
const selectedCategory = ref(null);

const selectedLocation = useState('selectedLocation');

const setGlobalLocation = (location: IqLocation) => {
  selectedLocation.value = location;
};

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
</style>
