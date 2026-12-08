<template>
  <div class="location-autocomplete">
    <div class="location-wrapper">
      <input
        ref="neighborsSearch"
        v-model="query"
        :placeholder="$t('location.search')"
        type="text"
        class="location-input"
        @input="fetchLocations"
      />
      <span v-if="query" class="clear-input-icon" @click="clearInput">
        <i class="fa-solid fa-times"></i>
      </span>
      <span
        class="location-input-icon"
        :class="[
          isLoading ? 'fa-solid fa-circle-notch fa-spin' : 'fa-solid fa-search',
        ]"
      ></span>
    </div>

    <ul v-if="suggestions.length" class="location-suggestions">
      <li
        v-for="(location, index) in suggestions"
        :key="location.place_id + index"
        @click="selectLocation(location)"
      >
        <span class="fa-solid fa-location-dot fa-s"></span>
        <span>{{ location.display_name }}</span>
      </li>
    </ul>
    <p>{{ error }}</p>
  </div>
</template>

<script setup>
import axios from 'axios';
const apiKey = useRuntimeConfig().public.locationIqToken;

const props = defineProps({
  defaultLocation: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits({
  'update:selectedLocation': (location) => location,
});

const query = ref('');
const suggestions = ref([]);
const error = ref('');
const isLoading = ref(false);

watch(
  () => props.defaultLocation,
  (newLocation, oldLocation) => {
    if (newLocation && !oldLocation) {
      query.value = newLocation.display_name;
    }
  }
);

const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

const clearInput = () => {
  query.value = '';
};

const fetchLocations = debounce(async () => {
  if (query.value.length < 3) {
    suggestions.value = [];
    return;
  }

  isLoading.value = true;
  try {
    const response = await axios.get(
      'https://eu1.locationiq.com/v1/autocomplete',
      {
        params: {
          key: apiKey,
          q: query.value,
          format: 'json',
          limit: 5,
        },
      }
    );

    suggestions.value = response.data;
  } catch (error) {
    error.value = error.message;
    suggestions.value = [];
  } finally {
    isLoading.value = false;
  }
}, 300);

// Select a location
const selectLocation = (location) => {
  emit('update:selectedLocation', location);
  query.value = location.display_name;
  suggestions.value = [];
};
</script>

<style lang="scss" scoped>
.location-autocomplete {
  position: relative;
  width: 100%;
  box-sizing: border-box;
}

.location-wrapper {
  position: relative;
}

.clear-input-icon {
  position: absolute;
  right: 40px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-gray);
  cursor: pointer;
  transition: color 0.2s ease;
  background-color: var(--color-white);
  padding: 10px;
}

.location-input {
  box-sizing: border-box;
  width: 100%;
  padding: 10px;
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;
  text-overflow: ellipsis;
}

.location-input-icon {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-gray);
  background-color: var(--color-white);
  padding: 10px;
  transition: color 0.2s ease;

  &.fa-spin {
    color: var(--color-blue);
    top: 33%;
  }
}

.location-suggestions {
  position: absolute;
  top: 42px;
  left: 0;
  list-style: none;
  padding: 0;
  margin: 0;
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;
  max-height: 150px;
  overflow-y: auto;
  background-color: white;
  z-index: 1;

  li {
    font-size: 14px;
    padding: 5px 0;
    display: flex;
    gap: 10px;
    align-items: center;
    padding: 10px;

    &:not(:first-child) {
      border-top: 1px solid var(--color-gray-light);
    }
  }
}
</style>
