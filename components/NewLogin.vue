<template>
  <div class="auth">
    <div class="auth-container">
      <h1>Neighbours</h1>
      <h2>Find your buddy for everything!</h2>
      <button class="google-btn" :disabled="loading" @click="signInWithGoogle">
        <span class="icon fa-brands fa-google fa-lg"></span>
        <span>Sign in with Google</span>
      </button>
      <p v-if="error" class="error">{{ error }}</p>
      {{ user }}
    </div>
  </div>
</template>

<script lang="ts" setup>
import {
  signInWithPopup,
  GoogleAuthProvider,
  signInWithRedirect,
} from 'firebase/auth';
import { Capacitor } from '@capacitor/core';

const { $auth } = useNuxtApp();
const { user } = useAuth();
const router = useRouter();
const localePath = useLocalePath();

const loading = ref(false);
const error = ref('');

const signInWithGoogle = async () => {
  loading.value = true;
  error.value = '';

  try {
    const provider = new GoogleAuthProvider();

    // Check if running on mobile through Capacitor
    if (Capacitor.isNativePlatform()) {
      // Use redirect for mobile platforms
      await signInWithRedirect($auth, provider);
    } else {
      // Use popup for web platform
      await signInWithPopup($auth, provider);
      router.push(localePath('/'));
    }
  } catch (err) {
    error.value = err.message;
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
    border-radius: 20px;
    font-weight: 600;
  }
}
</style>
