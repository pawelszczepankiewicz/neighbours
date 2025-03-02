<template>
  <form class="edit-form" @submit.prevent="handleSubmit">
    <div class="form-group">
      <label for="title">{{ $t('offers.edit.form.fields.title.label') }}</label>
      <input
        id="title"
        v-model="formData.title"
        type="text"
        required
        maxlength="100"
        minlength="3"
      />
      <p v-if="errors.titleError" class="error">
        {{ $t('offers.edit.form.fields.title.error') }}
      </p>
    </div>

    <div class="form-group">
      <label for="description">{{
        $t('offers.edit.form.fields.description.label')
      }}</label>
      <textarea
        id="description"
        v-model="formData.description"
        rows="4"
        required
        maxlength="250"
        minlength="3"
      ></textarea>
      <p v-if="errors.descriptionError" class="error">
        {{ $t('offers.edit.form.fields.description.error') }}
      </p>
    </div>

    <div class="form-group">
      <label>{{ $t('offers.edit.form.fields.location.label') }}</label>
      <LocationAutocomplete
        :initial-location="formData.location"
        @update:selected-location="setOfferLocation"
      />
      <p v-if="errors.locationError" class="error">
        {{ $t('offers.edit.form.fields.location.error') }}
      </p>
    </div>

    <div class="form-group">
      <label for="category">{{
        $t('offers.edit.form.fields.category.label')
      }}</label>
      <select
        id="category"
        v-model="formData.category"
        required
        class="category-select"
      >
        <option value="" disabled>
          {{ $t('offers.edit.form.fields.category.placeholder') }}
        </option>
        <option
          v-for="category in categories"
          :key="category.key"
          :value="category.key"
        >
          {{ category.value }}
        </option>
      </select>
    </div>

    <!-- <div class="form-group">
      <label>{{ $t('offers.edit.form.fields.date.label') }}</label>
      <div class="datetime-input-container">
        <input
          id="date"
          v-model="formData.date"
          type="date"
          required
          class="date-input"
          :min="minDate"
        />
        <input
          id="time"
          v-model="formData.time"
          type="time"
          required
          class="time-input"
        />
      </div>
      <p v-if="errors.dateError" class="error">
        {{ $t('offers.edit.form.fields.date.error') }}
      </p>
    </div> -->

    <div class="form-group">
      <label for="duration">{{
        $t('offers.edit.form.fields.duration.label')
      }}</label>
      <select
        id="duration"
        v-model="formData.duration"
        required
        class="category-select"
      >
        <option value="" disabled>
          {{ $t('offers.edit.form.fields.duration.placeholder') }}
        </option>
        <option
          v-for="durationOption in durations"
          :key="durationOption.value"
          :value="durationOption.value"
        >
          {{ durationOption.label }}
        </option>
      </select>
    </div>

    <div class="form-group">
      <label for="participants">{{
        $t('offers.edit.form.fields.participants.label')
      }}</label>
      <select
        id="participants"
        v-model="formData.participants"
        required
        class="category-select"
      >
        <option value="" disabled>
          {{ $t('offers.edit.form.fields.participants.placeholder') }}
        </option>
        <option
          v-for="participantOption in participants"
          :key="participantOption.value"
          :value="participantOption.value"
        >
          {{ participantOption.label }}
        </option>
      </select>
    </div>

    <div class="button-group">
      <button type="submit" class="submit-btn">
        {{ $t('offers.edit.form.buttons.update') }}
      </button>
      <button type="button" class="cancel-btn" @click="handleCancel">
        {{ $t('offers.edit.form.buttons.cancel') }}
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
const { t } = useI18n();

const { categories, durations, participants } = useOfferConstants();

const formData = reactive({
  title: '',
  description: '',
  location: null,
  category: '',
  duration: '',
  date: '',
  time: '',
  participants: '',
});

const errors = ref({
  titleError: '',
  descriptionError: '',
  locationError: '',
  dateError: '',
});

// const minDate = computed(() => {
//   const today = new Date();
//   return today.toISOString().split('T')[0];
// });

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

      // Convert timestamp to date and time
      // const offerDate = new Date(data.date);

      // Update formData with existing values
      formData.title = data.title;
      formData.description = data.description;
      formData.location = data.location;
      formData.category = data.category;
      formData.duration = data.duration;
      formData.participants = data.participants;
      // formData.date = offerDate.toISOString().split('T')[0];
      // formData.time = offerDate.toISOString().split('T')[1].slice(0, 5);
    } else {
      showToast(t('offers.edit.notifications.notFound'), 'error');
      router.push(localePath('/my-offers'));
    }
  } catch (error) {
    messageLogger('Error fetching offer:', error);
    showToast(t('offers.edit.notifications.loadError'), 'error');
  }
};

const handleSubmit = async () => {
  if (!user.value) return;

  // Reset errors
  errors.value = {
    titleError: '',
    descriptionError: '',
    locationError: '',
    dateError: '',
  };

  // Validate inputs
  if (formData.title.trim().length < 3) {
    errors.value.titleError = t('offers.form.errors.title.minLength');
    return;
  }

  if (formData.description.trim().length < 3) {
    errors.value.descriptionError = t(
      'offers.form.errors.description.minLength'
    );
    return;
  }

  if (!formData.location) {
    errors.value.locationError = t('offers.form.errors.location.required');
    return;
  }

  // Combine date and time
  // const combinedDateTime = new Date(`${formData.date}T${formData.time}`);
  // const now = new Date();
  // now.setHours(0, 0, 0, 0);

  // if (combinedDateTime < now) {
  //   errors.value.dateError = t('offers.form.errors.date.past');
  //   return;
  // }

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
      // date: combinedDateTime.getTime(),
      updatedAt: Date.now(),
    });

    router.push(localePath(`/my-offers`));
    showToast(t('offers.edit.notifications.updateSuccess'), 'success');
  } catch (error) {
    messageLogger('Error updating offer:', error);
    showToast(t('offers.edit.notifications.updateError'), 'error');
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

.datetime-input-container {
  display: flex;
  gap: 10px;
  width: 100%;
}

.date-input,
.time-input {
  flex: 1;
  padding: 8px;
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;
  font-size: 16px;
  font-family: inherit;
  cursor: pointer;
  background-color: white;

  &:focus {
    outline: none;
    border-color: var(--color-blue);
  }

  &::-webkit-calendar-picker-indicator,
  &::-webkit-datetime-edit-fields-wrapper {
    cursor: pointer;
    padding: 5px;
    position: relative;
    background-color: transparent;
  }
}

.time-input {
  max-width: 150px;
}

.datetime-input-container {
  display: flex;
  gap: 10px;
  width: 100%;
}

.date-input,
.time-input {
  flex: 1;
  padding: 8px;
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;
  font-size: 16px;
  font-family: inherit;
  cursor: pointer;
  background-color: white;

  &:focus {
    outline: none;
    border-color: var(--color-blue);
  }

  &::-webkit-calendar-picker-indicator,
  &::-webkit-datetime-edit-fields-wrapper {
    cursor: pointer;
    padding: 5px;
    position: relative;
    background-color: transparent;
  }
}

.time-input {
  max-width: 150px;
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
