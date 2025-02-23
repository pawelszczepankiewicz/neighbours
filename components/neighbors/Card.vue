# NeighborCard.vue
<template>
  <div
    class="neightbours-card"
    :class="{ 'is-loading': isLoading }"
    :style="{
      background: categoryDetails.style,
      'background-size': '100% 300px',
      'background-repeat': 'no-repeat',
    }"
  >
    <NeighborsCardSkeleton v-if="isLoading" />
    <template v-else>
      <div v-if="!$route.path.includes('/my-offers')" class="category-corner">
        <span :class="categoryDetails.icon"></span>
      </div>

      <NeighborsDeleteEdit :card="card" />

      <div class="user">
        <NeighborsImage :user-photo="userProfile?.photoURL" />
        <div class="user-info">
          <NeighborsUsernameFriend
            :card="card"
            :user-name="userProfile?.userName"
          />
          <NeighborsUserRating
            :card="card"
            :user-name="userProfile?.userName"
          />
        </div>
      </div>

      <div
        @click="
          !$route.fullPath.includes('/offer/')
            ? $router.push(localePath(`/offer/${card.id}`))
            : ''
        "
      >
        <h2>
          {{ card.title }}
        </h2>
        <p class="see-more">{{ $t('offers.card.seeMore') }}</p>
      </div>
      <div>
        <p class="category">
          {{
            categories.find((cat) => cat.key === card.category).value ??
            'no category'
          }}
        </p>
      </div>
      <h4>{{ card.description }}</h4>
      <div class="location">
        <p>{{ card.location.address.name }}</p>
        &#x2022;
        <p>{{ distance ?? $t('offers.selectLocation') }}</p>
      </div>
      <p
        @click="
          !$route.fullPath.includes('/offer/')
            ? $router.push(localePath(`/offer/${card.id}`))
            : ''
        "
      >
        <span class="fa-solid fa-person"></span>
        {{ getAcceptedRequestsCount() }}/{{ card.participants ?? 1 }}
      </p>

      <div class="time-left">
        {{ getTimeLeft() }}
      </div>

      <NeighborsInteractions
        :user-id="card.userId"
        :current-user-id="user?.uid"
        :is-liked="card.likes.includes(user?.uid)"
        :likes-count="card.likes.length"
        :is-favorite="isInFavorites"
        @like-click="handleLikeClick(card)"
        @show-comments="showComments(card)"
        @toggle-favorite="addToFavorites(card)"
        @set-chat="setCurrentChat(card)"
      />

      <NeighborsOthersRequests
        v-if="$route.path.includes('/my-offers')"
        :card="localCard"
        :user-profile="userProfile"
        @update:offer="handleUpdateOffer"
      />

      <NeighborsMyRequests
        v-if="$route.path.includes('/my-requests')"
        :card="localCard"
        :user-profile="userProfile"
        @update:offer="handleUpdateOffer"
      />

      <BaseModal
        v-model="isCommentsModalOpen"
        title="Comments"
        max-height="80vh"
        @closed="currentCardId = null"
      >
        <NeighborsComments :current-card-id="card.id" />
      </BaseModal>
    </template>
  </div>
</template>

<script lang="ts" setup>
import { doc, getDoc, updateDoc } from 'firebase/firestore';

const props = defineProps({
  card: {
    type: Object,
    required: true,
  },
});

const { $firestore } = useNuxtApp();
const { user } = useAuth();
const { showChatModal } = useUi();
const { categories } = useOfferConstants();
const localePath = useLocalePath();

const receiverId = useState('receiverId');
const myFavourites = useState('myFavourites');
const selectedLocation = useState('selectedLocation');
const { t } = useI18n();

const currentCardId = ref(null);
const isCommentsModalOpen = ref(false);
const userProfile = ref(null);
const isLoading = ref(true);
const localCard = ref({ ...props.card });

const distance = computed(() => {
  if (
    selectedLocation.value?.lat &&
    selectedLocation.value?.lon &&
    props.card.location.lat &&
    props.card.location.lon
  ) {
    const dist = calculateDistance(
      selectedLocation.value.lat,
      selectedLocation.value.lon,
      props.card.location.lat,
      props.card.location.lon
    );

    return dist === 0 ? 'Nearby' : dist + ' km';
  }
  return null;
});

const isInFavorites = computed(() => {
  return myFavourites.value.some((f) => f.id === props.card.id);
});

const categoryDetails = computed(() => {
  return (
    categories.find((cat) => cat.key === props.card.category) || {
      icon: 'fa-solid fa-tag',
      style:
        'linear-gradient(225deg, rgba(128, 128, 128, 1) 0%, rgba(128, 128, 128, 0) 30%, rgba(128, 128, 128, 0) 100%)',
    }
  );
});

const handleUpdateOffer = (offer) => {
  localCard.value = {
    ...localCard.value,
    ...offer,
  };
};

watch(
  () => props.card,
  (newCard) => {
    localCard.value = { ...newCard };
  },
  { deep: true }
);

const getAcceptedRequestsCount = () => {
  return (
    props.card.requests?.filter((request) => request.accepted)?.length || 0
  );
};

const getTimeLeft = () => {
  const totalHoursLeft =
    Math.max(
      0,
      new Date(props.card.createdAt).getTime() +
        props.card.duration * 60 * 60 * 1000 -
        new Date().getTime()
    ) /
    (60 * 60 * 1000);

  const days = Math.floor(totalHoursLeft / 24);
  const hours = Math.floor(totalHoursLeft % 24);

  if (isNaN(days) || isNaN(hours)) {
    return t('offers.card.timeNotSet');
  }

  if (days == 0 && hours == 0) {
    localCard.value.status = 'finished';
    return t('offers.card.expired');
  }

  if (days > 0) {
    return `${t('offers.card.timeLeft')}: ${days} day${days > 1 ? 's' : ''} ${hours} h`;
  } else {
    return `${t('offers.card.timeLeft')}: ${hours} h`;
  }
};

const handleLikeClick = async (neightbour) => {
  const offerRef = doc($firestore, 'offers', neightbour.id);
  const newLikes = neightbour.likes.includes(user.value?.uid)
    ? neightbour.likes.filter((id) => id !== user.value?.uid)
    : [...neightbour.likes, user.value?.uid];

  neightbour.likes = newLikes;
  await updateDoc(offerRef, { likes: newLikes });
};

const showComments = (neightbour) => {
  currentCardId.value = neightbour.id;
  isCommentsModalOpen.value = true;
};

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

const setCurrentChat = (neightbour) => {
  receiverId.value = neightbour.userId;
  showChatModal();
};

const fetchUserProfile = async () => {
  if (!props.card.userId) {
    isLoading.value = false;
    return;
  }

  try {
    isLoading.value = true;

    const profileDoc = await getDoc(
      doc($firestore, 'userProfiles', props.card.userId)
    );

    if (profileDoc.exists()) {
      userProfile.value = profileDoc.data();
    }
  } catch (error) {
    console.error('Error fetching user profile:', error);
  } finally {
    isLoading.value = false;
  }
};

watchEffect(() => {
  if (props.card.userId) {
    fetchUserProfile();
  }
});
</script>

<style lang="scss" scoped>
.neightbours-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;
  padding: 20px;
  overflow: hidden;

  &.is-loading {
    pointer-events: none;
  }
}

.user {
  display: flex;
  gap: 10px;
  align-items: center;

  &-info {
    width: 100%;
  }
}

.see-more {
  display: inline-block;
  color: var(--color-gray);
  font-style: italic;
  font-size: 14px;
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;
  padding: 1px 10px;
  margin-top: 5px;
}

.category {
  display: inline-block;
  color: var(--color-blue);
  text-transform: uppercase;
  background-color: var(--color-blue-light);
  font-size: 12px;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: 10px;
}

.location {
  color: var(--color-gray);
  font-style: italic;
  font-size: 14px;
  display: flex;
  gap: 10px;
}

.time-left {
  color: var(--color-gray);
  font-style: italic;
  font-size: 14px;
  font-weight: 600;
  display: flex;
  gap: 10px;
}

.category-corner {
  position: absolute;
  top: 20px;
  right: 20px;
  font-size: 24px;
  opacity: 0.7;

  span {
    color: rgba(0, 0, 0, 0.5);
  }
}
</style>
