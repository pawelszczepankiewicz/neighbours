<template>
  <section v-if="cardsList.length > 0" class="neightbours">
    <div
      v-for="neightbour in cardsList"
      :key="neightbour.id"
      class="neightbours-card"
    >
      <div v-if="user?.uid === neightbour.userId" class="delete-offer">
        <i
          class="fa-solid fa-trash"
          @click="$emit('delete-card', neightbour)"
        ></i>
      </div>
      <div class="user">
        <p class="user-image">
          <img
            v-if="neightbour.photoURL"
            :src="neightbour.photoURL"
            alt="User Image"
          />
          <span v-else class="fa-regular fa-user"></span>
        </p>
        <p>{{ neightbour.userName }}</p>
      </div>

      <div class="user-rating" @click="rateUser(neightbour)">
        <span
          v-for="n in 5"
          :key="n"
          :class="[
            n <= getCardRating(neightbour.userId)
              ? 'fa-solid fa-star'
              : 'fa-regular fa-star',
            'clickable',
          ]"
        ></span>
        <span class="user-rating-value">
          {{ getCardRating(neightbour.userId) }}
          <span class="rating-count"
            >({{ getCardRatingCount(neightbour.userId) }})</span
          >
        </span>
      </div>
      <h2>{{ neightbour.title }}</h2>
      <div>
        <p class="category">{{ neightbour.category ?? 'no category' }}</p>
      </div>
      <h4>{{ neightbour.description }}</h4>
      <div class="location">
        <p>{{ neightbour.location.address.name }}</p>
        &#x2022;
        <p>{{ getDistance(neightbour.location) ?? 'select a location' }}</p>
      </div>
      <div class="interactions">
        <div @click="handleLikeClick(neightbour)">
          <span
            :class="[
              'fa-regular fa-thumbs-up fa-lg',
              { liked: neightbour.likes.includes(user?.uid) },
            ]"
          ></span>
          <span style="margin: 0 5px">{{ neightbour.likes.length }}</span>
        </div>
        <div>
          <span
            class="fa-regular fa-message fa-lg"
            @click="showComments(neightbour)"
          ></span>
        </div>
        <div style="margin-left: auto">
          <span
            :class="[
              'fa-regular',
              myFavourites.some((f) => f.id === neightbour.id)
                ? 'fa-solid fa-heart fa-lg'
                : 'fa-regular fa-heart fa-lg',
            ]"
            @click="addToFavorites(neightbour)"
          ></span>
        </div>
        <div>
          <span
            class="fa-regular fa-comments fa-lg"
            @click="setCurrentChat(neightbour)"
          ></span>
        </div>
      </div>
    </div>
    <BaseModal v-model="isCommentsModalOpen" @closed="handleModalClose">
      <NeightbourComments
        :current-card="currentCardList"
        :current-card-id="currentCardId"
      />
    </BaseModal>
    <BaseModal
      v-model="isRatingModalOpen"
      set-yinset-auto
      title="Submit rating"
      @closed="handleModalClose"
    >
      <NeightbourRating
        :user-id="currentCardList.userId"
        :user-name="currentCardList.userName"
        @close="isRatingModalOpen = false"
        @rating-updated="fetchUserRatings"
      />
    </BaseModal>
  </section>

  <section v-else class="start-search">
    <h2>Select location to search</h2>
    <RadarIcon />
  </section>
</template>

<script lang="ts" setup>
import { getDoc, doc, setDoc, updateDoc } from 'firebase/firestore';

const props = defineProps({
  cardsList: {
    type: Array,
    default: () => [],
  },
});

const selectedLocation = useState('selectedLocation');
const myFavourites = useState('myFavourites');
const { user } = useAuth();
const receiverId = useState('receiverId');
const { showChatModal } = useUi();
const { $firestore } = useNuxtApp();

const currentCardId = ref(null);

const isCommentsModalOpen = ref(false);
const isRatingModalOpen = ref(false);

const currentCardList = computed(() => {
  return props.cardsList.find((card) => card.id === currentCardId.value);
});

const rateUser = (neightbour) => {
  currentCardId.value = neightbour.id;
  isRatingModalOpen.value = true;
};

const handleLikeClick = async (neightbour) => {
  const offerRef = doc($firestore, 'offers', neightbour.id);
  const newLikes = neightbour.likes.includes(user.value?.uid)
    ? neightbour.likes.filter((id) => id !== user.value?.uid)
    : [...neightbour.likes, user.value?.uid];

  // Update local state immediately
  neightbour.likes = newLikes;

  // Then update Firebase
  await updateDoc(offerRef, {
    likes: newLikes,
  });
};

const setCurrentChat = (neightbour) => {
  receiverId.value = neightbour.userId;
  showChatModal();
};

const showComments = (neightbour) => {
  currentCardId.value = neightbour.id;
  isCommentsModalOpen.value = true;
};

const handleModalClose = () => {
  currentCardId.value = null;
};

const getDistance = (location) => {
  if (
    selectedLocation.value?.lat &&
    selectedLocation.value?.lon &&
    location.lat &&
    location.lon
  ) {
    return (
      calculateDistance(
        selectedLocation.value.lat,
        selectedLocation.value.lon,
        location.lat,
        location.lon
      ) + ' km'
    );
  }
};

const addToFavorites = async (neightbour) => {
  const { $firestore } = useNuxtApp();
  const docRef = doc($firestore, 'users', user.value.uid);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    const favorites = docSnap.get('favorites') || [];
    const index = favorites.indexOf(neightbour.id);
    if (index === -1) {
      favorites.push(neightbour.id);
    } else {
      favorites.splice(index, 1);
    }
    await updateDoc(docRef, {
      favorites,
    });
  } else {
    await setDoc(docRef, {
      favorites: [neightbour.id],
    });
  }
};

interface UserRatingsData {
  average: number;
  count: number;
}

// Update the userRatings ref to store both average and count
const userRatings = ref<{ [key: string]: UserRatingsData }>({});

// Update the calculate function to return both values
const calculateRatingStats = (ratings: Rating[]) => {
  if (!ratings || ratings.length === 0) return { average: 0, count: 0 };
  const sum = ratings.reduce((acc, curr) => acc + curr.rating, 0);
  return {
    average: Number((sum / ratings.length).toFixed(1)),
    count: ratings.length,
  };
};

// Update the fetch function
watchEffect(async () => {
  if (!props.cardsList.length) return;

  try {
    const uniqueUserIds = [
      ...new Set(props.cardsList.map((card) => card.userId)),
    ];

    const ratingsPromises = uniqueUserIds.map(async (userId) => {
      const userDocRef = doc($firestore, 'users', userId);
      const userDoc = await getDoc(userDocRef);
      if (userDoc.exists()) {
        const userData = userDoc.data();
        const ratings = userData.ratings || [];
        userRatings.value[userId] = calculateRatingStats(ratings);
      }
    });

    await Promise.all(ratingsPromises);
  } catch (error) {
    console.error('Error fetching user ratings:', error);
  }
});

// Update the getter function
const getCardRating = (userId: string) => {
  return userRatings.value[userId]?.average || 0;
};

const getCardRatingCount = (userId: string) => {
  return userRatings.value[userId]?.count || 0;
};

const fetchUserRatings = async () => {
  if (!props.cardsList.length) return;

  try {
    const uniqueUserIds = [
      ...new Set(props.cardsList.map((card) => card.userId)),
    ];

    const ratingsPromises = uniqueUserIds.map(async (userId) => {
      const userDocRef = doc($firestore, 'users', userId);
      const userDoc = await getDoc(userDocRef);
      if (userDoc.exists()) {
        const userData = userDoc.data();
        const ratings = userData.ratings || [];
        userRatings.value[userId] = calculateRatingStats(ratings);
      }
    });

    await Promise.all(ratingsPromises);
  } catch (error) {
    console.error('Error fetching user ratings:', error);
  }
};
</script>

<style lang="scss" scoped>
.start-search {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  text-align: center;
  height: 80vh;
}

.category {
  display: inline-block;
  color: var(--color-blue);
  text-transform: uppercase;
  background-color: var(--color-blue-light);
  font-size: 12px;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: 20px;
}

.location {
  color: var(--color-gray);
  font-style: italic;
  font-size: 14px;
  display: flex;
  gap: 10px;
}

.delete-offer {
  position: absolute;
  right: 20px;
  top: 20px;
}

.neightbours {
  display: flex;
  flex-direction: column;
  gap: 20px;

  &-card {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 10px;
    border: 1px solid var(--color-gray-light);
    border-radius: 10px;
    padding: 20px;
  }

  .user {
    display: flex;
    gap: 10px;
    align-items: center;

    &-image {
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
      }
    }

    &-rating {
      &-value {
        margin-left: 5px;
      }
    }
  }
}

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

.interactions {
  margin: 15px 0 0 0;
  display: flex;
  gap: 10px;
}

.interactions span {
  cursor: pointer;
  transition: transform 0.2s;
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

.interactions span:active {
  animation: pop 0.2s ease-in-out;
}

.fa-heart.fa-solid {
  color: #ff4136;
}

.liked {
  color: var(--color-blue);
}
</style>
