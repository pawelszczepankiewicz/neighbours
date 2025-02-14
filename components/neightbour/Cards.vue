<template>
  <section v-if="cardsList.length > 0" class="neightbours">
    <div class="categories-filter">
      <button
        class="category-btn"
        :class="{ active: !selectedCategory }"
        @click="selectedCategory = null"
      >
        All
      </button>
      <button
        v-for="category in uniqueCategories"
        :key="category"
        class="category-btn"
        :class="{ active: selectedCategory === category }"
        @click="selectedCategory = category"
      >
        {{ category }}
      </button>
    </div>
    <div
      v-for="neightbour in filteredCards"
      :key="neightbour.id"
      class="neightbours-card"
    >
      <div
        v-if="user?.uid === neightbour.userId && $route.path === '/my-offers'"
        class="delete-offer"
      >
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
            class="cursor-pointer"
            @click="handleImageClick(neightbour.photoURL)"
          />
          <span v-else class="fa-regular fa-user"></span>
        </p>
        <p class="username-container">
          <span class="username">{{ neightbour.userName }}</span>
          <span
            v-if="neightbour.userId !== user?.uid"
            :class="[
              'friend-icon',
              isFriendsList.includes(neightbour.userId)
                ? 'fa-solid fa-user-check'
                : 'fa-solid fa-user-plus',
            ]"
            @click="showFriendConfirmation(neightbour)"
          ></span>
        </p>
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
        <div
          v-if="neightbour.userId !== user?.uid"
          @click="handleLikeClick(neightbour)"
        >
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
        <div v-if="neightbour.userId !== user?.uid" style="margin-left: auto">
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
        <div v-if="neightbour.userId !== user?.uid">
          <span
            class="fa-regular fa-comments fa-lg"
            @click="setCurrentChat(neightbour)"
          ></span>
        </div>
      </div>
    </div>

    <BaseModal
      v-model="isCommentsModalOpen"
      title="Comments"
      @closed="handleModalClose"
    >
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

    <BaseModal v-model="isFriendModalOpen" title="Friend Request">
      <div class="friend-confirmation">
        <p>
          Are you sure you want to {{ isFriend ? 'remove' : 'add' }}
          <strong>{{ friendToToggle?.userName }}</strong>
          {{ isFriend ? 'from' : 'to' }} your friends list?
        </p>
        <div class="modal-actions">
          <button class="cancel-btn" @click="isFriendModalOpen = false">
            Cancel
          </button>
          <button
            class="confirm-btn"
            :class="{ 'remove-btn': isFriend }"
            @click="confirmToggleFriend"
          >
            {{ isFriend ? 'Remove Friend' : 'Add Friend' }}
          </button>
        </div>
      </div>
    </BaseModal>
  </section>

  <section v-else class="start-search">
    <h2>Select location to search</h2>
    <RadarIcon />
  </section>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue';
import {
  getDoc,
  doc,
  setDoc,
  updateDoc,
  arrayRemove,
  arrayUnion,
} from 'firebase/firestore';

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

// Refs for modals and states
const currentCardId = ref(null);
const isCommentsModalOpen = ref(false);
const isRatingModalOpen = ref(false);
const isImageModalOpen = ref(false);
const selectedImage = ref('');
const isFriendModalOpen = ref(false);
const friendToToggle = ref(null);
const isFriendRequestLoading = ref(false);
const isFriendsList = ref([]);

// Add to refs section
const selectedCategory = ref(null);

// Add to computed section
const uniqueCategories = computed(() => {
  return [...new Set(props.cardsList.map((card) => card.category))].filter(
    Boolean
  );
});

const filteredCards = computed(() => {
  if (!selectedCategory.value) return props.cardsList;
  return props.cardsList.filter(
    (card) => card.category === selectedCategory.value
  );
});

// Computed
const currentCardList = computed(() => {
  return props.cardsList.find((card) => card.id === currentCardId.value);
});

const isFriend = computed(() => {
  if (!friendToToggle.value || !user.value?.uid) return false;
  return isFriendsList.value.includes(friendToToggle.value.userId);
});

// Image handling
const handleImageClick = (imageUrl: string) => {
  selectedImage.value = imageUrl;
  isImageModalOpen.value = true;
};

// Friend management
const showFriendConfirmation = (neightbour) => {
  friendToToggle.value = neightbour;
  isFriendModalOpen.value = true;
};

const confirmToggleFriend = async () => {
  if (!friendToToggle.value || !user.value?.uid || isFriendRequestLoading.value)
    return;

  try {
    isFriendRequestLoading.value = true;
    const userRef = doc($firestore, 'users', user.value.uid);
    const userDoc = await getDoc(userRef);

    if (!userDoc.exists()) {
      await setDoc(userRef, {
        friends: [friendToToggle.value.userId],
      });
      isFriendsList.value = [friendToToggle.value.userId];
    } else {
      const isFriendVal = isFriend.value;
      await updateDoc(userRef, {
        friends: isFriendVal
          ? arrayRemove(friendToToggle.value.userId)
          : arrayUnion(friendToToggle.value.userId),
      });

      if (isFriendVal) {
        isFriendsList.value = isFriendsList.value.filter(
          (id) => id !== friendToToggle.value.userId
        );
      } else {
        isFriendsList.value.push(friendToToggle.value.userId);
      }
    }

    isFriendModalOpen.value = false;
    friendToToggle.value = null;
  } catch (error) {
    console.error('Error toggling friend:', error);
  } finally {
    isFriendRequestLoading.value = false;
  }
};

// Ratings
const rateUser = (neightbour) => {
  currentCardId.value = neightbour.id;
  isRatingModalOpen.value = true;
};

// Likes
const handleLikeClick = async (neightbour) => {
  const offerRef = doc($firestore, 'offers', neightbour.id);
  const newLikes = neightbour.likes.includes(user.value?.uid)
    ? neightbour.likes.filter((id) => id !== user.value?.uid)
    : [...neightbour.likes, user.value?.uid];

  neightbour.likes = newLikes;
  await updateDoc(offerRef, { likes: newLikes });
};

// Chat
const setCurrentChat = (neightbour) => {
  receiverId.value = neightbour.userId;
  showChatModal();
};

// Comments
const showComments = (neightbour) => {
  currentCardId.value = neightbour.id;
  isCommentsModalOpen.value = true;
};

const handleModalClose = () => {
  currentCardId.value = null;
};

// Distance calculation
const getDistance = (location) => {
  if (
    selectedLocation.value?.lat &&
    selectedLocation.value?.lon &&
    location.lat &&
    location.lon
  ) {
    const distance = calculateDistance(
      selectedLocation.value.lat,
      selectedLocation.value.lon,
      location.lat,
      location.lon
    );

    return distance == 0 ? 'Nearby' : distance + ' km';
  }
};

// Favorites
const addToFavorites = async (neightbour) => {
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

// Ratings management
interface UserRatingsData {
  average: number;
  count: number;
}

const userRatings = ref<{ [key: string]: UserRatingsData }>({});

const calculateRatingStats = (ratings: Rating[]) => {
  if (!ratings || ratings.length === 0) return { average: 0, count: 0 };
  const sum = ratings.reduce((acc, curr) => acc + curr.rating, 0);
  return {
    average: Number((sum / ratings.length).toFixed(1)),
    count: ratings.length,
  };
};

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

// Initial setup
onMounted(async () => {
  if (user.value?.uid) {
    const userDoc = await getDoc(doc($firestore, 'users', user.value.uid));
    if (userDoc.exists()) {
      isFriendsList.value = userDoc.data().friends || [];
    }
  }
});

// Watch for cards list changes to update ratings
watchEffect(async () => {
  if (props.cardsList.length) {
    await fetchUserRatings();
  }
});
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

.username-container {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: var(--color-gray-light);
  }

  .username {
    font-weight: 500;
  }

  .friend-icon {
    font-size: 14px;
    color: var(--color-blue);
  }
}

.friend-confirmation {
  padding: 20px;

  p {
    margin-bottom: 24px;
    line-height: 1.5;
  }
}

.modal-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;

  button {
    width: auto;
  }

  .cancel-btn {
    background-color: transparent;
    color: var(--color-gray);

    &:hover {
      background-color: var(--color-gray-light);
    }
  }

  .confirm-btn {
    background-color: var(--color-green);

    &.remove-btn {
      background-color: var(--color-red);
    }

    &:hover {
      opacity: 0.9;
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
        transition: transform 0.2s ease;
        cursor: pointer;

        &:hover {
          transform: scale(1.05);
        }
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

.categories-filter {
  display: flex;
  gap: 8px;
  padding: 0 4px 0 4px;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
  }
}

.category-btn {
  white-space: nowrap;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  background-color: var(--color-gray-light);
  color: var(--color-black);
  width: auto;
  transition: all 0.2s ease;

  &:hover {
    background-color: var(--color-blue-light);
    color: var(--color-blue);
  }

  &.active {
    background-color: var(--color-blue);
    color: var(--color-white);
  }
}
</style>
