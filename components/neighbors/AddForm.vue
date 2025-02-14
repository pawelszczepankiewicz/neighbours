<template>
  <form class="add-form" @submit.prevent="handleSubmit">
    <div class="form-group">
      <label for="title">Title</label>
      <input
        id="title"
        v-model="formData.title"
        type="text"
        required
        maxlength="100"
      />
      <p v-if="errors.titleError" class="error">{{ errors.titleError }}</p>
    </div>
    <div class="form-group">
      <label for="description">Description</label>
      <textarea
        id="description"
        v-model="formData.description"
        rows="4"
        required
        maxlength="250"
      ></textarea>
      <p v-if="errors.descriptionError" class="error">
        {{ errors.descriptionError }}
      </p>
    </div>
    <div class="form-group">
      <label for="category">Category</label>
      <select
        id="category"
        v-model="formData.category"
        required
        class="category-select"
      >
        <option value="" disabled>Select a category</option>
        <option
          v-for="category in categories"
          :key="category"
          :value="category"
        >
          {{ category }}
        </option>
      </select>
    </div>
    <div class="form-group">
      <label>Location</label>
      <LocationAutocomplete @update:selected-location="setOfferLocation" />
      <p v-if="errors.locationError" class="error">
        {{ errors.locationError }}
      </p>
    </div>
    <button type="submit" class="submit-btn">Add Offer</button>
  </form>
</template>

<script setup lang="ts">
import { collection, addDoc } from 'firebase/firestore';

const { user } = useAuth();
const router = useRouter();
const { showToast } = useToast();

const categories = [
  'Skill Exchange',
  'Community Support',
  'Social Activities',
  'Education & Mentoring',
  'Health & Wellness',
  'Creative Collaboration',
  'Sports & Recreation',
  'Professional Networking',
  'Cultural Exchange',
  'Volunteer Opportunities',
];

const formData = reactive({
  title: '',
  description: '',
  location: null,
  category: '',
  userImg: '',
});

const errors = ref({
  titleError: '',
  descriptionError: '',
  locationError: '',
});

const setOfferLocation = (location: IqLocation) => {
  formData.location = location;
};

const handleSubmit = async () => {
  if (!user.value) return;
  if (!formData.location) {
    errors.value.locationError = 'Please select a location';
    return;
  }

  const finalOfferData: Offer = {
    userId: user.value.uid,
    userName: user.value.displayName,
    photoURL: user.value.photoURL,
    likes: [],
    createdAt: Date.now(),
    archived: false,
    ...formData,
  };

  try {
    const { $firestore } = useNuxtApp();
    const colRef = collection($firestore, 'offers');
    await addDoc(colRef, finalOfferData);
    router.push('/');
    showToast('Operation successful!', 'success');
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error);
  }
};
</script>

<style lang="scss" scoped>
.form-group {
  margin: 10px 0;

  label {
    display: block;
    margin-bottom: 10px;
    font-weight: 600;
  }
}

.category-select {
  width: 100%;
  padding: 8px;
  border: 1px solid var(--color-gray-light);
  border-radius: 4px;
  font-size: 16px;

  &:focus {
    outline: none;
    border-color: var(--color-blue);
  }
}

.submit-btn {
  margin-top: 10px;
}
</style>
