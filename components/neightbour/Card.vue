<template>
  <section class="neightbours">
    <div
      v-for="neightbour in cardsList"
      :key="neightbour.offerId"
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
        ><span class="user-rating-value">{{ neightbour.userRating }}/5</span>
      </div>
      <h2>{{ neightbour.title }}</h2>
      <p>{{ neightbour.description }}</p>
      <p>{{ neightbour.location.address.city }}</p>
      <p>{{ getDistance(neightbour.location) ?? 'select a location' }}</p>
      <div class="interactions">
        <span
          :class="[
            'fa-regular',
            myFavourites.some((f) => f.offerId === neightbour.offerId)
              ? 'fa-solid fa-heart'
              : 'fa-regular fa-heart',
          ]"
          @click="addToFavorites(neightbour)"
        ></span>
        <span
          class="fa-regular fa-message"
          @click="showComments(neightbour)"
        ></span>
        <span class="fa-regular fa-comments"></span>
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
const props = defineProps({
  cardsList: {
    type: Array,
    default: () => [],
  },
});

const selectedLocation = useState('selectedLocation');
const myFavourites = useState('myFavourites');
const currentCardId = ref(null);

const isModalOpen = ref(false);

const currentCardList = computed(() => {
  return props.cardsList.find((card) => card.offerId === currentCardId.value);
});

const showComments = (neightbour) => {
  currentCardId.value = neightbour.offerId;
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

const addToFavorites = (neightbour) => {
  const index = myFavourites.value.findIndex(
    (item) => item.offerId === neightbour.offerId
  );
  if (index === -1) {
    myFavourites.value.push(neightbour);
  } else {
    myFavourites.value.splice(index, 1);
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
</style>
