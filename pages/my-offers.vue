<!-- pages/my-offers.vue -->
<template>
  <section class="my-offers">
    <h2>{{ $t('offers.myOffers') }}</h2>

    <!-- Tabs navigation -->
    <div class="tabs-navigation">
      <button
        class="tab-button"
        :class="{ active: activeTab === 'active' }"
        @click="activeTab = 'active'"
      >
        {{ $t('myOffers.tabs.active') || 'Active' }}
        <PendingRequestsBadge />
      </button>
      <button
        class="tab-button"
        :class="{ active: activeTab === 'archived' }"
        @click="activeTab = 'archived'"
      >
        {{ $t('myOffers.tabs.archived') || 'Archived' }}
      </button>
      <button
        class="tab-button"
        :class="{ active: activeTab === 'finished' }"
        @click="activeTab = 'finished'"
      >
        {{ $t('myOffers.tabs.finished') || 'Finished' }}
      </button>
    </div>

    <!-- Loading state -->
    <div v-if="isLoading" class="loading">
      <LoaderIcon />
    </div>

    <!-- Tab content - Active offers -->
    <div v-else-if="activeTab === 'active'">
      <div v-if="activeOffers && activeOffers.length > 0" class="offers-list">
        <NeighborsCard
          v-for="offer in activeOffers"
          :key="offer.id"
          :card="offer"
        />
      </div>
      <div v-else class="no-results">
        <NoResults
          :title="$t('myOffers.noActiveOffers') || 'No active offers'"
        />
      </div>
    </div>

    <!-- Tab content - Archived offers -->
    <div v-else-if="activeTab === 'archived'">
      <div
        v-if="archivedOffers && archivedOffers.length > 0"
        class="offers-list"
      >
        <NeighborsCard
          v-for="offer in archivedOffers"
          :key="offer.id"
          :card="offer"
        />
      </div>
      <div v-else class="no-results">
        <NoResults
          :title="$t('myOffers.noArchivedOffers') || 'No archived offers'"
        />
      </div>
    </div>

    <!-- Tab content - Finished offers -->
    <div v-else-if="activeTab === 'finished'">
      <div
        v-if="finishedOffers && finishedOffers.length > 0"
        class="offers-list"
      >
        <NeighborsCard
          v-for="offer in finishedOffers"
          :key="offer.id"
          :card="offer"
        />
      </div>
      <div v-else class="no-results">
        <NoResults
          :title="$t('myOffers.noFinishedOffers') || 'No finished offers'"
        />
      </div>
    </div>

    <!-- Fallback - No offers at all -->
    <div v-else-if="myOffers.length === 0" class="no-results">
      <NoResults
        :title="$t('offers.card.noActivities') || 'No activities added'"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';

definePageMeta({
  middleware: 'auth',
});

const { $firestore } = useNuxtApp();
const { user } = useAuth();
const { showToast } = useToast();
const activeTab = ref('active'); // Default active tab
const myOffers = useState('myOffers', () => []);
const isLoading = ref(true);

// Computed properties to filter offers
const activeOffers = computed(() => {
  return myOffers.value.filter(
    (offer) => !offer.archived && offer.status !== 'finished'
  );
});

const archivedOffers = computed(() => {
  return myOffers.value.filter(
    (offer) => offer.archived === true && offer.status !== 'finished'
  );
});

const finishedOffers = computed(() => {
  return myOffers.value.filter((offer) => offer.status === 'finished');
});

const fetchMyOffers = async () => {
  try {
    isLoading.value = true;

    const offersRef = collection($firestore, 'offers');
    const q = query(
      offersRef,
      where('userId', '==', user.value?.uid),
      orderBy('createdAt', 'desc')
    );

    const querySnapshot = await getDocs(q);
    myOffers.value = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    // Automatically select the tab with content if the current one is empty
    if (
      activeTab.value === 'active' &&
      (!activeOffers.value || activeOffers.value.length === 0) &&
      archivedOffers.value &&
      archivedOffers.value.length > 0
    ) {
      activeTab.value = 'archived';
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    showToast('Error fetching offers', 'error');
  } finally {
    isLoading.value = false;
  }
};

watchEffect(() => {
  if (user.value?.uid) {
    fetchMyOffers();
  }
});
</script>

<style lang="scss" scoped>
.my-offers {
  margin: calc(70px + env(safe-area-inset-top)) 10px 10px 10px;
}

h2 {
  margin: 0 0 10px 0;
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

.offers-list {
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
