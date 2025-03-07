<!-- pages/my-requests.vue -->
<template>
  <div class="my-requests">
    <h2>{{ $t('myRequests.title') }}</h2>

    <!-- Tabs navigation -->
    <div class="tabs-navigation">
      <button
        class="tab-button"
        :class="{ active: activeTab === 'pending' }"
        @click="activeTab = 'pending'"
      >
        {{ $t('myRequests.tabs.pending') || 'Pending' }}
      </button>
      <button
        class="tab-button"
        :class="{ active: activeTab === 'accepted' }"
        @click="activeTab = 'accepted'"
      >
        {{ $t('myRequests.tabs.accepted') || 'Accepted' }}
        <span
          v-if="acceptedRequests && acceptedRequests.length > 0"
          class="tab-count"
          >{{ acceptedRequests.length
          }}<i class="fa-regular fa-calendar-check fa-sm"></i
        ></span>
      </button>
      <button
        class="tab-button"
        :class="{ active: activeTab === 'finished' }"
        @click="activeTab = 'finished'"
      >
        {{ $t('myRequests.tabs.finished') || 'Finished' }}
      </button>
    </div>

    <!-- Loading state -->
    <div v-if="isLoading" class="loading">
      <LoaderIcon />
    </div>

    <!-- Tab content - Pending requests -->
    <div v-else-if="activeTab === 'pending'">
      <div
        v-if="pendingRequests && pendingRequests.length > 0"
        class="requests-list"
      >
        <NeighborsCard
          v-for="card in pendingRequests"
          :key="card.id"
          :card="card"
        />
      </div>
      <div v-else class="no-results">
        <NoResults
          :title="
            $t('myRequests.tabs.noPendingRequests') || 'No pending requests'
          "
        />
      </div>
    </div>

    <!-- Tab content - Accepted requests -->
    <div v-else-if="activeTab === 'accepted'">
      <div
        v-if="acceptedRequests && acceptedRequests.length > 0"
        class="requests-list"
      >
        <NeighborsCard
          v-for="card in acceptedRequests"
          :key="card.id"
          :card="card"
        />
      </div>
      <div v-else class="no-results">
        <NoResults
          :title="
            $t('myRequests.tabs.noAcceptedRequests') || 'No accepted requests'
          "
        />
      </div>
    </div>

    <!-- Tab content - Finished requests -->
    <div v-else-if="activeTab === 'finished'">
      <div
        v-if="finishedRequests && finishedRequests.length > 0"
        class="requests-list"
      >
        <NeighborsCard
          v-for="card in finishedRequests"
          :key="card.id"
          :card="card"
        />
      </div>
      <div v-else class="no-results">
        <NoResults
          :title="
            $t('myRequests.tabs.noFinishedRequests') || 'No finished requests'
          "
        />
      </div>
    </div>

    <!-- Fallback - No requests at all -->
    <div v-else-if="myRequests.length === 0" class="no-results">
      <NoResults :title="$t('common.noRequests')" />
    </div>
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
const activeTab = ref('pending'); // Default active tab

// Computed properties to filter requests
const pendingRequests = computed(() => {
  return myRequests.value.filter(
    (request) =>
      request.myRequests &&
      !request.myRequests.accepted &&
      request.status !== 'finished'
  );
});

const acceptedRequests = computed(() => {
  return myRequests.value.filter(
    (request) =>
      request.myRequests &&
      request.myRequests.accepted &&
      request.status !== 'finished'
  );
});

// Add the computations for filtering requests at the script level
const finishedRequests = computed(() => {
  return myRequests.value.filter((request) => request.status === 'finished');
});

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

    // Automatically select the tab with content if the other is empty
    if (
      pendingRequests.value.length === 0 &&
      acceptedRequests.value.length > 0
    ) {
      activeTab.value = 'accepted';
    }
  } catch (error) {
    messageLogger('Error fetching requests:', error);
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
}

h2 {
  margin-bottom: 10px;
}

.tabs-navigation {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  gap: 10px;
  width: 100%;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
}

.tab-button {
  position: relative;
  padding: 10px 20px;
  color: var(--color-black);
  font-weight: 500;
  background: var(--color-gray-light);
  border: none;
  transition: all 0.2s ease;
  white-space: nowrap;
  margin-top: 10px;

  &.active {
    color: var(--color-blue);
  }
}

.tab-count {
  position: absolute;
  top: -5px;
  right: -5px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  font-size: 12px;
  font-weight: bold;
  color: white;
  background-color: var(--color-red);
  border-radius: 9px;
  gap: 5px;
}

.requests-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.loading,
.no-results {
  padding: 40px 0;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
