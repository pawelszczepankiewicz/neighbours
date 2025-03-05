<template>
  <div class="map-container">
    <div v-if="isLoading" class="map-loading">
      <span class="loading-icon fa-solid fa-circle-notch fa-spin"></span>
      {{ $t('common.loading') }}
    </div>
    <div v-else class="map-image-container">
      <img
        :src="mapImageUrl"
        alt="Approximate location map"
        class="map-image"
        :class="{ 'map-loaded': mapLoaded }"
        @load="mapLoaded = true"
      />
      <div class="map-overlay">
        <div class="privacy-note">
          <span class="fa-solid fa-map-pin"></span>
          {{ distanceText }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig();

const props = defineProps({
  card: {
    type: Object,
    required: true,
  },
});

const isLoading = ref(true);
const mapLoaded = ref(false);
const hasError = ref(false);

// LocationIQ API token from runtime config
const locationIqToken = config.public.locationIqToken;

// Add a small random offset to the coordinates for privacy
const getApproximateCoordinates = () => {
  if (!props.card.location?.lat || !props.card.location?.lon) {
    return { lat: 0, lon: 0 };
  }

  // Create a consistent but random offset based on the offer ID
  // This ensures the same offer always shows the same approximate location
  const seedValue =
    props.card.id
      ?.split('')
      .reduce((acc, char) => acc + char.charCodeAt(0), 0) || 0;

  // Random function that's consistent for the same seed
  const seededRandom = (index = 0) => {
    const x = Math.sin(seedValue + index) * 10000;
    return x - Math.floor(x);
  };

  // Create offset between -0.01 and 0.01 degrees (roughly 1km or less)
  const latOffset = seededRandom(1) * 0.02 - 0.01;
  const lonOffset = seededRandom(2) * 0.02 - 0.01;

  // Apply offset to coordinates
  const approximateLat = Number(props.card.location.lat) + latOffset;
  const approximateLon = Number(props.card.location.lon) + lonOffset;

  return {
    lat: approximateLat.toFixed(3), // Reduce precision for privacy
    lon: approximateLon.toFixed(3),
  };
};

// Calculate the map zoom level based on distance
const mapZoom = computed(() => {
  if (!props.card.distance) return 13; // Default zoom

  // Adjust zoom based on distance
  if (props.card.distance < 2) return 14;
  if (props.card.distance < 5) return 13;
  if (props.card.distance < 10) return 12;
  if (props.card.distance < 25) return 11;
  return 10;
});

// Build the static map URL with the approximate coordinates
const mapImageUrl = computed(() => {
  const coords = getApproximateCoordinates();

  if ((coords.lat === 0 && coords.lon === 0) || hasError.value) {
    return ''; // Don't attempt to load map if no coordinates
  }

  // LocationIQ static map API
  // Documentation: https://locationiq.com/docs#static-maps
  return (
    `https://maps.locationiq.com/v3/staticmap?key=${locationIqToken}` +
    `&center=${coords.lat},${coords.lon}` +
    `&zoom=${mapZoom.value}` +
    `&size=600x300` +
    `&format=png` +
    `&markers=icon:large-blue-circle|${coords.lat},${coords.lon}`
  );
});

// Display approximate distance
const distanceText = computed(() => {
  if (!props.card.distance) {
    return '';
  }

  if (props.card.distance < 1) {
    return '< 1 km';
  }

  return `~${props.card.distance.toFixed(1)} km`;
});

// Load map on component mount
onMounted(() => {
  // Fail gracefully if LocationIQ token is missing
  if (!locationIqToken) {
    hasError.value = true;
    isLoading.value = false;
    messageLogger('LocationIQ token missing');
    return;
  }

  // Set loading to false regardless - image onload will handle success
  setTimeout(() => {
    isLoading.value = false;
  }, 500);
});
</script>

<style lang="scss" scoped>
.map-container {
  width: 100%;
  height: 150px;
  border-radius: 5px;
  overflow: hidden;
  margin: 0;
  position: relative;
  background-color: var(--color-gray-light);
  border: 1px solid var(--color-gray-light);
}

.map-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--color-gray);

  .loading-icon {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
  }
}

.map-image-container {
  width: 100%;
  height: 100%;
  position: relative;
}

.map-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.3s ease;
  opacity: 0;

  &.map-loaded {
    opacity: 1;
  }
}

.map-overlay {
  position: absolute;
  bottom: 10px;
  right: 10px;

  .privacy-note {
    background-color: rgba(255, 255, 255, 0.8);
    padding: 5px 10px;
    border-radius: 15px;
    font-size: 0.75rem;
    display: flex;
    align-items: center;
    gap: 5px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

    .fa-map-pin {
      color: var(--color-blue);
    }
  }
}
</style>
