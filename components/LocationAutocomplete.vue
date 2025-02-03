<template>
  <div class="location-autocomplete">
    <input
      v-model="query"
      placeholder="Search for a location"
      type="text"
      class="location-input"
      @input="fetchLocations"
    />

    <ul v-if="suggestions.length" class="location-suggestions">
      <li
        v-for="location in suggestions"
        :key="location.place_id"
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

// Define the component's props
const apiKey = 'pk.4e9688547ebabb7adfa5d71d088e4c7f';

const selectedLocation = useState('selectedLocation');

// Reactive state
const query = ref('');
const suggestions = ref([]);
const error = ref('');

// Debounce function to limit API calls
const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

// Fetch locations from LocationIQ
const fetchLocations = debounce(async () => {
  // Only search if query is at least 3 characters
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
  selectedLocation.value = location;
  query.value = location.display_name;
  suggestions.value = [];
};
</script>

<style lang="scss" scoped>
.location-autocomplete {
  position: relative;
  margin-bottom: 20px;
}

.location-input {
  box-sizing: border-box;
  width: 100%;
  padding: 10px;
  border: 1px solid var(--color-gray-light);
  border-radius: 5px;
  text-overflow: ellipsis;
}

.location-suggestions {
  position: absolute;
  top: 35px;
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
