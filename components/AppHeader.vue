<template>
  <header>
    <LocationAutocomplete @update:selected-location="setGlobalLocation" />
    <LocationRadius />
  </header>
</template>

<script setup lang="ts">
const selectedLocation = useState('selectedLocation');

const setGlobalLocation = (location: IqLocation) => {
  selectedLocation.value = location;
};
</script>

<style lang="scss" scoped>
header {
  position: fixed;
  inset: 0 0 auto 0;
  border-bottom: 1px solid var(--color-gray-light);
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  height: 60px;
  padding: env(safe-area-inset-top) 20px 0 20px;

  display: flex;
  justify-content: center;
  align-items: center;

  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);

  z-index: 2;
}
</style>
