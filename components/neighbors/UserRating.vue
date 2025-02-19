<template>
  <div class="user-rating" @click="rateUser">
    <span
      v-for="n in 5"
      :key="n"
      :class="[
        n <= getCardRating() ? 'fa-solid fa-star' : 'fa-regular fa-star',
        'clickable',
      ]"
    ></span>
    <span class="user-rating-value">
      {{ getCardRatingCount() }}
      <span class="rating-count">({{ getCardRatingCount() }})</span>
    </span>

    <BaseModal
      v-model="isRatingModalOpen"
      set-yinset-auto
      title="Submit rating"
      @click.stop
    >
      <NeighborsRating
        :user-id="card.userId"
        :user-name="userName"
        :rating-comments="userRatingComments"
        @close="isRatingModalOpen = false"
        @rating-updated="fetchUserRatings"
      />
    </BaseModal>
  </div>
</template>

<script lang="ts" setup>
import { getDoc, doc } from 'firebase/firestore';

const props = defineProps({
  card: {
    type: Object,
    required: true,
  },
  userName: {
    type: String,
    default: 'Anonymous',
  },
});

const { $firestore } = useNuxtApp();

const isRatingModalOpen = ref(false);
const userRatingComments = ref([]);
const userRatings = ref({});

onMounted(() => {
  fetchUserRatings();
});

// Ratings
const rateUser = () => {
  isRatingModalOpen.value = true;
};

const getCardRating = () => {
  return userRatings.value?.average || 0;
};

const getCardRatingCount = () => {
  return userRatings.value?.count || 0;
};

const fetchUserRatings = async () => {
  try {
    const userDocRef = doc($firestore, 'userProfiles', props.card.userId);
    const userDoc = await getDoc(userDocRef);

    if (userDoc.exists()) {
      const userData = userDoc.data();
      const ratings = userData.ratings || [];
      userRatingComments.value = userData.ratings || [];
      userRatings.value = calculateRatingStats(ratings);
    }
  } catch (error) {
    console.error('Error fetching user ratings:', error);
  }
};

const calculateRatingStats = (ratings) => {
  if (!ratings || ratings.length === 0) return { average: 0, count: 0 };
  const sum = ratings.reduce((acc, curr) => acc + curr.rating, 0);
  return {
    average: Number((sum / ratings.length).toFixed(1)),
    count: ratings.length,
  };
};
</script>

<style lang="scss" scoped>
.user-rating {
  cursor: pointer;

  .clickable {
    cursor: pointer;
    color: #ffd700;

    &.fa-regular {
      color: var(--color-gray-light);
    }
  }

  &-value {
    margin-left: 5px;

    .rating-count {
      color: var(--color-gray);
      font-size: 0.9em;
    }
  }
}
</style>
