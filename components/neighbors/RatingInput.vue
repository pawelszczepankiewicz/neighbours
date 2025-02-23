<template>
  <div class="rating-input">
    <p v-if="userCurrentOpinion" class="current-rating-comment">
      {{ userCurrentOpinion.ratingComment }}
    </p>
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
    <div class="comment-section">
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
  </div>
</template>

<script lang="ts" setup>
import { doc, getDoc, updateDoc, setDoc } from 'firebase/firestore';

const props = defineProps({
  userIdToRate: {
    type: String,
    required: true,
  },
  userProfile: {
    type: Object,
    required: true,
  },
});

const { user } = useAuth();
const { showToast } = useToast();
const { t } = useI18n();
const { $firestore } = useNuxtApp();

const hoverRating = ref(0);
const currentRating = ref(0);
const ratingComment = ref('');
const isSubmitting = ref(false);

const userCurrentOpinion = computed(() => {
  return props.userProfile.ratings?.find(
    (rating) => rating.userId === user.value?.uid
  );
});

watchEffect(() => {
  if (userCurrentOpinion.value) {
    currentRating.value = userCurrentOpinion.value?.rating;
    ratingComment.value = userCurrentOpinion.value?.ratingComment || '';
  }
});

const submitRating = async () => {
  if (!currentRating.value || !user.value?.uid) return;

  isSubmitting.value = true;

  try {
    const userDocRef = doc($firestore, 'userProfiles', props.userIdToRate);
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
.rating-input {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.current-rating-comment {
  font-style: italic;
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

.comment-section {
  width: 100%;
}

.comment-input {
  width: 100%;
  position: relative;

  .char-count {
    position: absolute;
    bottom: 8px;
    right: 8px;
    font-size: 0.8rem;
    color: var(--color-gray);
  }
}
</style>
