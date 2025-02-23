<template>
  <form class="add-form" @submit.prevent="handleSubmit">
    <div
      class="offers-limit-info"
      :class="{ 'near-limit': userOffersCount >= 2 }"
    >
      <p v-if="!isLoading">
        {{
          $t('offers.limits.remaining', { count: MAX_OFFERS - userOffersCount })
        }}
      </p>
      <p v-else>{{ $t('offers.limits.checking') }}</p>
    </div>

    <div class="form-group">
      <label for="title">{{ $t('offers.form.fields.title.label') }}</label>
      <input
        id="title"
        v-model="formData.title"
        type="text"
        required
        maxlength="100"
        minlength="3"
        :placeholder="$t('offers.form.fields.title.placeholder')"
      />
      <p v-if="errors.titleError" class="error">
        {{ $t('offers.form.fields.title.error') }}
      </p>
    </div>

    <div class="form-group">
      <label for="description">{{
        $t('offers.form.fields.description.label')
      }}</label>
      <textarea
        id="description"
        v-model="formData.description"
        rows="4"
        required
        maxlength="250"
        minlength="3"
        :placeholder="$t('offers.form.fields.description.placeholder')"
      ></textarea>
      <p v-if="errors.descriptionError" class="error">
        {{ $t('offers.form.fields.description.error') }}
      </p>
    </div>

    <div class="form-group">
      <label>{{ $t('offers.form.fields.location.label') }}</label>
      <LocationAutocomplete @update:selected-location="setOfferLocation" />
      <p v-if="errors.locationError" class="error">
        {{ $t('offers.form.fields.location.error') }}
      </p>
    </div>

    <div class="form-group">
      <label for="category">{{
        $t('offers.form.fields.category.label')
      }}</label>
      <select
        id="category"
        v-model="formData.category"
        required
        class="category-select"
      >
        <option value="" disabled>
          {{ $t('offers.form.fields.category.placeholder') }}
        </option>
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
      <label for="duration">{{
        $t('offers.form.fields.duration.label')
      }}</label>
      <select
        id="duration"
        v-model="formData.duration"
        required
        class="category-select"
      >
        <option value="" disabled>
          {{ $t('offers.form.fields.duration.placeholder') }}
        </option>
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
      <label for="participants">{{
        $t('offers.form.fields.participants.label')
      }}</label>
      <select
        id="participants"
        v-model="formData.participants"
        required
        class="category-select"
      >
        <option value="" disabled>
          {{ $t('offers.form.fields.participants.placeholder') }}
        </option>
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
      :disabled="userOffersCount >= MAX_OFFERS || isSubmitting"
    >
      {{ $t('offers.form.submit') }}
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
const { t } = useI18n();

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
  isSubmitting.value = true;

  if (!user.value) return;

  const trimmedTitle = formData.title.trim();
  const trimmedDescription = formData.description.trim();

  if (trimmedTitle.length < 3) {
    errors.value.titleError = t('offers.errors.title.minLength');
    isSubmitting.value = false;
    return;
  }

  if (trimmedDescription.length < 3) {
    errors.value.descriptionError = t('offers.errors.description.minLength');
    isSubmitting.value = false;
    return;
  }

  // Check offers count
  await checkUserOffersCount();
  if (userOffersCount.value >= MAX_OFFERS) {
    showToast($t('offers.limits.error'), 'error');
    isSubmitting.value = false;
    return;
  }

  if (!formData.location) {
    errors.value.locationError = t('offers.errors.location.required');
    isSubmitting.value = false;
    return;
  }

  const finalOfferData: Offer = {
    userId: user.value.uid,
    likes: [],
    createdAt: Date.now(),
    archived: false,
    status: 'open',
    ...formData,
  };

  try {
    const { $firestore } = useNuxtApp();
    const colRef = collection($firestore, 'offers');
    await addDoc(colRef, finalOfferData);
    router.push(localePath('/'));
    showToast(t('offers.form.success'), 'success');
    isSubmitting.value = false;
  } catch (error) {
    console.error('Error adding offer:', error);
    showToast(t('offers.form.error'), 'error');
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
