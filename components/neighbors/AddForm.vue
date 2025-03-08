<template>
  <form class="add-form" @submit.prevent="handleSubmit">
    <!-- Email Verification Warning -->
    <div v-if="!isEmailVerified" class="email-verification-warning">
      <div class="warning-icon">
        <i class="fa-solid fa-envelope-circle-check"></i>
      </div>
      <div class="warning-content">
        <h3>
          {{
            $t('offers.form.emailVerification.title') ||
            'Email Verification Required'
          }}
        </h3>
        <p>
          {{
            $t('offers.form.emailVerification.message') ||
            'Please verify your email before adding new offers.'
          }}
        </p>
        <div class="warning-actions">
          <button
            class="resend-button"
            :disabled="resendingVerification"
            @click.prevent="resendVerificationEmail"
          >
            {{
              resendingVerification
                ? $t('offers.form.emailVerification.resending') || 'Sending...'
                : $t('offers.form.emailVerification.resend') ||
                  'Resend Verification Email'
            }}
          </button>
          <button class="refresh-button" @click.prevent="$router.go(0)">
            <i class="fa-solid fa-arrows-rotate"></i>
          </button>
        </div>
      </div>
    </div>

    <div
      v-else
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
      <label>{{ $t('offers.form.fields.date.label') }}</label>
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
      :disabled="
        !isEmailVerified || userOffersCount >= MAX_OFFERS || isSubmitting
      "
    >
      {{ $t('offers.form.submit') }}
    </button>
  </form>
</template>

<script setup lang="ts">
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { getAuth, sendEmailVerification } from 'firebase/auth';

const { t } = useI18n();
const { user } = useAuth();
const { showToast } = useToast();
const { categories, durations, participants } = useOfferConstants();
const localePath = useLocalePath();
const router = useRouter();

const MAX_OFFERS = 5;
const isSubmitting = ref(false);
const userOffersCount = ref(0);
const isLoading = ref(false);
const resendingVerification = ref(false);

// Check if email is verified
const isEmailVerified = computed(() => {
  return user.value?.emailVerified === true;
});

// Function to resend verification email
const resendVerificationEmail = async () => {
  if (!user.value || resendingVerification.value) return;

  resendingVerification.value = true;
  try {
    const auth = getAuth();
    await sendEmailVerification(auth.currentUser);
    showToast(
      t('offers.form.emailVerification.resendSuccess') ||
        'Verification email sent! Please check your inbox.',
      'success'
    );
  } catch (error) {
    messageLogger('Error sending verification email:', error);
    showToast(
      t('offers.form.emailVerification.resendError') ||
        'Could not send verification email. Please try again later.',
      'error'
    );
  } finally {
    resendingVerification.value = false;
  }
};

const formData = reactive({
  title: '',
  description: '',
  location: null,
  category: '',
  userImg: '',
  duration: '',
  date: '',
  time: '', // Add time field
  participants: '',
});

const errors = ref({
  titleError: '',
  descriptionError: '',
  locationError: '',
});

const minDate = computed(() => {
  const today = new Date();
  return today.toISOString().split('T')[0];
});

const checkUserOffersCount = async () => {
  isLoading.value = true;

  if (!user.value) return;

  const { $firestore } = useNuxtApp();
  const offersRef = collection($firestore, 'offers');
  const q = query(
    offersRef,
    where('userId', '==', user.value.uid),
    where('archived', '==', false),
    where('status', '!=', 'finished')
  );

  const querySnapshot = await getDocs(q);
  userOffersCount.value = querySnapshot.size;

  isLoading.value = false;
};

const setOfferLocation = (location: IqLocation) => {
  formData.location = location;
};

const handleSubmit = async () => {
  // Add verification check
  if (!isEmailVerified.value) {
    showToast(
      t('offers.form.emailVerification.required') ||
        'Please verify your email before adding new offers.',
      'error'
    );
    return;
  }

  isSubmitting.value = true;

  if (!user.value) return;

  const trimmedTitle = formData.title.trim();
  const trimmedDescription = formData.description.trim();

  // Combine date and time
  const combinedDateTime = new Date(`${formData.date}T${formData.time}`);
  const now = new Date();
  now.setHours(0, 0, 0, 0);

  if (combinedDateTime < now) {
    showToast(t('offers.errors.date.past'), 'error');
    isSubmitting.value = false;
    return;
  }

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
    date: combinedDateTime.getTime(), // Store as timestamp
  };

  try {
    const { $firestore } = useNuxtApp();
    const colRef = collection($firestore, 'offers');
    await addDoc(colRef, finalOfferData);
    router.push(localePath('/'));
    showToast(t('offers.form.success'), 'success');
    isSubmitting.value = false;
  } catch (error) {
    messageLogger('Error adding offer:', error);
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

.date-input {
  width: 100%;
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

  // Improve date picker appearance in different browsers
  &::-webkit-calendar-picker-indicator {
    cursor: pointer;
    padding: 5px;
    position: relative;
    background-color: transparent;
  }

  &::-webkit-datetime-edit {
    padding: 0;
  }

  &::-webkit-datetime-edit-fields-wrapper {
    padding: 0;
  }
}

.error {
  color: var(--color-red);
  font-style: italic;
  font-size: 14px;
  margin-top: 5px;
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

  // Improve date/time picker appearance in different browsers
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

.email-verification-warning {
  margin-bottom: 20px;
  padding: 15px;
  background-color: var(--color-green-max-light);
  border-radius: 10px;
  display: flex;
  gap: 15px;
  align-items: center;
}

.warning-icon {
  font-size: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 40px;
}

.warning-content {
  flex: 1;

  h3 {
    margin: 0 0 5px 0;
    font-size: 16px;
  }

  p {
    margin: 0 0 12px 0;
    font-size: 14px;
  }
}

.warning-actions {
  display: flex;
  gap: 5px;

  .refresh-button {
    width: min-content;
  }
}

.resend-button {
  border: none;
  border-radius: 5px;
  padding: 8px 12px;
  font-size: 13px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}
</style>
