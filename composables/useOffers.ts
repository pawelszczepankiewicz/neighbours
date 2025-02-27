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
  limitCount = 1000,
  lastDoc = null
) => {
  const { minLat, maxLat } = calculateBoundingBox(
    Number(centerLat),
    Number(centerLon),
    radiusKm
  );

  const offersRef = collection(db, 'offers');

  let baseQuery;
  if (radiusKm === Infinity) {
    baseQuery = query(
      offersRef,
      where('archived', '!=', true),
      where('status', '==', 'open'),
      orderBy('archived'),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
  } else {
    baseQuery = query(
      offersRef,
      where('archived', '!=', true),
      where('status', '==', 'open'),
      where('location.lat', '>=', minLat.toString()),
      where('location.lat', '<=', maxLat.toString()),
      orderBy('archived'),
      orderBy('location.lat'),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
  }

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

    if (radiusKm === Infinity || distance <= radiusKm) {
      offers.push({
        id: doc.id,
        ...data,
        distance,
      });
    }
  });

  offers.sort((a, b) => a.distance - b.distance);

  return {
    offers,
    lastVisible: snapshot.docs[snapshot.docs.length - 1],
    hasMore: snapshot.docs.length === limitCount,
  };
};

export const useOffers = () => {
  const { $firestore } = useNuxtApp();
  const offers = ref([]);
  const loading = ref(false);
  const hasMore = ref(true);
  const lastVisibleDoc = ref(null);

  const fetchInitialOffers = async (userLat, userLon, radiusKm) => {
    loading.value = true;
    try {
      const result = await fetchNearbyOffers(
        $firestore,
        userLat,
        userLon,
        radiusKm
      );

      offers.value = result.offers;
      lastVisibleDoc.value = result.lastVisible;
      hasMore.value = result.hasMore;
    } catch (error) {
      console.error('Error fetching offers:', error);
    }
    loading.value = false;
  };

  const handleLoadMore = async () => {
    if (!lastVisibleDoc.value || !hasMore.value || loading.value) return;

    loading.value = true;
    try {
      const result = await fetchNearbyOffers(
        $firestore,
        offers.value[0]?.location?.lat,
        offers.value[0]?.location?.lon,
        200,
        5,
        lastVisibleDoc.value
      );

      if (result && result.offers.length > 0) {
        offers.value = [...offers.value, ...result.offers];
        lastVisibleDoc.value = result.lastVisible;
        hasMore.value = result.hasMore;
      } else {
        hasMore.value = false;
      }
    } catch (error) {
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
