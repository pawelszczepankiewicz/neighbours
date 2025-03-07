<template>
  <div class="reset-password-container">
    <div class="reset-password-card">
      <div v-if="loading" class="loading-state">
        <i class="fa-solid fa-circle-notch fa-spin fa-2x"></i>
        <p>Verifying...</p>
      </div>

      <div v-else-if="error" class="error-state">
        <i class="fa-solid fa-triangle-exclamation fa-2x"></i>
        <h2>Error</h2>
        <p>{{ error }}</p>
        <button @click="$router.push(localePath('/login'))">
          Return to Login
        </button>
      </div>

      <div v-else-if="success" class="success-state">
        <i class="fa-solid fa-circle-check fa-2x"></i>
        <h2>Password Reset</h2>
        <p>
          Your password has been successfully reset. You can now login with your
          new password.
        </p>
        <button @click="$router.push(localePath('/login'))">Go to Login</button>
      </div>

      <form v-else class="reset-form" @submit.prevent="resetPassword">
        <h2>Reset Your Password</h2>
        <p class="email-info">
          Enter a new password for <strong>{{ email }}</strong>
        </p>

        <div class="form-group">
          <label for="password">New Password</label>
          <div class="password-field">
            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              required
              placeholder="Enter new password"
              minlength="6"
            />
            <button
              type="button"
              class="password-toggle"
              tabindex="-1"
              @click="showPassword = !showPassword"
            >
              <i
                :class="
                  showPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'
                "
              ></i>
            </button>
          </div>
        </div>

        <div class="form-group">
          <label for="confirmPassword">Confirm Password</label>
          <div class="password-field">
            <input
              id="confirmPassword"
              v-model="confirmPassword"
              :type="showConfirmPassword ? 'text' : 'password'"
              required
              placeholder="Confirm new password"
              minlength="6"
            />
            <button
              type="button"
              class="password-toggle"
              tabindex="-1"
              @click="showConfirmPassword = !showConfirmPassword"
            >
              <i
                :class="
                  showConfirmPassword
                    ? 'fa-solid fa-eye-slash'
                    : 'fa-solid fa-eye'
                "
              ></i>
            </button>
          </div>
        </div>

        <div v-if="passwordError" class="password-error">
          <i class="fa-solid fa-circle-exclamation"></i>
          {{ passwordError }}
        </div>

        <button type="submit" class="submit-btn" :disabled="isSubmitting">
          <span v-if="isSubmitting">
            <i class="fa-solid fa-circle-notch fa-spin"></i>
            Resetting...
          </span>
          <span v-else>Reset Password</span>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { verifyPasswordResetCode, confirmPasswordReset } from 'firebase/auth';

definePageMeta({
  layout: 'clean',
});

const route = useRoute();
const { $auth } = useNuxtApp();
const localePath = useLocalePath();
const { showToast } = useToast();

const loading = ref(true);
const error = ref(null);
const success = ref(false);
const password = ref('');
const confirmPassword = ref('');
const passwordError = ref('');
const isSubmitting = ref(false);
const email = ref('');
const oobCode = ref('');
const showPassword = ref(false);
const showConfirmPassword = ref(false);

onMounted(async () => {
  // Get oobCode from URL
  oobCode.value = route.query.oobCode;

  if (!oobCode.value) {
    error.value = 'Invalid password reset link.';
    loading.value = false;
    return;
  }

  try {
    // Verify the password reset code
    email.value = await verifyPasswordResetCode($auth, oobCode.value);
    loading.value = false;
  } catch (err) {
    messageLogger('Password reset verification error:', err);
    error.value = 'This password reset link is invalid or has expired.';
    loading.value = false;
  }
});

const resetPassword = async () => {
  // Validate passwords
  if (password.value !== confirmPassword.value) {
    passwordError.value = "Passwords don't match";
    return;
  }

  if (password.value.length < 6) {
    passwordError.value = 'Password must be at least 6 characters';
    return;
  }

  passwordError.value = '';
  isSubmitting.value = true;

  try {
    // Confirm password reset
    await confirmPasswordReset($auth, oobCode.value, password.value);
    success.value = true;
    showToast('Password reset successfully', 'success');
  } catch (err) {
    messageLogger('Password reset error:', err);
    error.value = 'Failed to reset password. Please try again.';
    showToast('Failed to reset password', 'error');
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style lang="scss" scoped>
.reset-password-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 2rem;
  background-color: var(--color-gray-light);
}

.reset-password-card {
  background-color: white;
  border-radius: 10px;
  padding: 2rem;
  max-width: 400px;
  width: 100%;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.loading-state,
.error-state,
.success-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1rem;

  h2 {
    margin: 0.5rem 0;
    font-size: 1.5rem;
    color: var(--color-black);
  }

  p {
    color: var(--color-gray);
    margin-bottom: 1rem;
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

.error-state i {
  color: var(--color-red);
}

.success-state i {
  color: var(--color-green);
}

.reset-form {
  h2 {
    text-align: center;
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: var(--color-black);
  }

  .email-info {
    text-align: center;
    color: var(--color-gray);
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--color-gray-light);
  }
}

.form-group {
  margin-bottom: 1.5rem;

  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: var(--color-black);
  }

  input {
    width: 100%;
    padding: 0.75rem 1rem;
    border: 1px solid var(--color-gray-light);
    border-radius: 5px;
    font-size: 1rem;

    &:focus {
      outline: none;
      border-color: var(--color-blue);
      box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
    }
  }
}

.password-field {
  position: relative;

  .password-toggle {
    position: absolute;
    right: 0.75rem;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    color: var(--color-gray);
    cursor: pointer;
    padding: 0.25rem;
    width: 30px;

    &:hover {
      color: var(--color-black);
    }
  }
}

.password-error {
  margin: -0.5rem 0 1rem;
  color: var(--color-red);
  font-size: 0.875rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.submit-btn {
  width: 100%;
  padding: 0.75rem;
  background-color: var(--color-blue);
  color: white;
  border: none;
  border-radius: 5px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  transition: background-color 0.2s;

  &:hover:not(:disabled) {
    background-color: var(--color-blue-dark, #1a56db);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
}
</style>
