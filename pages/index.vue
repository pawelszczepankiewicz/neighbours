<template>
  <div>
    <NeightbourCard :cards-list="offers" />
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
});

const { offers, loading, fetchInitialOffers } = useOffers();

const userLat = 50.30113145;
const userLon = 18.66234723;

const { showAppLoader, hideAppLoader } = useUi();

watch(loading, (newVal) => {
  if (newVal) {
    showAppLoader();
  } else {
    hideAppLoader();
  }
});

onMounted(async () => {
  await fetchInitialOffers(userLat, userLon);
});
</script>
