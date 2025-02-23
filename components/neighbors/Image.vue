<template>
  <p class="user-image">
    <img
      v-if="userPhoto"
      :src="userPhoto"
      :srcset="generateSrcSet(userPhoto)"
      sizes="(max-width: 600px) 100px, 150px"
      alt="User Image"
      class="mini-image object-cover"
      loading="lazy"
      width="150"
      height="150"
      @click="handleImageClick(userPhoto)"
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
          :srcset="generateSrcSet(selectedImage)"
          sizes="(max-width: 600px) 100vw, 80vw"
          alt="Enlarged user image"
          class="enlarged-image object-cover"
          loading="lazy"
        />
      </div>
    </BaseModal>
  </p>
</template>

<script setup lang="ts">
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = defineProps({
  userPhoto: {
    type: String,
    default: null,
  },
});

const isImageModalOpen = ref(false);
const selectedImage = ref('');

// Image handling
const handleImageClick = (imageUrl: string) => {
  selectedImage.value = imageUrl;
  isImageModalOpen.value = true;
};

// Generate srcset for responsive images
const generateSrcSet = (imageUrl: string) => {
  if (!imageUrl) return '';

  // Assuming the image URL supports size modifications
  return [
    `${imageUrl} 1x`,
    `${imageUrl}&width=300 2x`,
    `${imageUrl}&width=450 3x`,
  ].join(', ');
};
</script>

<style lang="scss" scoped>
.user-image {
  position: relative;
  display: inline-block;

  width: 40px;
  height: 40px;
}

.mini-image {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.mini-image:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  filter: brightness(0.95);
}

.fa-regular.fa-user {
  display: inline-block;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  color: #888;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.enlarged-image-container {
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 90vw;
  max-height: 90vh;
  margin: 0 auto;
  padding: 20px;
}

.enlarged-image {
  max-width: 100%;
  max-height: 80vh;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
}
</style>
