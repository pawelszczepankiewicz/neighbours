<!-- components/neighbors/Sort.vue -->
<template>
  <div class="neighbors-sort">
    <div class="sort-dropdown">
      <button class="sort-button" @click="isDropdownOpen = !isDropdownOpen">
        <span class="fa-solid fa-sort"></span>
        <span>{{ currentSortLabel }}</span>
      </button>

      <div
        v-if="isDropdownOpen"
        class="sort-options"
        @mouseleave="isDropdownOpen = false"
      >
        <div
          v-for="option in sortOptions"
          :key="option.value"
          class="sort-option"
          @click="selectSortOption(option)"
        >
          <span class="option-icon" :class="option.icon"></span>
          {{ option.label }}
          <span v-if="currentSort === option.value" class="sort-direction">
            <i
              class="fa-solid"
              :class="isAscending ? 'fa-arrow-up' : 'fa-arrow-down'"
            ></i>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(['sort']);
const { t } = useI18n();

const isDropdownOpen = ref(false);
const currentSort = ref('distance');
const isAscending = ref(true);

const sortOptions = [
  {
    value: 'distance',
    label: t('sort.distance'),
    icon: 'fa-solid fa-map-marker-alt',
    sort: (a, b) => a.distance - b.distance,
  },
  {
    value: 'timeLeft',
    label: t('sort.timeLeft'),
    icon: 'fa-solid fa-clock',
    sort: (a, b) => {
      const timeLeftA = a.date
        ? new Date(a.date).getTime() - Date.now()
        : Infinity;
      const timeLeftB = b.date
        ? new Date(b.date).getTime() - Date.now()
        : Infinity;
      return timeLeftA - timeLeftB;
    },
  },
  {
    value: 'userScore',
    label: t('sort.userScore'),
    icon: 'fa-solid fa-star',
    sort: (a, b) => {
      const scoreA = a.userProfile?.ratings
        ? a.userProfile.ratings.reduce((sum, r) => sum + r.rating, 0) /
          a.userProfile.ratings.length
        : 0;
      const scoreB = b.userProfile?.ratings
        ? b.userProfile.ratings.reduce((sum, r) => sum + r.rating, 0) /
          b.userProfile.ratings.length
        : 0;
      return scoreA - scoreB;
    },
  },
  {
    value: 'duration',
    label: t('sort.duration'),
    icon: 'fa-solid fa-hourglass-half',
    sort: (a, b) => a.duration - b.duration,
  },
];

const currentSortLabel = computed(() => {
  const option = sortOptions.find((opt) => opt.value === currentSort.value);
  return option ? option.label : t('sort.default');
});

const selectSortOption = (option) => {
  if (currentSort.value === option.value) {
    // If clicking the same sort option, toggle ascending/descending
    isAscending.value = !isAscending.value;
  } else {
    // If selecting a new sort option, reset to ascending
    currentSort.value = option.value;
    isAscending.value = true;
  }

  // Find the selected sorting option
  const selectedOption = sortOptions.find(
    (opt) => opt.value === currentSort.value
  );

  // Emit the sort function and direction
  emit('sort', (a, b) => {
    const sortResult = selectedOption.sort(a, b);
    return isAscending.value ? sortResult : -sortResult;
  });

  // Close dropdown
  isDropdownOpen.value = false;
};
</script>

<style lang="scss" scoped>
.neighbors-sort {
  position: relative;
  width: 100%;
}

.sort-button {
  color: var(--color-black);
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: var(--color-gray-light);
  border: none;
  border-radius: 10px;
  padding: 8px 12px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #f0f0f0;
  }

  span {
    display: flex;
    align-items: center;
    gap: 6px;
  }
}

.sort-options {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background-color: white;
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  z-index: 10;
  margin-top: 5px;
}

.sort-option {
  display: flex;
  align-items: center;
  padding: 10px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: var(--color-gray-light);
  }

  span:first-child {
    color: var(--color-gray);
    margin-right: 8px;
  }
}

.sort-direction {
  margin-left: auto;
  color: var(--color-blue);
}

.option-icon {
  min-width: 20px;
}
</style>
