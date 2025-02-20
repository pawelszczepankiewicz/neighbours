<template>
  <div class="rating-modal">
    <p class="rating-title">Rate {{ userName }}</p>
    <div class="stars-container">
      <span
        v-for="star in 5"
        :key="star"
        class="star"
        :class="{
          'fa-solid': star <= currentRating,
          'fa-regular': star > currentRating,
          active: star <= hoverRating || star <= currentRating,
        }"
        @mouseenter="hoverRating = star"
        @mouseleave="hoverRating = 0"
        @click="handleStarClick(star)"
        >★</span
      >
    </div>

    <!-- Previous ratings section with usernames -->
    <div v-if="ratingComments.length > 0" class="ratings-list">
      <h3 class="ratings-title">Previous Ratings</h3>
      <div class="ratings-grid">
        <div
          v-for="comment in sortedComments"
          :key="comment.timestamp"
          class="rating-card"
        >
          <div class="rating-card__header">
            <div class="rating-card__user">
              <img
                v-if="userProfiles[comment.userId]?.photoURL"
                :src="userProfiles[comment.userId].photoURL"
                alt="User avatar"
                class="user-avatar"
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

    <div class="comment-input">
      <textarea
        v-model="ratingComment"
        type="text"
        placeholder="Comment (optional)"
        maxlength="250"
        class="material-textarea"
      />
      <span class="char-count">{{ ratingComment.length }}/250</span>
    </div>

    <button
      class="submit-rating"
      :disabled="!currentRating || isSubmitting"
      @click="submitRating"
    >
      {{
        isSubmitting
          ? $t('offers.rating.submittingRating')
          : $t('offers.rating.submitRating')
      }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { doc, getDoc, updateDoc, setDoc } from 'firebase/firestore';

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

const emit = defineEmits(['close', 'rating-updated']);
const { user } = useAuth();
const { $firestore } = useNuxtApp();
const { showToast } = useToast();
const { t } = useI18n();

const currentRating = ref(0);
const ratingComment = ref('');
const hoverRating = ref(0);
const isSubmitting = ref(false);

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
    console.error('Error fetching user profile:', error);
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

const submitRating = async () => {
  if (!currentRating.value || !user.value?.uid) return;

  isSubmitting.value = true;

  try {
    const userDocRef = doc($firestore, 'userProfiles', props.userId);
    const userDoc = await getDoc(userDocRef);

    const newRating = {
      rating: currentRating.value,
      ratingComment: ratingComment.value,
      userId: user.value.uid,
      timestamp: Date.now(),
    };

    if (userDoc.exists()) {
      const userData = userDoc.data();
      const ratings = userData.ratings || [];

      // Remove previous rating by this user if exists
      const filteredRatings = ratings.filter(
        (r) => r.userId !== user.value?.uid
      );

      // Add new rating
      await updateDoc(userDocRef, {
        ratings: [...filteredRatings, newRating],
      });
    } else {
      // Create new document with ratings array
      await setDoc(userDocRef, {
        ratings: [newRating],
      });
    }

    showToast(t('offers.rating.ratingSubmitedSucces'), 'success');
    emit('rating-updated');
    emit('close');
  } catch (error) {
    console.error('Error submitting rating:', error);
    showToast(t('offers.rating.ratingSubmitedError'), 'error');
  } finally {
    isSubmitting.value = false;
  }
};

const handleStarClick = (rating: number) => {
  // Toggle rating if clicking the same star
  currentRating.value = currentRating.value === rating ? 0 : rating;
};
</script>

<style lang="scss" scoped>
.rating-modal {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  max-width: 600px;
}

.rating-title {
  font-size: 1.5rem;
  font-weight: 500;
  color: var(--color-black);
  margin: 0;
}

.stars-container {
  display: flex;
  gap: 0.5rem;
}

.star {
  font-size: 2.5rem;
  cursor: pointer;
  color: var(--color-gray-light);
  transition: all 0.2s ease;

  &.active {
    color: #ffd700;
  }

  &:hover {
    transform: scale(1.1);
  }
}

.ratings-list {
  width: 100%;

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
  max-height: 300px;
  overflow-y: auto;
  padding-right: 0.5rem;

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
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }

  &__header {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  &__user {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
  }

  &__comment {
    margin: 0;
    color: var(--color-gray);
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

.comment-input {
  width: 100%;
  position: relative;

  .material-textarea {
    width: 100%;
    min-height: 80px;
    padding: 12px;
    border: 1px solid var(--color-gray-light);
    border-radius: 10px;
    font-size: 1rem;
    line-height: 1.5;
    resize: vertical;
    transition:
      border-color 0.2s ease,
      box-shadow 0.2s ease;

    &:focus {
      outline: none;
      border-color: var(--color-blue);
      box-shadow: 0 0 0 2px rgba(33, 150, 243, 0.1);
    }
  }

  .char-count {
    position: absolute;
    bottom: 8px;
    right: 8px;
    font-size: 0.8rem;
    color: var(--color-gray);
  }
}

.submit-rating {
  min-width: 120px;
  background-color: var(--color-blue);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  transition:
    background-color 0.2s ease,
    transform 0.2s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  &:hover:not(:disabled) {
    background-color: #2196f3;
    transform: translateY(-1px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }

  &:disabled {
    background-color: var(--color-gray-light);
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
}
</style>
