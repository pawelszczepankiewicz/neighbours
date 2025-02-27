<!-- components/NoResults.vue -->
<template>
  <div class="no-results-container">
    <div class="no-results-content">
      <i :class="iconClass" class="no-results-icon"></i>
      <h3 class="no-results-title">{{ title }}</h3>
      <p v-if="description" class="no-results-description">{{ description }}</p>
      <slot name="action"></slot>
    </div>
  </div>
</template>

<script setup>
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = defineProps({
  title: {
    type: String,
    default: 'No results found',
  },
  description: {
    type: String,
    default: '',
  },
  iconClass: {
    type: String,
    default: 'fa-solid fa-magnifying-glass',
  },
});
</script>

<style lang="scss" scoped>
.no-results-container {
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 1rem;
  text-align: center;
  height: 60vh;
}

.no-results-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  max-width: 400px;
}

.no-results-icon {
  font-size: 4rem;
  color: var(--color-gray);
  margin-bottom: 1rem;
  opacity: 0.6;
}

.no-results-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-black);
  margin-bottom: 0.5rem;
}

.no-results-description {
  color: var(--color-gray);
  margin-bottom: 1rem;
}
</style>
