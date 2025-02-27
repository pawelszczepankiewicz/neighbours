<!-- pages/my-requests.vue -->
<template>
  <div v-if="isLoading" class="loading">
    <LoaderIcon />
  </div>
  <div v-else-if="myRequests.length > 0" class="my-requests">
    <h2>{{ $t('myRequests.title') }}</h2>
    <NeighborsCard
      v-for="card in myRequests"
      :key="card.offerId"
      :card="card"
    />
  </div>
  <div v-else class="no-results">
    <NoResults :title="$t('common.noRequests')" />
  </div>
</template>

<script setup lang="ts">
import { collection, getDocs } from 'firebase/firestore';
const { showToast } = useToast();

definePageMeta({
  middleware: 'auth',
});

const { user } = useAuth();
const { t } = useI18n();
const { $firestore } = useNuxtApp();

const isLoading = ref(true);
const myRequests = ref([]);

const fetchMyRequests = async () => {
  if (!user.value?.uid) return;

  isLoading.value = true;
  try {
    const offersRef = collection($firestore, 'offers');
    const querySnapshot = await getDocs(offersRef);

    const requests = [];

    for (const doc of querySnapshot.docs) {
      const offerData = doc.data();

      const userRequests = offerData.requests?.filter(
        (request) => request.userId === user.value?.uid
      );

      if (userRequests?.length) {
        requests.push({
          ...offerData,
          id: doc.id,
          myRequests: userRequests[0],
        });
      }
    }

    myRequests.value = requests;
  } catch (error) {
    console.error('Error fetching requests:', error);
    showToast(t('myRequests.fetchError'), 'error');
  } finally {
    isLoading.value = false;
  }
};

watchEffect(() => {
  if (user.value?.uid) {
    fetchMyRequests();
  }
});
</script>

<style lang="scss" scoped>
.my-requests {
  margin: calc(70px + env(safe-area-inset-top)) 10px 10px 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;

  h2 {
    margin-bottom: 10px;
  }
}

.loading,
.no-results {
  margin: calc(70px + env(safe-area-inset-top)) 10px 10px 10px;
}
</style>
