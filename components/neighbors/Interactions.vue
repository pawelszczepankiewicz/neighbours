# CardInteractions.vue
<template>
  <div class="interactions">
    <div v-if="userId !== currentUserId" @click="$emit('like-click')">
      <span
        :class="['fa-regular fa-thumbs-up fa-lg', { liked: isLiked }]"
      ></span>
      <span style="margin: 0 5px">{{ likesCount }}</span>
    </div>
    <div style="margin-right: auto">
      <span
        class="fa-regular fa-message fa-lg"
        @click="$emit('show-comments')"
      ></span>
    </div>
    <slot />
    <div v-if="userId !== currentUserId" style="margin-left: auto">
      <span
        :class="[
          'fa-regular',
          isFavorite ? 'fa-solid fa-heart fa-lg' : 'fa-regular fa-heart fa-lg',
        ]"
        @click="$emit('toggle-favorite')"
      ></span>
    </div>
    <div v-if="userId !== currentUserId">
      <span
        class="fa-regular fa-comments fa-lg"
        @click="$emit('set-chat')"
      ></span>
    </div>
  </div>
</template>

<script lang="ts" setup>
defineProps({
  userId: {
    type: String,
    required: true,
  },
  currentUserId: {
    type: String,
    default: null,
  },
  isLiked: {
    type: Boolean,
    required: true,
  },
  likesCount: {
    type: Number,
    required: true,
  },
  isFavorite: {
    type: Boolean,
    required: true,
  },
});

defineEmits(['like-click', 'show-comments', 'toggle-favorite', 'set-chat']);
</script>

<style lang="scss" scoped>
.interactions {
  margin: 15px 0 0 0;
  display: flex;
  gap: 10px;

  span {
    cursor: pointer;
    transition: transform 0.2s;

    &:active {
      animation: pop 0.2s ease-in-out;
    }
  }
}

@keyframes pop {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.3);
  }
  100% {
    transform: scale(1);
  }
}

.fa-heart.fa-solid {
  color: #ff4136;
}

.liked {
  color: var(--color-blue);
}
</style>
