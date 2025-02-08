<template>
  <section class="neightbours">
    <div
      v-for="neightbour in cardsList"
      :key="neightbour.id"
      class="neightbours-card"
    >
      <div class="user">
        <p class="user-image">
          <img
            v-if="neightbour.userImg"
            :src="neightbour.userImg"
            alt="User Image"
          />
          <span v-else class="fa-regular fa-user"></span>
        </p>
        <p>{{ neightbour.userName }}</p>
      </div>

      <h2>{{ neightbour.title }}</h2>
      <div class="user-rating">
        <span
          v-for="n in 5"
          :key="n"
          :class="
            n <= neightbour.userRating
              ? 'fa-solid fa-star'
              : 'fa-regular fa-star'
          "
        ></span
        ><span class="user-rating-value">{{ neightbour.userRating }}</span>
      </div>
      <h2>{{ neightbour.title }}</h2>
      <p>{{ neightbour.description }}</p>
      <p>{{ neightbour.location.address.name }}</p>
      <p>{{ getDistance(neightbour.location) ?? 'select a location' }}</p>
      <div class="interactions">
        <span
          :class="[
            'fa-regular',
            myFavourites.some((f) => f.id === neightbour.id)
              ? 'fa-solid fa-heart'
              : 'fa-regular fa-heart',
          ]"
          @click="addToFavorites(neightbour)"
        ></span>
        <span
          class="fa-regular fa-message"
          @click="showComments(neightbour)"
        ></span>
        <span
          class="fa-regular fa-comments"
          @click="setCurrentChat(neightbour)"
        ></span>
      </div>
    </div>
    <BaseModal v-model="isModalOpen" @closed="handleModalClose">
      <NeightbourComments
        :current-card="currentCardList"
        :current-card-id="currentCardId"
      />
    </BaseModal>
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

const currentCardId = ref(null);

const isModalOpen = ref(false);

const currentCardList = computed(() => {
  return props.cardsList.find((card) => card.id === currentCardId.value);
});

const setCurrentChat = (neightbour) => {
  receiverId.value = neightbour.userId;
  showChatModal();
};

const showComments = (neightbour) => {
  currentCardId.value = neightbour.id;
  isModalOpen.value = true;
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
</script>

<style lang="scss" scoped>
.neightbours {
  display: flex;
  flex-direction: column;
  gap: 20px;

  &-card {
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
      border: 1px solid var(--color-gray-light);
      border-radius: 50%;
      width: 30px;
      height: 30px;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    &-rating {
      &-value {
        margin-left: 5px;
      }
    }
  }
}

.interactions {
  align-self: flex-end;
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
</style>
