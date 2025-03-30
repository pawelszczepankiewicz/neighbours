<template>
  <div class="auth-container">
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

const { $requestNotificationsAfterLogin } = useNuxtApp();

const signInWithGoogle = async () => {
  loading.value = true;
  error.value = '';

  try {
    const provider = new GoogleAuthProvider();

    if (Capacitor.isNativePlatform()) {
      await signInWithRedirect($auth, provider);

      // For redirect flow, we handle notification permission in app.vue's auth state change listener
    } else {
      await signInWithPopup($auth, provider);

      // After successful login with popup, request notifications
      if (Capacitor.isNativePlatform()) {
        try {
          await $requestNotificationsAfterLogin();
        } catch (err) {
          messageLogger('Failed to request notification permissions:', err);
        }
      }

      router.push(localePath('/'));
    }
  } catch (err) {
    error.value = t('social.auth.google.error');
    messageLogger('Error signing in with Google:', err);
  } finally {
    loading.value = false;
  }
};
</script>

<style lang="scss" scoped>
.auth {
  &-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 20px;
    max-width: 300px;
  }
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
</style>
