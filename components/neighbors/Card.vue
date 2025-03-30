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
      <div v-if="card.archived" :class="{ archived: card.archived }">
        {{ $t('common.archived') }}
      </div>
      <div v-if="!$route.path.includes('/my-offers')" class="category-corner">
        <span :class="categoryDetails.icon"></span>
      </div>

      <NeighborsDeleteEdit :card="card" />

      <div class="user">
        <NeighborsImage
          :user-photo="userProfile?.photoURL"
          :width="50"
          :height="50"
        />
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

      <div @click="navigateToOffer(card)">
        <h2>
          {{ card.title
          }}<i
            class="see-more fa-solid fa-arrow-up-right-from-square fa-xs"
          ></i>
        </h2>
      </div>

      <div>
        <p class="category">
          {{
            categories.find((cat) => cat.key === card.category)?.value ??
            'no category'
          }}
        </p>
      </div>
      <h4 class="card-description">{{ card.description }}</h4>

      <NeighborsMap :card="card" @click="navigateToOffer(card)" />

      <div class="location-participants" @click="navigateToOffer(card)">
        <div class="location tile">
          <i class="fa-regular fa-map"></i>
          <p>{{ card.location.address.name }}</p>
          <!-- &#x2022;
          <p>{{ distance ?? $t('offers.selectLocation') }}</p> -->
        </div>
        <div class="participants tile">
          <i class="fa-regular fa-circle-user"></i>
          <p>{{ getAcceptedRequestsCount() }}/{{ card.participants ?? 1 }}</p>
        </div>
      </div>

      <div class="duration-time" @click="navigateToOffer(card)">
        <div class="time-left tile">
          <i class="fa-regular fa-hourglass"></i>
          <p>{{ $t('offers.card.timeLeft') }}:<br />{{ getTimeLeft() }}</p>
        </div>
        <div class="duration tile">
          <i class="fa-regular fa-clock"></i>
          <p>{{ $t('offers.card.duration') }}:<br />{{ getDuration() }}</p>
        </div>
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
      >
        <div
          v-if="!$route.path.includes('/offer/') && card.userId !== user?.uid"
          class="join-button"
          @click="navigateToOffer(card)"
        >
          <span v-if="!hasJoinedActivity" class="join">{{
            $t('offers.card.join')
          }}</span>
          <span v-else class="joined">{{ $t('offers.card.joined') }}</span>
        </div>
      </NeighborsInteractions>

      <NeighborsIncomingRequests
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
const router = useRouter();
const route = useRoute();

const receiverId = useState('receiverId');
const myFavourites = useState('myFavourites');
const { t } = useI18n();

const currentCardId = ref(null);
const isCommentsModalOpen = ref(false);
const userProfile = ref(null);
const isLoading = ref(true);
const localCard = ref({ ...props.card });

const isInFavorites = computed(() => {
  return myFavourites.value.some((f) => f.id === props.card.id);
});

const hasJoinedActivity = computed(() => {
  if (!user.value?.uid || !props.card.requests) return false;

  // Check if the current user has an accepted request for this activity
  return props.card.requests.some(
    (request) => request.userId === user.value.uid && request.accepted === true
  );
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

const navigateToOffer = (card) => {
  if (!route.fullPath.includes('/offer/')) {
    router.push(localePath(`/offer/${card.id}`));
  }
};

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
  const now = new Date().getTime();
  const startDate = new Date(props.card.date).getTime();
  const duration = (props.card.duration || 0) * 60 * 60 * 1000; // Convert hours to milliseconds
  const endDate = startDate + duration;

  // Check if the event is ongoing
  if (now >= startDate && now <= endDate) {
    return t('offers.card.ongoing');
  }

  // Calculate time left before the event starts
  const timeLeft = Math.max(0, startDate - now);

  // Convert milliseconds to days, hours, and minutes
  const totalMinutes = timeLeft / (60 * 1000);
  const days = Math.floor(totalMinutes / (24 * 60));
  const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
  const minutes = Math.floor(totalMinutes % 60);

  // Check if date is not set
  if (isNaN(days) || isNaN(hours) || isNaN(minutes)) {
    return t('offers.card.timeNotSet');
  }

  // Check if event is expired
  if (now > endDate) {
    return t('offers.card.expired');
  }

  // Format time left
  if (days > 0) {
    return ` ${t('time.days', days)} ${hours} h`;
  } else if (hours > 0) {
    return ` ${t('time.hours', hours)} ${minutes} min`;
  } else {
    return ` ${minutes} min`;
  }
};

const getDuration = () => {
  const hours = props.card.duration;

  if (!hours || isNaN(hours)) {
    return t('offers.card.durationNotSet');
  }

  if (hours < 24) {
    return `${t('time.hours', hours)}`;
  } else {
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;

    if (remainingHours === 0) {
      return `${t('time.days', days)}`;
    } else {
      return `${t('time.days', days)} ${t('time.hours', remainingHours)}`;
    }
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
    messageLogger('Error fetching user profile:', error);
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

.card-description {
  font-weight: 600;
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
  font-size: 14px;
  padding: 1px 5px;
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
  border-radius: 5px;
}

.location-participants {
  display: flex;
  gap: 10px;
}

.duration-time {
  display: flex;
  gap: 10px;
}

.tile {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: var(--color-black);
  border-radius: 5px;
  padding: 10px 5px;
  font-size: 14px;
  flex: 1 1 0px;
  text-align: center;
  gap: 5px;
  min-height: 75px;
  background-color: var(--color-blue-light);

  i {
    color: var(--color-blue);
    font-size: 18px;
  }
}

.join-button {
  display: inline-block;
  color: var(--color-blue);
  text-transform: uppercase;
  font-size: 12px;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: 5px;
  background-color: var(--color-blue-light);

  .join {
    color: var(--color-blue);
  }

  .joined {
    color: var(--color-green);
  }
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

.archived {
  position: absolute;
  width: 150px;
  height: 150px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.2);
  border: 1px solid var(--color-gray-light);
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: 600;
  font-size: 24px;
  backdrop-filter: blur(3px);
}
</style>
