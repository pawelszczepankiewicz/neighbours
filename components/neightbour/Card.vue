<template>
  <div
    v-for="neightbour in neightbours"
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
    <div class="user-rating">{{ neightbour.userRating }}/5</div>
    <h2>{{ neightbour.title }}</h2>
    <p>{{ neightbour.description }}</p>
    <p>{{ neightbour.location.address.city }}</p>
    <p>{{ getDistance(neightbour.location) ?? 'select a location' }}</p>
    <div class="inreactions">
      <span class="fa-regular fa-heart"></span>
      <span class="fa-regular fa-message"></span>
      <span class="fa-regular fa-comments"></span>
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  middleware: 'auth',
});

const selectedLocation = useState('selectedLocation');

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

const neightbours = ref([
  {
    offerId: 1,
    title: 'Come grab a juice with me',
    description: 'I need a jucie! I have a jucie!',
    userId: 1,
    userName: 'John Doe',
    location: {
      address: {
        city: 'Zabrze',
      },
      lat: '50.3036116',
      lon: '18.78436452',
    },
    userRating: 4,
    userImg: '',
  },
]);
</script>

<style lang="scss" scoped>
.neightbours-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;
  padding: 20px;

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
  }
}
</style>
