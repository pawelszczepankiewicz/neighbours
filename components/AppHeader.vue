<template>
  <header>
    <div class="mobile-safe-area"></div>
    <div class="location">
      <LocationAutocomplete
        :default-location="selectedLocation"
        @update:selected-location="setGlobalLocation"
      />
      <LocationRadius />
    </div>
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
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  z-index: 2;
}

.location {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  height: 60px;
  padding: 0 10px 0 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 680px;
  margin: 0 auto;
}

.mobile-safe-area {
  height: env(safe-area-inset-top);
  min-height: env(safe-area-inset-top);
  background-color: var(--color-black); /* Match status bar background color */
}
</style>
