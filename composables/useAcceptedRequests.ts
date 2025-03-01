// composables/useAcceptedRequests.ts
import { collection, query, where, onSnapshot } from 'firebase/firestore';

export const useAcceptedRequests = () => {
  const acceptedRequestsCount = useState<number>(
    'acceptedRequestsCount',
    () => 0
  );
  const acceptedRequests = useState('acceptedRequests', () => []);
  const isLoading = ref(true);
  const { $firestore } = useNuxtApp();
  const { user } = useAuth();

  let unsubscribe: (() => void) | null = null;

  // Function to setup real-time listener for accepted requests
  const initializeAcceptedRequestsListener = () => {
    if (!user.value?.uid || unsubscribe) return;

    isLoading.value = true;

    // Create a query for all offers (we'll filter for acceptance in the handler)
    const offersRef = collection($firestore, 'offers');
    const q = query(
      offersRef,
      where('archived', '!=', true) // Only get active offers
    );

    // Set up a real-time listener
    unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        let count = 0;
        const requests = [];

        // Process each offer document
        snapshot.docs.forEach((doc) => {
          const offerData = doc.data();
          const offerId = doc.id;

          // Skip if the offer is finished
          if (offerData.status === 'finished') {
            return;
          }

          // Find requests from the current user that have been accepted
          const userAcceptedRequests =
            offerData.requests?.filter(
              (request) =>
                request.userId === user.value?.uid && request.accepted === true
            ) || [];

          count += userAcceptedRequests.length;

          // Add offer details to each request for notifications
          userAcceptedRequests.forEach((request) => {
            requests.push({
              ...request,
              offerId,
              offerTitle: offerData.title || '',
              acceptedAt: request.acceptedAt || Date.now(),
              // Add any other useful offer details
              offerOwnerId: offerData.userId,
              offerCategory: offerData.category,
              offerLocation: offerData.location,
            });
          });
        });

        acceptedRequestsCount.value = count;
        acceptedRequests.value = requests;
        isLoading.value = false;
      },
      (error) => {
        messageLogger('Error in accepted requests listener:', error);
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

  // Start listening when user is authenticated
  watchEffect(() => {
    if (user.value?.uid) {
      initializeAcceptedRequestsListener();
    } else {
      acceptedRequestsCount.value = 0;
      acceptedRequests.value = [];
      cleanup();
    }
  });

  // Clean up when component is unmounted
  onUnmounted(cleanup);

  return {
    acceptedRequestsCount,
    acceptedRequests,
    isLoading,
    cleanup,
  };
};
