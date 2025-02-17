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

    <p v-if="filteredCards.length == 0">No results</p>
  </section>

  <section v-else class="start-search">
    <h2>Select location to search</h2>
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
}

.neightbours {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
