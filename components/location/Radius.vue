# RadiusSelector.vue
<template>
  <div>
    <div class="radius" @click="isModalOpen = true">{{ displayRadius }}</div>
    <Teleport to="body">
      <BaseModal v-model="isModalOpen" title="Set radius" set-yinset-auto>
        <div class="radius-container">
          <div class="radius-options">
            <button
              v-for="option in radiusOptions"
              :key="option.value"
              :class="{ active: radius === option.value }"
              @click="handleRadiusSelect(option.value)"
            >
              {{ option.label }}
            </button>
          </div>
        </div>
      </BaseModal>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
const radius = useState('radius', () => 200);
const isModalOpen = ref(false);

const radiusOptions = [
  { value: 1, label: '1 km' },
  { value: 5, label: '5 km' },
  { value: 10, label: '10 km' },
  { value: 20, label: '20 km' },
  { value: 50, label: '50 km' },
  { value: 100, label: '100 km' },
  { value: 200, label: '200 km' },
  { value: 400, label: '400 km' },
  { value: Infinity, label: '🌍' },
];

const displayRadius = computed(() =>
  radius.value === Infinity ? '🌍' : `${radius.value} km`
);

const handleRadiusSelect = (value: number) => {
  radius.value = value;
  isModalOpen.value = false;
};
</script>

<style lang="scss" scoped>
.radius {
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  cursor: pointer;
  border: 1px solid var(--color-gray-light);
  border-radius: 5px;
  min-width: 70px;
  height: 40px;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: var(--color-gray-light);
  }
}

.radius-container {
  box-sizing: border-box;
  max-height: min(
    400px,
    70vh
  ); // Maximum height of 70% of viewport height or 400px
  overflow: hidden; // Hide scrollbar when not needed
}

.radius-options {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
  overflow-y: auto; // Enable vertical scrolling when needed
  max-height: inherit;

  // Customize scrollbar
  scrollbar-width: thin; // Firefox
  scrollbar-color: var(--color-gray) transparent; // Firefox

  // Webkit scrollbar styling
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background-color: var(--color-gray);
    border-radius: 3px;
  }

  button {
    cursor: pointer;
    background-color: transparent;
    border: 1px solid var(--color-gray-light);
    border-radius: 5px;
    padding: 12px;
    transition: all 0.2s ease;
    font-size: 14px;

    &:hover {
      background-color: var(--color-gray-light);
    }

    &.active {
      background-color: var(--color-blue);
      color: var(--color-white);
      border-color: var(--color-blue);
    }
  }
}
</style>
