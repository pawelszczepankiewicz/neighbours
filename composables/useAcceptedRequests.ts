// composables/useAcceptedRequests.ts
import { collection, getDocs } from 'firebase/firestore';

export const useAcceptedRequests = () => {
  const acceptedRequestsCount = useState<number>(
    'acceptedRequestsCount',
    () => 0
  );
  const isLoading = ref(false);
  const { $firestore } = useNuxtApp();
  const { user } = useAuth();

  // Function to fetch and count the user's accepted requests
  const fetchAcceptedRequests = async () => {
    if (!user.value?.uid) {
      acceptedRequestsCount.value = 0;
      return;
    }

    isLoading.value = true;
    try {
      // Query all offers
      const offersRef = collection($firestore, 'offers');
      const querySnapshot = await getDocs(offersRef);

      let count = 0;

      // Check each offer for requests by the current user
      querySnapshot.forEach((doc) => {
        const offerData = doc.data();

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
      });

      acceptedRequestsCount.value = count;
    } catch (error) {
      console.error('Error fetching accepted requests:', error);
    } finally {
      isLoading.value = false;
    }
  };

  // Set up listener for auth state changes
  watchEffect(() => {
    if (user.value?.uid) {
      fetchAcceptedRequests();
    } else {
      acceptedRequestsCount.value = 0;
    }
  });

  // Provide method to manually refresh the count
  const refreshCount = () => {
    fetchAcceptedRequests();
  };

  return {
    acceptedRequestsCount,
    isLoading,
    refreshCount,
  };
};
