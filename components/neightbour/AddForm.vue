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
      <LocationAutocomplete />
    </div>
    <button type="submit" class="submit-btn">Add Offer</button>
  </form>
</template>

<script setup lang="ts">
const formData = reactive({
  title: '',
  description: '',
  userId: 1, // Hardcoded for now
  userName: 'John Doe', // Hardcoded for now
  location: {
    address: {
      city: '',
    },
    lat: '',
    lon: '',
  },
  userRating: 4, // Hardcoded for now
  userImg: '',
  comments: [],
});

const handleSubmit = () => {
  //   console.log({
  //     offerId: Date.now(), // Using timestamp as temporary ID
  //     ...formData,
  //   });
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
