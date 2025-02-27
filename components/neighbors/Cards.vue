<template>
  <section v-if="cardsList.length > 0" class="neightbours">
    <div class="categories-and-sort">
      <NeighborsCategories
        v-model="selectedCategory"
        :categories="categoriesWithIcons"
        @filter="handleAdditionalFilters"
      />
      <NeighborsSort @sort="handleSort" />
    </div>

    <NeighborsSearch @search="handleSearch" />

    <NeighborsCard
      v-for="neightbour in filteredCards"
      :key="neightbour.id"
      :card="neightbour"
    />
  </section>

  <div
    v-else-if="cardsList.length == 0 && !loading && selectedLocation"
    class="no-results"
  >
    <div v-if="!$route.path.includes('/my-offers')" class="start-search">
      <h2 class="start-search-title">{{ $t('offers.noActivitiesFound') }}</h2>
      <h3>{{ $t('offers.changeRadiusOrLocation') }}</h3>
      <RadarIcon />
    </div>
    <div v-else class="no-activities-added">
      <NoResults :title="$t('offers.card.noActivities')" />
    </div>
  </div>

  <section v-else-if="loading">
    <div v-if="!$route.path.includes('/my-offers')" class="start-search">
      <h2 class="start-search-title">{{ $t('home.searching') }}</h2>
      <h3>{{ $t('home.forActivities') }}</h3>
      <RadarIcon />
    </div>
    <div v-else class="no-activities-added">
      <NoResults :title="$t('offers.card.noActivities')" />
    </div>
  </section>

  <section v-else>
    <div v-if="!$route.path.includes('/my-offers')" class="start-search">
      <i class="fa-regular fa-circle-up fa-xl"></i>
      <h2 class="start-search-title">{{ $t('home.whereToLook') }}</h2>
      <h3>{{ $t('home.selectLocation') }}</h3>
      <RadarIcon />
    </div>
    <div v-else class="no-activities-added">
      <NoResults :title="$t('offers.card.noActivities')" />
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

const selectedLocation = useState('selectedLocation');
const { user } = useAuth();
const { categories } = useOfferConstants();

const searchQuery = ref('');
const selectedCategory = ref(null);
const sortFunction = ref(null);
const hideMyOffers = ref(false);

// Convert categories to include icons for the new component
const categoriesWithIcons = computed(() =>
  categories.map((cat) => ({
    key: cat.key,
    value: cat.value,
    icon: cat.icon,
  }))
);

const filteredCards = computed(() => {
  let filtered = [...props.cardsList];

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

  // Filter out user's own offers if hideMyOffers is true
  if (hideMyOffers.value && user.value?.uid) {
    filtered = filtered.filter((card) => card.userId !== user.value?.uid);
  }

  // Apply sorting if a sort function exists
  if (sortFunction.value) {
    filtered.sort(sortFunction.value);
  }

  return filtered;
});

const handleSearch = (query: string) => {
  searchQuery.value = query;
};

const handleSort = (sortFunc: (a, b) => number) => {
  sortFunction.value = sortFunc;
};

const handleAdditionalFilters = (filters: {
  category: string | null;
  hideMyOffers: boolean;
}) => {
  selectedCategory.value = filters.category;
  hideMyOffers.value = filters.hideMyOffers;
};
</script>

<style lang="scss" scoped>
.categories-and-sort {
  display: flex;
  gap: 10px;
}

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
