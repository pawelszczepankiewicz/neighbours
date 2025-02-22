<template>
  <section class="my-offers">
    <h2>{{ $t('offers.myOffers') }}</h2>
    <NeighborsRequests :offers="myOffers" @update:offers="handleOffersUpdate" />
    <NeighborsCards :cards-list="myOffers" />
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
const myOffers = useState('myOffers', () => []);

const fetchMyOffers = async () => {
  try {
    const offersRef = collection($firestore, 'offers');
    const q = query(
      offersRef,
      where('userId', '==', user.value?.uid),
      where('archived', '!=', true),
      orderBy('archived'),
      orderBy('createdAt', 'desc')
    );

    const querySnapshot = await getDocs(q);
    myOffers.value = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    showToast('Error fetching offers', 'error');
  }
};

const handleOffersUpdate = (updatedOffers) => {
  myOffers.value = updatedOffers;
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
</style>
