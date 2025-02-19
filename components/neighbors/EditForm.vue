<template>
  <form class="edit-form" @submit.prevent="handleSubmit">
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
      <LocationAutocomplete
        :initial-location="formData.location"
        @update:selected-location="setOfferLocation"
      />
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

    <div class="button-group">
      <button type="submit" class="submit-btn">Update Offer</button>
      <button type="button" class="cancel-btn" @click="handleCancel">
        Cancel
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { doc, updateDoc, getDoc } from 'firebase/firestore';

const props = defineProps({
  offerId: {
    type: String,
    required: true,
  },
});

const { user } = useAuth();
const router = useRouter();
const { showToast } = useToast();
const localePath = useLocalePath();

const { categories, durations, participants } = useOfferConstants();

const formData = reactive({
  title: '',
  description: '',
  location: null,
  category: '',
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

// Fetch existing offer data
const fetchOfferData = async () => {
  try {
    const { $firestore } = useNuxtApp();
    const docRef = doc($firestore, 'offers', props.offerId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      // Update formData with existing values
      formData.title = data.title;
      formData.description = data.description;
      formData.location = data.location;
      formData.category = data.category;
      formData.duration = data.duration;
      formData.participants = data.participants;
    } else {
      showToast('Offer not found', 'error');
      router.push(localePath('/'));
    }
  } catch (error) {
    console.error('Error fetching offer:', error);
    showToast('Error loading offer data', 'error');
  }
};

const handleSubmit = async () => {
  if (!user.value) return;
  if (!formData.location) {
    errors.value.locationError = 'Please select a location';
    return;
  }

  try {
    const { $firestore } = useNuxtApp();
    const docRef = doc($firestore, 'offers', props.offerId);

    await updateDoc(docRef, {
      title: formData.title,
      description: formData.description,
      location: formData.location,
      category: formData.category,
      duration: formData.duration,
      participants: formData.participants,
      updatedAt: Date.now(),
    });

    router.push(localePath(`/offer/${props.offerId}`));
    showToast('Offer updated successfully!', 'success');
  } catch (error) {
    console.error('Error updating offer:', error);
    showToast('Error updating offer', 'error');
  }
};

const handleCancel = () => {
  router.back();
};

// Load existing offer data when component mounts
onMounted(fetchOfferData);
</script>

<style lang="scss" scoped>
.edit-form {
  max-width: 800px;
  margin: 0 auto;
}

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
  border-radius: 10px;
  font-size: 16px;

  &:focus {
    outline: none;
    border-color: var(--color-blue);
  }
}

.button-group {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.cancel-btn {
  background-color: var(--color-gray-light);
  color: var(--color-gray-dark);

  &:hover {
    background-color: var(--color-gray);
  }
}

.error {
  color: var(--color-red);
  font-size: 0.875rem;
  margin-top: 4px;
}
</style>
