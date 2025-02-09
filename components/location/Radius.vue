<template>
  <div>
    <div class="radius" @click="isModalOpen = true">{{ displayRadius }}</div>
    <Teleport to="body">
      <BaseModal v-model="isModalOpen">
        <div class="radius-options">
          <button
            v-for="option in radiusOptions"
            :key="option.value"
            @click="handleRadiusSelect(option.value)"
          >
            {{ option.label }}
          </button>
        </div>
      </BaseModal>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
const radius = useState('radius', () => 200);
const isModalOpen = ref(false);

const radiusOptions = [
  { value: 10, label: '10 km' },
  { value: 20, label: '20 km' },
  { value: 50, label: '50 km' },
  { value: 100, label: '100 km' },
  { value: 200, label: '200 km' },
  { value: 400, label: '400 km' },
  { value: 800, label: '800 km' },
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

  &-options {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 10px;

    button {
      cursor: pointer;
      background-color: transparent;
      border: 1px solid var(--color-gray-light);
    }
  }
}
</style>
