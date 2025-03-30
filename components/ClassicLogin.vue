<template>
  <div class="auth-card">
    <!-- Add modals for each policy -->
    <BaseModal
      v-model="modals.terms"
      :title="$t('auth.form.policies.terms.link')"
      set-yinset-auto
      max-height="80vh"
    >
      <TermsPage />
    </BaseModal>

    <BaseModal
      v-model="modals.privacy"
      :title="$t('auth.form.policies.privacy.link')"
      set-yinset-auto
      max-height="80vh"
    >
      <PrivacyPage />
    </BaseModal>

    <BaseModal
      v-model="modals.cookies"
      :title="$t('auth.form.policies.cookies.link')"
      set-yinset-auto
      max-height="80vh"
    >
      <CookiesPage />
    </BaseModal>

    <BaseModal
      v-model="showResetPasswordModal"
      set-yinset-auto
      max-height="80vh"
      :title="$t('auth.resetPassword')"
      ><PasswordReset
    /></BaseModal>

    <h2 class="auth-card__title">
      {{ $t(`auth.titles.${isLogin ? 'login' : 'register'}`) }}
    </h2>
    <p class="auth-card__subtitle">
      {{ $t(`auth.subtitles.${isLogin ? 'login' : 'register'}`) }}
    </p>

    <LocaleSwitcher class="auth-card__locale" />

    <form class="auth-form" @submit.prevent="handleSubmit">
      <div class="auth-input">
        <label for="email" class="auth-input__label">{{
          $t('auth.form.email.label')
        }}</label>
        <input
          id="email"
          v-model="email"
          type="email"
          class="auth-input__field"
          :class="{ 'auth-input__field--error': errors.email }"
          autocomplete="email"
          required
        />
        <p v-if="errors.email" class="auth-input__error">{{ errors.email }}</p>
      </div>

      <div class="auth-input">
        <label for="password" class="auth-input__label">{{
          $t('auth.form.password.label')
        }}</label>

        <div class="password-input-wrapper">
          <input
            id="password"
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            class="auth-input__field"
            :class="{ 'auth-input__field--error': errors.password }"
            :autocomplete="isLogin ? 'current-password' : 'new-password'"
            required
          />
          <div
            type="button"
            class="password-toggle"
            aria-label="Toggle password visibility"
            @click="togglePasswordVisibility"
          >
            <i
              :class="
                showPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'
              "
            ></i>
          </div>
        </div>

        <p v-if="errors.password" class="auth-input__error">
          {{ errors.password }}
        </p>
      </div>

      <div v-if="!isLogin" class="auth-input">
        <label for="confirmPassword" class="auth-input__label">
          {{ $t('auth.form.confirmPassword.label') }}
        </label>

        <div class="password-input-wrapper">
          <input
            id="confirmPassword"
            v-model="confirmPassword"
            :type="showConfirmPassword ? 'text' : 'password'"
            class="auth-input__field"
            :class="{ 'auth-input__field--error': errors.confirmPassword }"
            autocomplete="new-password"
            required
          />
          <div
            type="button"
            class="password-toggle"
            aria-label="Toggle confirm password visibility"
            @click="toggleConfirmPasswordVisibility"
          >
            <i
              :class="
                showConfirmPassword
                  ? 'fa-solid fa-eye-slash'
                  : 'fa-solid fa-eye'
              "
            ></i>
          </div>
        </div>

        <p v-if="errors.confirmPassword" class="auth-input__error">
          {{ errors.confirmPassword }}
        </p>
      </div>
      <div v-if="!isLogin" class="auth-input">
        <label for="username" class="auth-input__label">
          {{ $t('auth.form.username.label') }}
        </label>
        <input
          id="username"
          v-model="username"
          type="text"
          class="auth-input__field"
          :class="{ 'auth-input__field--error': errors.username }"
          required
          autocomplete="username"
          minlength="3"
          maxlength="20"
        />
        <p v-if="errors.username" class="auth-input__error">
          {{ errors.username }}
        </p>
      </div>

      <div v-if="!isLogin" class="auth-policies">
        <div class="policy-checkbox">
          <input
            id="terms"
            v-model="policies.terms"
            type="checkbox"
            required
            :class="{ 'checkbox-error': errors.policies }"
          />
          <label for="terms">
            {{ $t('auth.form.policies.terms.label') }}
            <a
              href="#"
              class="policy-link"
              @click.prevent="modals.terms = true"
            >
              {{ $t('auth.form.policies.terms.link') }}
            </a>
          </label>
        </div>

        <div class="policy-checkbox">
          <input
            id="privacy"
            v-model="policies.privacy"
            type="checkbox"
            required
            :class="{ 'checkbox-error': errors.policies }"
          />
          <label for="privacy">
            {{ $t('auth.form.policies.privacy.label') }}
            <a
              href="#"
              class="policy-link"
              @click.prevent="modals.privacy = true"
            >
              {{ $t('auth.form.policies.privacy.link') }}
            </a>
          </label>
        </div>

        <div class="policy-checkbox">
          <input
            id="cookies"
            v-model="policies.cookies"
            type="checkbox"
            required
            :class="{ 'checkbox-error': errors.policies }"
          />
          <label for="cookies">
            {{ $t('auth.form.policies.cookies.label') }}
            <a
              href="#"
              class="policy-link"
              @click.prevent="modals.cookies = true"
            >
              {{ $t('auth.form.policies.cookies.link') }}
            </a>
          </label>
        </div>
        <p v-if="errors.policies" class="policy-error">
          {{ errors.policies }}
        </p>
      </div>

      <button type="submit" :disabled="loading" class="auth-form__submit">
        {{ buttonText }}
      </button>

      <p v-if="error" class="auth-form__error">{{ $t('auth.form.error') }}</p>

      <p class="auth-form__link">
        {{ $t(`auth.form.toggles.${isLogin ? 'noAccount' : 'hasAccount'}`) }}
        <br />
        <a href="#" @click.prevent="toggleMode">
          {{ $t(`auth.form.toggles.${isLogin ? 'signUp' : 'signIn'}`) }}
        </a>
      </p>

      <p
        class="auth-form__link reset-password"
        @click="showResetPasswordModal = true"
      >
        {{ $t('auth.forgotPassword') }}
      </p>
    </form>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import TermsPage from '~/pages/terms.vue';
import PrivacyPage from '~/pages/privacy.vue';
import CookiesPage from '~/pages/cookies.vue';

const { t } = useI18n();
const { $firestore } = useNuxtApp();
const localePath = useLocalePath();
const { showToast } = useToast();

const { $requestNotificationsAfterLogin } = useNuxtApp();

const isLogin = ref(true);
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const username = ref('');
const loading = ref(false);
const error = ref('');
const showPassword = ref(false);
const showConfirmPassword = ref(false);
const showResetPasswordModal = ref(false);
const errors = ref({
  email: '',
  password: '',
  confirmPassword: '',
});
const policies = ref({
  terms: false,
  privacy: false,
  cookies: false,
});

const modals = ref({
  terms: false,
  privacy: false,
  cookies: false,
});

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};

const toggleConfirmPasswordVisibility = () => {
  showConfirmPassword.value = !showConfirmPassword.value;
};

const buttonText = computed(() => {
  if (loading.value) {
    return t(`auth.form.buttons.${isLogin.value ? 'signingIn' : 'creating'}`);
  }
  return t(`auth.form.buttons.${isLogin.value ? 'login' : 'register'}`);
});

// Update validation to include username
const validateForm = () => {
  errors.value = {
    email: '',
    password: '',
    confirmPassword: '',
    username: '',

    policies: '',
  };

  if (!email.value) {
    errors.value.email = t('auth.form.email.errors.required');
  } else if (!/^\S+@\S+\.\S+$/.test(email.value)) {
    errors.value.email = t('auth.form.email.errors.invalid');
  }

  if (!password.value) {
    errors.value.password = t('auth.form.password.errors.required');
  } else if (password.value.length < 6) {
    errors.value.password = t('auth.form.password.errors.tooShort');
  }

  if (!isLogin.value) {
    if (!username.value) {
      errors.value.username = t('auth.form.username.errors.required');
    } else if (username.value.length < 3) {
      errors.value.username = t('auth.form.username.errors.tooShort');
    }

    if (!confirmPassword.value) {
      errors.value.confirmPassword = t(
        'auth.form.confirmPassword.errors.required'
      );
    } else if (confirmPassword.value !== password.value) {
      errors.value.confirmPassword = t(
        'auth.form.confirmPassword.errors.mismatch'
      );
    }

    if (
      !policies.value.terms ||
      !policies.value.privacy ||
      !policies.value.cookies
    ) {
      errors.value.policies = t('auth.form.policies.errors.required');
      return false;
    }
  }

  return !Object.values(errors.value).some((error) => error);
};

// Function to create user profile documents
const createUserProfiles = async (user) => {
  try {
    // Update Firebase Auth profile
    await updateProfile(user, {
      displayName: username.value,
    });

    // Create public profile document
    await setDoc(doc($firestore, 'userProfiles', user.uid), {
      userName: username.value,
      photoURL: null,
      createdAt: Date.now(),
    });

    // Create private user document
    await setDoc(doc($firestore, 'users', user.uid), {
      email: user.email,
      userName: username.value,
      photoURL: null,
      friends: [],
      createdAt: Date.now(),
    });
  } catch (err) {
    messageLogger('Error creating user profiles:', err);
    throw new Error('Failed to create user profiles');
  }
};

const handleSubmit = async () => {
  if (!validateForm()) return;

  loading.value = true;
  error.value = '';

  try {
    const auth = getAuth();
    if (isLogin.value) {
      await signInWithEmailAndPassword(auth, email.value, password.value);

      // Request notification permissions after successful login
      if (Capacitor.isNativePlatform()) {
        try {
          await $requestNotificationsAfterLogin();
        } catch (err) {
          // Just log the error, don't block the login process
          messageLogger('Failed to request notification permissions:', err);
        }
      }
    } else {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.value,
        password.value
      );

      // Send email verification
      await sendEmailVerification(userCredential.user);

      // Create user profiles
      await createUserProfiles(userCredential.user);

      // Request notification permissions after successful registration
      if (Capacitor.isNativePlatform()) {
        try {
          await $requestNotificationsAfterLogin();
        } catch (err) {
          // Just log the error, don't block the registration process
          messageLogger('Failed to request notification permissions:', err);
        }
      }

      // Show success message about verification email
      showToast(
        t('auth.verification.emailSent') ||
          'Verification email has been sent. Please check your inbox.',
        'success'
      );
    }
    navigateTo(localePath('/'));
  } catch (err) {
    messageLogger(err);
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};

const toggleMode = () => {
  isLogin.value = !isLogin.value;
  error.value = '';
  errors.value = {
    email: '',
    password: '',
    confirmPassword: '',
    username: '',
    policies: '',
  };
  if (isLogin.value) {
    username.value = '';
    policies.value = {
      terms: false,
      privacy: false,
      cookies: false,
    };
    modals.value = {
      terms: false,
      privacy: false,
      cookies: false,
    };
  }
};
</script>

<style lang="scss" scoped>
.auth-card {
  max-width: 400px;
  width: 100%;
  padding: 10px;
  margin: 10px;
  border-radius: 10px;
  border: 1px solid var(--color-gray-light);
  background-color: var(--color-white);

  &__title {
    font-size: 1.5rem;
    font-weight: 600;
    color: var(--color-black);
    margin-bottom: 0.5rem;
    text-align: center;
  }

  &__subtitle {
    color: var(--color-gray);
    text-align: center;
    margin-bottom: 1rem;
    font-size: 0.9rem;
  }

  &__locale {
    margin-top: 1rem;
  }
}

.auth-input {
  margin-bottom: 1rem;
  position: relative;

  &__label {
    display: block;
    margin-bottom: 0.5rem;
    color: var(--color-black);
    font-size: 0.9rem;
    font-weight: 500;
  }

  &__field {
    margin-bottom: 0.25rem;

    &--error {
      border-color: var(--color-red);
    }
  }

  &__error {
    color: var(--color-red);
    font-size: 0.8rem;
    margin: 0.25rem 0 0 0;
    font-style: italic;
  }
}

.auth-form {
  &__submit {
    margin: 10px 0 10px 0;
    color: var(--color-white);
    transition: background-color 0.3s ease;
  }

  &__error {
    color: var(--color-red);
    text-align: center;
    margin-bottom: 1rem;
    font-size: 0.9rem;
    font-style: italic;
  }

  &__link {
    text-align: center;
    font-size: 0.9rem;
    color: var(--color-gray);

    a {
      color: var(--color-blue);
      text-decoration: none;
      font-weight: 500;
      margin-left: 0.25rem;

      &:hover {
        text-decoration: underline;
      }
    }
  }
}

.auth-policies {
  margin: 1rem 0;
}

.policy-checkbox {
  display: flex;
  align-items: flex-start;
  gap: 5px;
  margin-bottom: 0.5rem;

  input[type='checkbox'] {
    margin-top: 3px;
    cursor: pointer;
    width: 20px;

    &.checkbox-error {
      outline: 2px solid var(--color-red);
      outline-offset: 2px;
    }
  }

  label {
    font-size: 0.85rem;
    color: var(--color-gray);
    line-height: 1.4;
  }
}

.policy-link {
  color: var(--color-blue);
  text-decoration: none;
  font-weight: 500;

  &:hover {
    text-decoration: underline;
  }
}

.policy-error {
  color: var(--color-red);
  font-size: 0.8rem;
  margin: 0.25rem 0 0 0;
  font-style: italic;
}

.password-input-wrapper {
  position: relative;
  width: 100%;
}

.password-toggle {
  position: absolute;
  right: 10px;
  top: 14px;
  background: transparent;
  border: none;
  color: var(--color-gray);
  cursor: pointer;
  padding: 5px;
  z-index: 10;

  &:hover {
    color: var(--color-black);
  }
}

.reset-password {
  text-align: center;
  margin-top: 1rem;
  color: var(--color-gray);
  font-style: italic;
  cursor: pointer;
}
</style>
