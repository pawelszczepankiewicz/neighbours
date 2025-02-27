<!-- components/neighbors/Categories.vue -->
<template>
  <div class="categories-filter-container">
    <button class="filter-toggle-btn" @click="isFiltersModalOpen = true">
      <span class="fa-solid fa-filter"></span>
      <span v-if="activeFiltersCount > 0" class="filter-count">
        {{ activeFiltersCount }}
      </span>
    </button>

    <BaseModal
      v-model="isFiltersModalOpen"
      :title="$t('filters.title')"
      set-yinset-auto
      max-height="80vh"
    >
      <div class="filters-modal-content">
        <div class="categories-container">
          <div class="categories-flex">
            <button
              v-for="category in categories"
              :key="category.key"
              class="category-flex-btn"
              :class="{ active: selectedCategory === category.key }"
              @click="selectCategory(category.key)"
            >
              <span :class="category.icon"></span>
              <span class="category-name">{{ category.value }}</span>
            </button>
          </div>
        </div>

        <div class="filter-section">
          <h3>{{ $t('filters.myOffers.title') }}</h3>
          <div class="toggle-switch">
            <input id="hide-my-offers" v-model="hideMyOffers" type="checkbox" />
            <label for="hide-my-offers">
              {{ $t('filters.myOffers.label') }}
            </label>
          </div>
        </div>

        <div class="filter-actions">
          <button class="reset-btn" @click="resetFilters">
            {{ $t('filters.reset') }}
          </button>
          <button class="apply-btn" @click="applyFilters">
            {{ $t('filters.apply') }}
          </button>
        </div>
      </div>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const props = defineProps({
  modelValue: {
    type: String,
    default: null,
  },
  categories: {
    type: Array as PropType<
      Array<{ key: string; value: string; icon: string }>
    >,
    required: true,
  },
});

const emit = defineEmits(['update:modelValue', 'filter']);

const { user } = useAuth();

const isFiltersModalOpen = ref(false);
const selectedCategory = ref(props.modelValue);
const hideMyOffers = ref(false);

const activeFiltersCount = computed(() => {
  let count = 0;
  if (selectedCategory.value) count++;
  if (hideMyOffers.value) count++;
  return count;
});

const selectCategory = (category: string) => {
  selectedCategory.value =
    category === selectedCategory.value ? null : category;
};

const resetFilters = () => {
  selectedCategory.value = null;
  hideMyOffers.value = false;
};

const applyFilters = () => {
  // Emit category selection
  emit('update:modelValue', selectedCategory.value);

  // Emit additional filters
  emit('filter', {
    category: selectedCategory.value,
    hideMyOffers: hideMyOffers.value && user.value?.uid,
  });

  // Close modal
  isFiltersModalOpen.value = false;
};
</script>

<style lang="scss" scoped>
.categories-filter-container {
  position: relative;
  display: inline-block;
}

.filter-toggle-btn {
  color: var(--color-black);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-gray-light);
  border-radius: 10px;
  padding: 8px;
  width: auto;
  min-width: 44px;
  height: 34px;

  .filter-count {
    position: absolute;
    top: -5px;
    right: -5px;
    background-color: var(--color-red);
    color: var(--color-white);
    border-radius: 50%;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
  }

  &:hover {
    background-color: var(--color-gray);
  }
}

.category-btn {
  white-space: nowrap;
  padding: 8px 16px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  background-color: var(--color-gray-light);
  color: var(--color-black);
  transition: all 0.2s ease;
  width: auto;

  &:hover {
    background-color: var(--color-blue-light);
    color: var(--color-blue);
  }

  &.active {
    background-color: var(--color-blue);
    color: var(--color-white);
  }
}

// Filters Modal Styles
.filters-modal-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.categories-container {
  max-height: 300px;
  overflow-y: auto;
  padding-right: 5px;

  // Custom scrollbar styling
  scrollbar-width: thin;
  scrollbar-color: var(--color-gray-light) transparent;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background-color: var(--color-gray-light);
    border-radius: 3px;
  }
}

.categories-flex {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.category-flex-btn {
  color: var(--color-black);
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;
  background-color: transparent;
  transition: all 0.2s ease;
  text-align: left;
  width: 100%;

  span:first-child {
    font-size: 18px;
    color: var(--color-gray);
    width: 24px;
    text-align: center;
  }

  .category-name {
    flex-grow: 1;
  }

  &:hover {
    background-color: var(--color-gray-light);
  }

  &.active {
    background-color: var(--color-blue);
    color: var(--color-white);
    border-color: var(--color-blue);

    span:first-child {
      color: var(--color-white);
    }
  }
}

.filter-section {
  h3 {
    margin-bottom: 10px;
    font-size: 16px;
    color: var(--color-gray);
  }
}

.toggle-switch {
  display: flex;
  align-items: center;
  gap: 10px;

  input[type='checkbox'] {
    appearance: none;
    width: 44px;
    height: 26px;
    background-color: var(--color-gray-light);
    border-radius: 24px;
    position: relative;
    padding: 0;
    cursor: pointer;
    transition: background-color 0.2s ease;

    &:checked {
      background-color: var(--color-blue);
    }

    &::before {
      content: '';
      position: absolute;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background-color: var(--color-white);
      top: 2px;
      left: 2px;
      transition: transform 0.2s ease;
    }

    &:checked::before {
      transform: translateX(20px);
    }
  }

  label {
    font-size: 16px;
    color: var(--color-black);
  }
}

.filter-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
  gap: 10px;

  .reset-btn,
  .apply-btn {
    width: auto;
    padding: 8px 16px;
    border-radius: 10px;
    font-weight: 600;
    transition: all 0.2s ease;
  }

  .reset-btn {
    background-color: var(--color-gray-light);
    color: var(--color-gray);

    &:hover {
      background-color: var(--color-gray);
      color: var(--color-black);
    }
  }

  .apply-btn {
    background-color: var(--color-blue);
    color: var(--color-white);

    &:hover {
      opacity: 0.9;
    }
  }
}
</style>
