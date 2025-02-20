<template>
  <div class="auth">
    <div class="auth-container">
      <h1>{{ $t('social.brand.name') }}</h1>
      <h2>{{ $t('social.brand.slogan') }}</h2>
      <button class="google-btn" :disabled="loading" @click="signInWithGoogle">
        <span class="icon fa-brands fa-google fa-lg"></span>
        <span>{{
          loading
            ? $t('social.auth.google.loading')
            : $t('social.auth.google.button')
        }}</span>
      </button>
      <p v-if="error" class="error">{{ $t('social.auth.google.error') }}</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import {
  signInWithPopup,
  GoogleAuthProvider,
  signInWithRedirect,
} from 'firebase/auth';
import { Capacitor } from '@capacitor/core';

const { t } = useI18n();
const { $auth } = useNuxtApp();
const router = useRouter();
const localePath = useLocalePath();

const loading = ref(false);
const error = ref('');

const signInWithGoogle = async () => {
  loading.value = true;
  error.value = '';

  try {
    const provider = new GoogleAuthProvider();

    if (Capacitor.isNativePlatform()) {
      await signInWithRedirect($auth, provider);
    } else {
      await signInWithPopup($auth, provider);
      router.push(localePath('/'));
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (err) {
    error.value = t('social.auth.google.error');
  } finally {
    loading.value = false;
  }
};
</script>

<style lang="scss" scoped>
.auth {
  height: 90vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 5px;

  &-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 20px;
    border: 1px solid var(--color-gray-light);
    border-radius: 10px;
    max-width: 300px;
    padding: 20px;
  }

  .icon {
    margin-right: 5px;
  }

  .google-btn {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 40px;
    background-color: transparent;
    border: 1px solid var(--color-gray);
    padding: 10px 15px;
    border-radius: 10px;
    font-weight: 600;
  }
}
</style>
