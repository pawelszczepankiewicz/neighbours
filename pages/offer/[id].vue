<template>
  <section>
    <h1>Offer</h1>
    <p>{{ offerId }}</p>
    <p>{{ offerRef }}</p>
  </section>
</template>

<script lang="ts" setup>
import { doc, getDoc } from 'firebase/firestore';

definePageMeta({
  middleware: 'auth',
});

const offerId = useRoute().params.id;

const { $firestore } = useNuxtApp();
const offerRef = ref<DocumentData | null>(null);

onMounted(async () => {
  const docRef = doc($firestore, 'offers', offerId as string);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    offerRef.value = docSnap.data();
  }
});
</script>
