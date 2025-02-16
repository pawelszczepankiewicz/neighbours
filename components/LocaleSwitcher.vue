<template>
  <div>
    <div>
      <p>{{ locale }}</p>
      <button @click="setLocale('en')">en</button>
      <button @click="setLocale('pl')">pl</button>
    </div>
  </div>
</template>

<script setup>
const { setLocale, locale } = useI18n();
</script>

<style lang="scss" scoped>
div {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 20px;
}
</style>
