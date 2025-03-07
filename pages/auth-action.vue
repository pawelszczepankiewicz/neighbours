<template>
  <div class="auth-action-container">
    <div class="auth-action-card">
      <div v-if="loading" class="loading-state">
        <i class="fa-solid fa-circle-notch fa-spin fa-2x"></i>
        <p>Processing...</p>
      </div>

      <div v-else-if="error" class="error-state">
        <i class="fa-solid fa-triangle-exclamation fa-2x"></i>
        <h2>Error</h2>
        <p>{{ error }}</p>
        <button @click="$router.push(localePath('/login'))">
          Return to Login
        </button>
      </div>

      <div v-else class="success-state">
        <i class="fa-solid fa-circle-check fa-2x"></i>
        <h2>{{ actionTitle }}</h2>
        <p>{{ actionMessage }}</p>
        <button @click="$router.push(localePath('/login'))">
          Continue to Login
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { applyActionCode } from 'firebase/auth';

definePageMeta({
  layout: 'clean',
});

const route = useRoute();
const router = useRouter();
const { $auth } = useNuxtApp();
const localePath = useLocalePath();

const loading = ref(true);
const error = ref(null);
const actionMode = ref('');
const actionTitle = ref('');
const actionMessage = ref('');

onMounted(async () => {
  // Get parameters from URL
  const oobCode = route.query.oobCode;
  const mode = route.query.mode;

  if (!oobCode || !mode) {
    error.value = 'Invalid link. Missing parameters.';
    loading.value = false;
    return;
  }

  actionMode.value = mode;

  try {
    if (mode === 'verifyEmail') {
      // Email verification
      await applyActionCode($auth, oobCode);
      actionTitle.value = 'Email Verified';
      actionMessage.value =
        'Your email has been successfully verified. You can now use all features of the app.';
    } else if (mode === 'resetPassword') {
      // For password reset, redirect to password reset page with the code
      router.push({
        path: localePath('/reset-password'),
        query: { oobCode },
      });
      return;
    } else {
      error.value = 'Unsupported action type.';
    }
  } catch (err) {
    messageLogger('Action error:', err);
    error.value =
      'There was a problem processing your request. The link may have expired.';
  } finally {
    loading.value = false;
  }
});
</script>

<style lang="scss" scoped>
.auth-action-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 2rem;
  background-color: var(--color-gray-light);
}

.auth-action-card {
  background-color: white;
  border-radius: 10px;
  padding: 2rem;
  max-width: 400px;
  width: 100%;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  text-align: center;

  h2 {
    margin: 1rem 0;
    font-size: 1.5rem;
    color: var(--color-black);
  }

  p {
    color: var(--color-gray);
    margin-bottom: 1.5rem;
    line-height: 1.5;
  }

  button {
    background-color: var(--color-blue);
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 5px;
    font-weight: 500;
    border: none;
    cursor: pointer;
    transition: background-color 0.2s;

    &:hover {
      background-color: var(--color-blue-dark, #1a56db);
    }
  }
}

.loading-state,
.error-state,
.success-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.error-state {
  i {
    color: var(--color-red);
  }
}

.success-state {
  i {
    color: var(--color-green);
  }
}

.loading-state {
  i {
    color: var(--color-blue);
  }
}
</style>
