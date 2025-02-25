<template>
  <div class="categories-filter">
    <button
      class="category-btn"
      :class="{ active: !modelValue }"
      @click="$emit('update:modelValue', null)"
    >
      {{ $t('categories.all') }}
    </button>
    <button
      v-for="category in categories"
      :key="category"
      class="category-btn"
      :class="{ active: modelValue === category }"
      @click="$emit('update:modelValue', category)"
    >
      {{ $t(`categories.${category}`) }}
    </button>
  </div>
</template>

<script lang="ts" setup>
defineProps({
  modelValue: {
    type: String,
    default: null,
  },
  categories: {
    type: Array as PropType<string[]>,
    required: true,
  },
});

defineEmits(['update:modelValue']);
</script>

<style lang="scss" scoped>
.categories-filter {
  display: flex;
  gap: 8px;
  padding: 0 4px 0 4px;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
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
  width: auto;
  transition: all 0.2s ease;

  &:hover {
    background-color: var(--color-blue-light);
    color: var(--color-blue);
  }

  &.active {
    background-color: var(--color-blue);
    color: var(--color-white);
  }
}
</style>
