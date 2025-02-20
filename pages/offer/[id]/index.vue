<template>
  <section class="main-offers">
    <PageTitleBack title="Offer details" />
    <div v-if="offerRef">
      <NeighborsCard :card="offerRef" />
      <button
        v-if="user.uid !== offerRef.userId"
        class="request-to-join"
        @click="requestToJoin"
      >
        Request to join
      </button>
      <ShareButton
        title="Check out this awesome page!"
        text="Share"
        class="share-button"
        :url="fullUrl"
      />
    </div>
    <div v-else class="no-offer">
      <LoaderIcon />
    </div>
  </section>
</template>

<script lang="ts" setup>
import { doc, getDoc } from 'firebase/firestore';

definePageMeta({
  middleware: 'auth',
});

const { showChatModal } = useUi();
const { user } = useAuth();

const receiverId = useState('receiverId');

const fullUrl = computed(() => window?.location?.href || '');

const offerId = useRoute().params.id;

const { $firestore } = useNuxtApp();
const offerRef = ref<DocumentData | null>(null);

const requestToJoin = () => {
  receiverId.value = offerRef.value.userId;
  showChatModal();
};

onMounted(async () => {
  const docRef = doc($firestore, 'offers', offerId as string);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    offerRef.value = docSnap.data();
  }
});
</script>

<style lang="scss" scoped>
.main-offers {
  margin: 70px 10px 10px 10px;
}

.request-to-join {
  margin: 10px 0 0 0;
}

.share-button {
  margin-top: 10px;
}

.no-offer {
  height: 60vh;
}
</style>
