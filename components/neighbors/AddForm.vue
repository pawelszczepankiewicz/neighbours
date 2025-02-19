<template>
  <form class="add-form" @submit.prevent="handleSubmit">
    <div
      class="offers-limit-info"
      :class="{ 'near-limit': userOffersCount >= 2 }"
    >
      <p v-if="!isLoading">
        You have {{ MAX_OFFERS - userOffersCount }} offer{{
          MAX_OFFERS - userOffersCount !== 1 ? 's' : ''
        }}
        left
      </p>
      <p v-else>Checking availability</p>
    </div>

    <div class="form-group">
      <label for="title">Title</label>
      <input
        id="title"
        v-model="formData.title"
        type="text"
        required
        maxlength="100"
        minlength="3"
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
        minlength="3"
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
          :value="category.key"
        >
          {{ category.value }}
        </option>
      </select>
    </div>

    <div class="form-group">
      <label for="duration">Duration</label>
      <select
        id="duration"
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
      <label for="participants">Number of participants</label>
      <select
        id="participants"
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

    <button
      type="submit"
      class="submit-btn"
      :disabled="userOffersCount >= MAX_OFFERS && !isSubmitting"
    >
      Add Offer
    </button>
  </form>
</template>

<script setup lang="ts">
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';

const { user } = useAuth();
const router = useRouter();
const { showToast } = useToast();
const { categories, durations, participants } = useOfferConstants();
const localePath = useLocalePath();
const isSubmitting = ref(false);

const MAX_OFFERS = 3;
const userOffersCount = ref(0);
const isLoading = ref(false);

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

const checkUserOffersCount = async () => {
  isLoading.value = true;

  if (!user.value) return;

  const { $firestore } = useNuxtApp();
  const offersRef = collection($firestore, 'offers');
  const q = query(
    offersRef,
    where('userId', '==', user.value.uid),
    where('archived', '==', false)
  );

  const querySnapshot = await getDocs(q);
  userOffersCount.value = querySnapshot.size;

  isLoading.value = false;
};

const setOfferLocation = (location: IqLocation) => {
  formData.location = location;
};

const handleSubmit = async () => {
  if (!user.value) return;

  const trimmedTitle = formData.title.trim();
  const trimmedDescription = formData.description.trim();

  if (trimmedTitle.length < 3) {
    errors.value.titleError = 'Title must be at least 3 characters long';

    return;
  }

  if (trimmedDescription.length < 3) {
    errors.value.descriptionError =
      'Description must be at least 3 characters long';
    return;
  }

  isSubmitting.value = true;

  // Check offers count
  await checkUserOffersCount();
  if (userOffersCount.value >= MAX_OFFERS) {
    showToast('You can only have up to 3 active offers at a time', 'error');
    isSubmitting.value = false;
    return;
  }

  if (!formData.location) {
    errors.value.locationError = 'Please select a location';
    isSubmitting.value = false;
    return;
  }

  const finalOfferData: Offer = {
    userId: user.value.uid,
    likes: [],
    createdAt: Date.now(),
    archived: false,
    ...formData,
  };

  try {
    const { $firestore } = useNuxtApp();
    const colRef = collection($firestore, 'offers');
    await addDoc(colRef, finalOfferData);
    router.push(localePath('/'));
    showToast('Operation successful!', 'success');
    isSubmitting.value = false;
  } catch (error) {
    console.error('Error adding offer:', error);
    showToast('Failed to add offer', 'error');
    isSubmitting.value = false;
  }
};

// Check offers count when component mounts
onMounted(() => {
  checkUserOffersCount();
});
</script>

<style lang="scss" scoped>
.add-form {
  max-width: 600px;
  margin: 0 auto;
}

.offers-limit-info {
  margin: 10px 0;
  padding: 10px;
  border-radius: 10px;
  background-color: var(--color-blue-light);

  p {
    margin: 0;
    font-size: 14px;
    font-weight: 600;
  }

  &.near-limit {
    background-color: #fff3cd;
    color: #856404;
  }
}

.form-group {
  margin: 20px 0;

  label {
    display: block;
    margin-bottom: 10px;
    font-weight: 600;
  }

  input,
  textarea {
    width: 100%;
    padding: 8px;
    border: 1px solid var(--color-gray-light);
    border-radius: 10px;
    font-size: 16px;

    &:focus {
      outline: none;
      border-color: var(--color-blue);
    }
  }
}

.category-select {
  width: 100%;
  padding: 8px;
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;
  font-size: 16px;

  &:focus {
    outline: none;
    border-color: var(--color-blue);
  }
}

.error {
  color: var(--color-red);
  font-style: italic;
  font-size: 14px;
  margin-top: 5px;
}
</style>
