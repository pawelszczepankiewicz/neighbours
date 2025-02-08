import {
  collection,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  getDocs,
} from 'firebase/firestore';

const calculateBoundingBox = (centerLat, centerLon, radiusKm) => {
  const kmInLongitudeDegree = 111.32 * Math.cos((centerLat * Math.PI) / 180);
  const deltaLat = radiusKm / 111.1;
  const deltaLon = radiusKm / kmInLongitudeDegree;

  return {
    minLat: centerLat - deltaLat,
    maxLat: centerLat + deltaLat,
    minLon: centerLon - deltaLon,
    maxLon: centerLon + deltaLon,
  };
};

const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const fetchNearbyOffers = async (
  db,
  centerLat,
  centerLon,
  radiusKm,
  limitCount = 10,
  lastDoc = null
) => {
  const { minLat, maxLat, minLon, maxLon } = calculateBoundingBox(
    Number(centerLat),
    Number(centerLon),
    radiusKm
  );

  const offersRef = collection(db, 'offers');

  // For "Whole world" case, skip location filtering
  let baseQuery =
    radiusKm === Infinity
      ? query(offersRef, limit(limitCount))
      : query(
          offersRef,
          where('location.lat', '>=', minLat.toString()),
          where('location.lat', '<=', maxLat.toString()),
          orderBy('location.lat'),
          orderBy('location.lon'),
          limit(limitCount * 2) // Increase limit to account for distance filtering
        );

  if (lastDoc) {
    baseQuery = query(baseQuery, startAfter(lastDoc));
  }

  const snapshot = await getDocs(baseQuery);

  const offers = [];
  snapshot.forEach((doc) => {
    const data = doc.data();
    const lon = Number(data.location.lon);
    const lat = Number(data.location.lat);

    const distance = calculateDistance(
      Number(centerLat),
      Number(centerLon),
      lat,
      lon
    );

    // Include all offers for "Whole world" or those within radius
    if (
      radiusKm === Infinity ||
      (lon >= minLon && lon <= maxLon && distance <= radiusKm)
    ) {
      offers.push({
        id: doc.id,
        ...data,
        distance,
      });
    }
  });

  // Sort by distance
  offers.sort((a, b) => a.distance - b.distance);

  // Limit to requested count
  const limitedOffers = offers.slice(0, limitCount);
  const lastVisible = snapshot.docs.find(
    (doc) => doc.id === limitedOffers[limitedOffers.length - 1]?.id
  );

  return {
    offers: limitedOffers,
    lastVisible,
    hasMore: snapshot.docs.length === limitCount * 2,
  };
};

export const useOffers = () => {
  const { $firestore } = useNuxtApp();
  const offers = ref([]);
  const loading = ref(false);
  const hasMore = ref(true);
  let loadMoreFn = null;

  const loadOffers = async (userLat, userLon, radiusKm = 10) => {
    const LIMIT = 10;

    const result = await fetchNearbyOffers(
      $firestore,
      userLat,
      userLon,
      radiusKm,
      LIMIT
    );

    const loadMore = async () => {
      if (result.lastVisible) {
        return await fetchNearbyOffers(
          $firestore,
          userLat,
          userLon,
          radiusKm,
          LIMIT,
          result.lastVisible
        );
      }
      return null;
    };

    return {
      initialOffers: result.offers,
      loadMore,
      hasMore: result.hasMore,
    };
  };

  const fetchInitialOffers = async (userLat, userLon, radiusKm) => {
    loading.value = true;
    try {
      const {
        initialOffers,
        loadMore,
        hasMore: hasMoreOffers,
      } = await loadOffers(userLat, userLon, radiusKm);

      offers.value = initialOffers;
      loadMoreFn = loadMore;
      hasMore.value = hasMoreOffers;
    } catch (error) {
      console.error('Error fetching offers:', error);
    }
    loading.value = false;
  };

  const handleLoadMore = async () => {
    if (!loadMoreFn) return;

    loading.value = true;
    try {
      const result = await loadMoreFn();
      if (result) {
        offers.value = [...offers.value, ...result.offers];
        hasMore.value = result.hasMore;
      }
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Error loading more offers:', error);
    }
    loading.value = false;
  };

  return {
    offers,
    loading,
    hasMore,
    fetchInitialOffers,
    handleLoadMore,
  };
};
