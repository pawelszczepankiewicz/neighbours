<template>
  <p class="user-image">
    <img
      v-if="card.photoURL"
      :src="card.photoURL"
      alt="User Image"
      class="cursor-pointer"
      @click="handleImageClick(card.photoURL)"
    />
    <span v-else class="fa-regular fa-user"></span>

    <BaseModal
      v-model="isImageModalOpen"
      set-yinset-auto
      @closed="selectedImage = ''"
    >
      <div class="enlarged-image-container">
        <img
          :src="selectedImage"
          alt="Enlarged user image"
          class="enlarged-image"
        />
      </div>
    </BaseModal>
  </p>
</template>

<script setup lang="ts">
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = defineProps({
  card: {
    type: Object,
    required: true,
  },
});

const isImageModalOpen = ref(false);
const selectedImage = ref('');

// Image handling
const handleImageClick = (imageUrl: string) => {
  selectedImage.value = imageUrl;
  isImageModalOpen.value = true;
};
</script>

<style lang="scss" scoped>
.user-image {
  border-radius: 50%;
  border: 1px solid var(--color-gray-light);
  width: 30px;
  height: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--color-green);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
    transition: transform 0.2s ease;
    cursor: pointer;

    &:hover {
      transform: scale(1.05);
    }
  }
}

.enlarged-image-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
}

.enlarged-image {
  max-width: 100%;
  max-height: 80vh;
  object-fit: contain;
  border-radius: 8px;
}
</style>
