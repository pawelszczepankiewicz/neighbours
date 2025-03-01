// composables/useFavorites.ts
import { collection, doc, query, where, onSnapshot } from 'firebase/firestore';

export const useFavorites = () => {
  const myFavourites = useState('myFavourites', () => []);
  const loading = ref(false);
  const { user } = useAuth();
  const { $firestore } = useNuxtApp();

  let userUnsubscribe = null;
  let offersUnsubscribe = null;

  watchEffect((onInvalidate) => {
    if (user.value?.uid) {
      loading.value = true;
      const usersRef = doc($firestore, 'users', user.value.uid);
      const offersRef = collection($firestore, 'offers');

      userUnsubscribe = onSnapshot(usersRef, async (userDoc) => {
        const userData = userDoc.data();
        const favoriteIds = userData?.favorites || [];

        if (favoriteIds.length > 0) {
          if (offersUnsubscribe) {
            offersUnsubscribe();
          }

          offersUnsubscribe = onSnapshot(
            query(offersRef, where('__name__', 'in', favoriteIds)),
            (snapshot) => {
              myFavourites.value = snapshot.docs
                .filter(
                  (doc) =>
                    !doc.data().archived && doc.data().status !== 'finished'
                ) // Filter out archived offers in memory
                .map((doc) => ({
                  ...doc.data(),
                  id: doc.id,
                  isFavorite: favoriteIds.includes(doc.id),
                }));
              loading.value = false;
            },
            (error) => {
              // eslint-disable-next-line no-console
              console.error('Error fetching offers:', error);
              loading.value = false;
            }
          );
        } else {
          myFavourites.value = [];
          loading.value = false;
        }
      });
    }

    onInvalidate(() => {
      if (userUnsubscribe) userUnsubscribe();
      if (offersUnsubscribe) offersUnsubscribe();
    });
  });

  return {
    myFavourites,
    loading,
  };
};
