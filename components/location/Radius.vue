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

const { t } = useI18n();

const radiusOptions = [
  { value: 1, label: t('radius.options.1') },
  { value: 5, label: t('radius.options.5') },
  { value: 10, label: t('radius.options.10') },
  { value: 20, label: t('radius.options.20') },
  { value: 50, label: t('radius.options.50') },
  { value: 100, label: t('radius.options.100') },
  { value: 200, label: t('radius.options.200') },
  { value: 400, label: t('radius.options.400') },
  { value: Infinity, label: t('radius.options.infinity') },
];

const displayRadius = computed(() =>
  radius.value === Infinity
    ? t('radius.display.infinity')
    : `${radius.value} km`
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
  border-radius: 10px;
  min-width: 70px;
  height: 40px;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: var(--color-gray-light);
  }
}

.radius-container {
  box-sizing: border-box;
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
    color: var(--color-black);
    cursor: pointer;
    background-color: transparent;
    border: 1px solid var(--color-gray-light);
    border-radius: 10px;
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
