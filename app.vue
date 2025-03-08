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
import { collection, doc, getDoc, writeBatch } from 'firebase/firestore';
import { welcomeCards } from './data/welcomeCards';
import { App as CapApp } from '@capacitor/app';
import { onMounted } from 'vue';
import { Capacitor } from '@capacitor/core';

const { $firestore } = useNuxtApp();
const { user } = useAuth();
const { showToast } = useToast();
const selectedLocation = useState('selectedLocation');
const radius = useState('radius', () => 200);
const { cleanup } = useChats();
const { setLocale } = useI18n();

const router = useRouter();

onMounted(() => {
  // Only run in client-side mobile environment
  if (import.meta.client && Capacitor?.isNativePlatform()) {
    // Handle deep links when app is already running
    CapApp.addListener('appUrlOpen', (data) => {
      handleDeepLink(data.url);
    });

    // Check if app was launched via deep link
    CapApp.getLaunchUrl().then((result) => {
      if (result && result.url) {
        handleDeepLink(result.url);
      }
    });
  }
});

// Handle the deep link URL
const handleDeepLink = (url) => {
  try {
    // Parse the URL
    const urlObj = new URL(url);

    // Get the path (remove domain)
    // let path = urlObj.pathname;

    // Extract Firebase auth parameters (oobCode, mode, etc.)
    const params = new URLSearchParams(urlObj.search);
    const oobCode = params.get('oobCode');
    const mode = params.get('mode');

    if (oobCode && mode) {
      // Redirect to auth-action with the same parameters
      router.push({
        path: '/auth-action',
        query: {
          oobCode,
          mode,
        },
      });
    }
  } catch (e) {
    messageLogger('Error handling deep link:', e);
  }
};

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
      if (userData.locale) {
        setLocale(userData.locale);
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

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const addWelcomeOffers = async () => {
  try {
    // Process in smaller batches to avoid Firestore limits
    const batchSize = 20;

    for (let i = 0; i < welcomeCards.length; i += batchSize) {
      const batch = writeBatch($firestore);
      const end = Math.min(i + batchSize, welcomeCards.length);

      for (let j = i; j < end; j++) {
        const offer = welcomeCards[j];
        const newDocRef = doc(collection($firestore, 'offers'));
        batch.set(newDocRef, offer);
      }

      await batch.commit();
    }
  } catch (error) {
    messageLogger('Error adding welcome offers:', error);
  }
};

// Uncomment the next line to run the function once
// addWelcomeOffers();
</script>
