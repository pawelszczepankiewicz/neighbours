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
    <button
      class="submit-rating"
      :disabled="!currentRating || isSubmitting"
      @click="submitRating"
    >
      {{ isSubmitting ? 'Submitting...' : 'Submit Rating' }}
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
});

const emit = defineEmits(['close', 'rating-updated']);
const { user } = useAuth();
const { $firestore } = useNuxtApp();
const { showToast } = useToast();

const currentRating = ref(0);
const hoverRating = ref(0);
const isSubmitting = ref(false);

const submitRating = async () => {
  if (!currentRating.value || !user.value?.uid) return;

  isSubmitting.value = true;

  try {
    const userDocRef = doc($firestore, 'users', props.userId);
    const userDoc = await getDoc(userDocRef);

    const newRating = {
      rating: currentRating.value,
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

    showToast('Rating submitted successfully', 'success');
    emit('rating-updated');
    emit('close');
  } catch (error) {
    console.error('Error submitting rating:', error);
    showToast('Failed to submit rating', 'error');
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
  gap: 1.5rem;
  padding: 1rem;
}

.rating-title {
  font-size: 1.2rem;
  font-weight: 500;
}

.stars-container {
  display: flex;
  gap: 0.5rem;
}

.star {
  font-size: 2rem;
  cursor: pointer;
  color: var(--color-gray-light);
  transition: color 0.2s ease;

  &.active {
    color: #ffd700;
  }

  &:hover {
    transform: scale(1.1);
  }
}

.submit-rating {
  min-width: 120px;
  background-color: var(--color-green);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  border: none;
  cursor: pointer;
  transition: opacity 0.2s ease;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}
</style>
