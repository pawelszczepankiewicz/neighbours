<template>
  <div class="rating-modal">
    <!-- Previous ratings section with usernames -->
    <div v-if="ratingComments.length > 0" class="ratings-list">
      <div class="ratings-grid">
        <div
          v-for="comment in sortedComments"
          :key="comment.timestamp"
          class="rating-card"
        >
          <div class="rating-card__header">
            <div class="rating-card__user">
              <NeighborsImage
                v-if="userProfiles[comment.userId]?.photoURL"
                :src="userProfiles[comment.userId].photoURL"
              />
              <span v-else class="user-avatar-placeholder">
                <i class="fa-regular fa-user"></i>
              </span>
              <span class="username">
                {{ userProfiles[comment.userId]?.userName || 'Anonymous' }}
              </span>
            </div>
            <div class="rating-stars">
              <span
                v-for="star in 5"
                :key="star"
                class="star-mini"
                :class="{ active: star <= comment.rating }"
                >★</span
              >
            </div>
          </div>
          <p v-if="comment.ratingComment" class="rating-card__comment">
            {{ comment.ratingComment }}
          </p>
          <span class="rating-date">{{ formatDate(comment.timestamp) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { doc, getDoc } from 'firebase/firestore';

const props = defineProps({
  userId: {
    type: String,
    required: true,
  },
  userName: {
    type: String,
    required: true,
  },
  ratingComments: {
    type: Array,
    required: true,
  },
});

const { $firestore } = useNuxtApp();

// Add this for storing user profiles
const userProfiles = ref({});

// Function to fetch user profile
const fetchUserProfile = async (userId: string) => {
  if (userProfiles.value[userId]) return;

  try {
    const profileDoc = await getDoc(doc($firestore, 'userProfiles', userId));
    if (profileDoc.exists()) {
      userProfiles.value[userId] = profileDoc.data();
    }
  } catch (error) {
    messageLogger('Error fetching user profile:', error);
  }
};

// Fetch user profiles when comments change
watch(
  () => props.ratingComments,
  async (newComments) => {
    const uniqueUserIds = [
      ...new Set(newComments.map((comment) => comment.userId)),
    ];
    await Promise.all(uniqueUserIds.map(fetchUserProfile));
  },
  { immediate: true }
);

const sortedComments = computed(() => {
  return [...props.ratingComments].sort((a, b) => b.timestamp - a.timestamp);
});

const formatDate = (timestamp: number) => {
  return new Date(timestamp).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};
</script>

<style lang="scss" scoped>
.rating-modal {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  max-width: 600px;
  height: 100%;
}

.rating-title {
  font-size: 1.5rem;
  font-weight: 500;
  color: var(--color-black);
  margin: 0;
}

.ratings-list {
  width: 100%;
  height: 100%;

  .ratings-title {
    font-size: 1.1rem;
    font-weight: 500;
    color: var(--color-gray);
    margin-bottom: 1rem;
  }
}

.ratings-grid {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow-y: auto;

  scrollbar-width: thin;
  scrollbar-color: var(--color-gray-light) transparent;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background-color: var(--color-gray-light);
    border-radius: 3px;
  }
}

.rating-card {
  background-color: white;
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;
  padding: 1rem;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }

  &__header {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin-bottom: 5px;
  }

  &__user {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
  }

  &__comment {
    margin: 0;
    font-size: 0.9rem;
    line-height: 1.4;
  }
}

.user-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
}

.user-avatar-placeholder {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: var(--color-gray-light);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-gray);
  font-size: 12px;
}

.username {
  font-weight: 500;
  color: var(--color-black);
  font-size: 0.9rem;
}

.rating-stars {
  display: flex;
  gap: 2px;
}

.star-mini {
  font-size: 0.9rem;
  color: var(--color-gray-light);

  &.active {
    color: #ffd700;
  }
}

.rating-date {
  display: block;
  margin-top: 8px;
  font-size: 0.8rem;
  color: var(--color-gray);
}
</style>
