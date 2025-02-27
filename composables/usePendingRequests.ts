// composables/usePendingRequests.ts
import { collection, query, where, onSnapshot } from 'firebase/firestore';

export const usePendingRequests = () => {
  const pendingRequestsCount = useState<number>(
    'pendingRequestsCount',
    () => 0
  );
  const isLoading = ref(false);
  const { $firestore } = useNuxtApp();
  const { user } = useAuth();

  let unsubscribe: (() => void) | null = null;

  const initializePendingRequestsListener = () => {
    if (!user.value?.uid || unsubscribe) return;

    isLoading.value = true;

    // Create a query for offers where current user is the owner
    const offersRef = collection($firestore, 'offers');
    const q = query(
      offersRef,
      where('userId', '==', user.value.uid),
      where('archived', '!=', true)
    );

    // Set up a real-time listener
    unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        let count = 0;

        // Count all pending (not accepted) requests across all user's offers
        // Skip offers with status "finished"
        snapshot.docs.forEach((doc) => {
          const offerData = doc.data();

          // Skip counting if the offer is finished
          if (offerData.status === 'finished') {
            return;
          }

          const pendingRequests =
            offerData.requests?.filter((request) => !request.accepted) || [];

          count += pendingRequests.length;
        });

        pendingRequestsCount.value = count;
        isLoading.value = false;
      },
      (error) => {
        console.error('Error fetching pending requests:', error);
        isLoading.value = false;
      }
    );
  };

  // Cleanup function
  const cleanup = () => {
    if (unsubscribe) {
      unsubscribe();
      unsubscribe = null;
    }
  };

  // Start listening when the user is authenticated
  watchEffect(() => {
    if (user.value?.uid) {
      initializePendingRequestsListener();
    } else {
      pendingRequestsCount.value = 0;
    }
  });

  // Clean up when the component is unmounted
  onUnmounted(cleanup);

  return {
    pendingRequestsCount,
    isLoading,
    cleanup,
  };
};
