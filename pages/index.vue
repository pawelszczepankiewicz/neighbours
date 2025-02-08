<template>
  <div>
    <NeightbourCard :cards-list="offers" />
    <div ref="loadMoreTrigger" />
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
const loadMoreTrigger = ref(null);

const userLat = computed(() => selectedLocation.value?.lat);
const userLon = computed(() => selectedLocation.value?.lon);

const { showAppLoader, hideAppLoader } = useUi();

watch(radius, async (newRadius, oldRadius) => {
  if (newRadius !== oldRadius) {
    await handleRadiusChange();
  }
});

watch(loading, (newVal) => {
  if (newVal) {
    showAppLoader();
  } else {
    hideAppLoader();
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

onMounted(() => {
  setupIntersectionObserver();
});

const setupIntersectionObserver = () => {
  const observer = new IntersectionObserver(
    async ([entry]) => {
      if (entry.isIntersecting && hasMore.value && !loading.value) {
        await handleLoadMore();
      }
    },
    { rootMargin: '100px' }
  );

  if (loadMoreTrigger.value) {
    observer.observe(loadMoreTrigger.value);
  }

  onUnmounted(() => observer.disconnect());
};
</script>
