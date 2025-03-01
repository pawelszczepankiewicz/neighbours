<template>
  <div>
    <NuxtRouteAnnouncer />
    <AppLoader />
    <ChatModal />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <AppToast />
  </div>
</template>

<script lang="ts" setup>
import { doc, getDoc } from 'firebase/firestore';

const { $firestore } = useNuxtApp();
const { user } = useAuth();
const { showToast } = useToast();
const selectedLocation = useState('selectedLocation');
const radius = useState('radius', () => 200);
const { cleanup } = useChats();

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { myFavourites } = useFavorites(); // Initialized favorites globally (should me moved to plugin)

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const receiverId = useState('receiverId', () => null); // initialized reciver id (I think not nessasary)

watchEffect(async () => {
  // Only proceed if user is available and has uid
  if (!user.value?.uid) return;

  try {
    const userDocRef = doc($firestore, 'users', user.value.uid);
    const userDoc = await getDoc(userDocRef);

    if (userDoc.exists()) {
      const userData = userDoc.data();

      if (userData.defaultLocation) {
        selectedLocation.value = userData.defaultLocation;
      }
      if (userData.defaultRadius) {
        radius.value = userData.defaultRadius;
      }
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    showToast('Failed to fetch default location', 'error');
  }
});

onBeforeUnmount(() => {
  cleanup();
});
</script>
