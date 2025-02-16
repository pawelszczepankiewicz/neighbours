<template>
  <div class="search-container">
    <div class="search-input-wrapper">
      <input
        v-model="searchQuery"
        type="text"
        class="search-input"
        placeholder="Search in offers..."
        @input="handleSearch"
      />
      <span v-if="searchQuery" class="clear-search" @click="clearSearch">
        ✕
      </span>
      <span class="search-icon">
        <i class="fa-solid fa-magnifying-glass"></i>
      </span>
    </div>
  </div>
</template>

<script lang="ts" setup>
const searchQuery = ref('');
const emit = defineEmits(['search']);

// Debounced search function to prevent too many emissions
const debouncedSearch = (() => {
  let timeoutId: number | null = null;
  return (query: string) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = window.setTimeout(() => {
      emit('search', query);
    }, 300);
  };
})();

const handleSearch = () => {
  debouncedSearch(searchQuery.value);
};

const clearSearch = () => {
  searchQuery.value = '';
  emit('search', '');
};
</script>

<style lang="scss" scoped>
.search-container {
  width: 100%;
}

.search-input-wrapper {
  position: relative;
  width: 100%;
}

.search-input {
  width: 100%;
  padding: 0.75rem 2.5rem;
  border: 1px solid var(--color-gray-light);
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background-color: var(--color-white);

  &:focus {
    outline: none;
    border-color: var(--color-blue);
    box-shadow: 0 0 0 2px var(--color-blue-light);
  }

  &::placeholder {
    color: var(--color-gray);
  }
}

.search-icon {
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-gray);
}

.clear-search {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  color: var(--color-gray);
  padding: 0.25rem;
  font-size: 0.875rem;

  &:hover {
    color: var(--color-black);
  }
}
</style>
