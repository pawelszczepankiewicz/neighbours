<template>
  <div class="location-autocomplete">
    <div class="location-wrapper">
      <input
        v-model="query"
        placeholder="Search for a location"
        type="text"
        class="location-input"
        @input="fetchLocations"
      />
      <span class="fa-solid fa-search location-input-icon"></span>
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
const apiKey = 'pk.4e9688547ebabb7adfa5d71d088e4c7f';

const emit = defineEmits({
  'update:selectedLocation': (location) => location,
});

const query = ref('');
const suggestions = ref([]);
const error = ref('');

const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

const fetchLocations = debounce(async () => {
  if (query.value.length < 3) {
    suggestions.value = [];
    return;
  }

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

.location-input {
  box-sizing: border-box;
  width: 100%;
  padding: 10px;
  border: 1px solid var(--color-gray-light);
  border-radius: 5px;
  text-overflow: ellipsis;

  &-icon {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
  }
}

.location-suggestions {
  position: absolute;
  top: 38px;
  left: 0;
  list-style: none;
  padding: 0;
  margin: 0;
  border: 1px solid var(--color-gray-light);
  border-radius: 5px;
  max-height: 150px;
  overflow-y: auto;
  background-color: white;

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
