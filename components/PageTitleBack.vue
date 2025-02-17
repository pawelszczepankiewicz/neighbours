# PageHeader.vue
<template>
  <div class="page-header">
    <button class="back-button" @click="handleBack">
      <i class="fa-solid fa-chevron-left"></i>
    </button>
    <h2 class="title">{{ title }}</h2>
  </div>
</template>

<script lang="ts" setup>
import { useRouter } from 'nuxt/app';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
});

const router = useRouter();

const handleBack = () => {
  router.back();
};
</script>

<style lang="scss" scoped>
.page-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

.back-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background-color: var(--color-gray-light);
  cursor: pointer;
  transition: background-color 0.2s ease;
  padding: 0;

  &:hover {
    background-color: var(--color-gray);
  }

  i {
    font-size: 16px;
    color: var(--color-black);
  }
}

.title {
  margin: 0;
  font-size: 24px;
  font-weight: 600;
}
</style>
