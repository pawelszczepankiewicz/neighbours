<template>
  <div class="my-offers">
    <h2>My Offers</h2>
    <NeighborsCards :cards-list="myOffers" />
  </div>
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

watchEffect(() => {
  if (user.value?.uid) {
    fetchMyOffers();
  }
});
</script>

<style lang="scss" scoped>
.my-offers {
  h2 {
    margin-bottom: 20px;
  }
}
</style>
