<template>
  <div class="auth-card">
    <h2 class="auth-card__title">
      {{ $t(`auth.titles.${isLogin ? 'login' : 'register'}`) }}
    </h2>
    <p class="auth-card__subtitle">
      {{ $t(`auth.subtitles.${isLogin ? 'login' : 'register'}`) }}
    </p>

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
        <input
          id="password"
          v-model="password"
          type="password"
          class="auth-input__field"
          :class="{ 'auth-input__field--error': errors.password }"
          :autocomplete="isLogin ? 'current-password' : 'new-password'"
          required
        />
        <p v-if="errors.password" class="auth-input__error">
          {{ errors.password }}
        </p>
      </div>

      <div v-if="!isLogin" class="auth-input">
        <label for="confirmPassword" class="auth-input__label">
          {{ $t('auth.form.confirmPassword.label') }}
        </label>
        <input
          id="confirmPassword"
          v-model="confirmPassword"
          type="password"
          class="auth-input__field"
          :class="{ 'auth-input__field--error': errors.confirmPassword }"
          autocomplete="new-password"
          required
        />
        <p v-if="errors.confirmPassword" class="auth-input__error">
          {{ errors.confirmPassword }}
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
    </form>

    <LocaleSwitcher class="auth-card__locale" />
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from 'firebase/auth';

const { t } = useI18n();
const isLogin = ref(true);
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const loading = ref(false);
const error = ref('');
const errors = ref({
  email: '',
  password: '',
  confirmPassword: '',
});

const buttonText = computed(() => {
  if (loading.value) {
    return t(`auth.form.buttons.${isLogin.value ? 'signingIn' : 'creating'}`);
  }
  return t(`auth.form.buttons.${isLogin.value ? 'login' : 'register'}`);
});

const validateForm = () => {
  errors.value = {
    email: '',
    password: '',
    confirmPassword: '',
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
    if (!confirmPassword.value) {
      errors.value.confirmPassword = t(
        'auth.form.confirmPassword.errors.required'
      );
    } else if (confirmPassword.value !== password.value) {
      errors.value.confirmPassword = t(
        'auth.form.confirmPassword.errors.mismatch'
      );
    }
  }

  return !Object.values(errors.value).some((error) => error);
};

const handleSubmit = async () => {
  if (!validateForm()) return;

  loading.value = true;
  error.value = '';

  try {
    const auth = getAuth();
    if (isLogin.value) {
      await signInWithEmailAndPassword(auth, email.value, password.value);
    } else {
      await createUserWithEmailAndPassword(auth, email.value, password.value);
    }
    navigateTo('/');
  } catch (err) {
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
  };
};
</script>

<style lang="scss" scoped>
.auth-card {
  max-width: 400px;
  width: 100%;
  margin: 2rem auto;
  padding: 1rem;
  border-radius: 8px;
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
  }
}

.auth-form {
  &__submit {
    margin: 0 0 1rem 0;
    color: var(--color-white);
    transition: background-color 0.3s ease;

    &:hover:not(:disabled) {
      background-color: var(--color-green-light);
    }
  }

  &__error {
    color: var(--color-red);
    text-align: center;
    margin-bottom: 1rem;
    font-size: 0.9rem;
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
</style>
