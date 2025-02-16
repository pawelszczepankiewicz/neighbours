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
      <label>Location</label>
      <LocationAutocomplete @update:selected-location="setOfferLocation" />
      <p v-if="errors.locationError" class="error">
        {{ errors.locationError }}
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
      <label for="category">Duration</label>
      <select
        id="category"
        v-model="formData.duration"
        required
        class="category-select"
      >
        <option value="" disabled>Choose duration</option>
        <option
          v-for="duration in durations"
          :key="duration.label"
          :value="duration.value"
        >
          {{ duration.label }}
        </option>
      </select>
    </div>
    <div class="form-group">
      <label for="category">Number of participants</label>
      <select
        id="category"
        v-model="formData.participants"
        required
        class="category-select"
      >
        <option value="" disabled>Choose how many participants</option>
        <option
          v-for="participant in participants"
          :key="participant.label"
          :value="participant.value"
        >
          {{ participant.label }}
        </option>
      </select>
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

const durations = [
  { label: '1 hour', value: 1 },
  { label: '2 hours', value: 2 },
  { label: '3 hours', value: 3 },
  { label: '4 hours', value: 4 },
  { label: '5 hours', value: 5 },
  { label: '6 hours', value: 6 },
  { label: '7 hours', value: 7 },
  { label: '8 hours', value: 8 },
  { label: '9 hours', value: 9 },
  { label: '10 hours', value: 10 },
  { label: '11 hours', value: 11 },
  { label: '12 hours', value: 12 },
  { label: '1 day', value: 24 },
  { label: '3 days', value: 72 },
  { label: '7 days', value: 168 },
];

const participants = [
  { label: '1 person', value: 1 },
  { label: '2 people', value: 2 },
  { label: '3 people', value: 3 },
  { label: '4 people', value: 4 },
  { label: '5 people', value: 5 },
  { label: '6 people', value: 6 },
  { label: '7 people', value: 7 },
  { label: '8 people', value: 8 },
  { label: '9 people', value: 9 },
  { label: '10 people', value: 10 },
  { label: '20 people', value: 10 },
  { label: '30 people', value: 10 },
  { label: '50 people', value: 10 },
  { label: '75 people', value: 10 },
  { label: '100 people', value: 100 },
];

const formData = reactive({
  title: '',
  description: '',
  location: null,
  category: '',
  userImg: '',
  duration: '',
  participants: '',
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
    userName: user.value.displayName ?? 'Anonymous',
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
