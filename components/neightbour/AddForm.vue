<!-- components/AddForm.vue -->
<template>
  <form class="add-form" @submit.prevent="handleSubmit">
    <div class="form-group">
      <label for="title">Title</label>
      <input id="title" v-model="formData.title" type="text" required />
    </div>
    <div class="form-group">
      <label for="description">Description</label>
      <textarea
        id="description"
        v-model="formData.description"
        rows="4"
        required
      ></textarea>
    </div>
    <div class="form-group">
      <label>Location</label>
      <LocationAutocomplete @update:selected-location="setOfferLocation" />
    </div>
    <button type="submit" class="submit-btn">Add Offer</button>
  </form>
</template>

<script setup lang="ts">
const { user } = useAuth();

const formData = reactive({
  title: '',
  description: '',
  userId: user.value.uid,
  userName: user.value.displayName,
  location: null,
  userRating: 0,
  userImg: '',
  comments: [],
});

const setOfferLocation = (location) => {
  formData.location = location;
};

const handleSubmit = () => {
  // eslint-disable-next-line no-console
  console.log({
    offerId: user.value.uid + Date.now(), // Using timestamp as temporary ID
    ...formData,
  });
};
</script>

<style lang="scss" scoped>
.form-group {
  margin: 10px 0;

  label {
    display: block;
    margin-bottom: 5px;
    font-weight: 600;
  }
}
</style>
