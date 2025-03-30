<template>
  <div>
    <!-- Render the ServerError component for 500 errors -->
    <ServerError v-if="error?.statusCode === 500" :error="error" />

    <!-- Render the NotFound component for 404 errors -->
    <NotFound v-else-if="error?.statusCode === 404" />

    <!-- Fallback to the default error page for all other error types -->
    <div v-else class="error-container">
      <div class="error-card">
        <div class="error-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 100"
            width="100"
            height="100"
          >
            <!-- Outer circle -->
            <circle cx="50" cy="50" r="45" fill="#fee2e2" />
            <!-- Exclamation mark -->
            <path
              d="M50,25 L50,60"
              stroke="#ef4444"
              stroke-width="8"
              stroke-linecap="round"
            />
            <circle cx="50" cy="75" r="4" fill="#ef4444" />
          </svg>
        </div>

        <h1 class="error-title">{{ error?.statusCode || 'Error' }}</h1>
        <p class="error-message">
          {{ error?.message || 'Something went wrong' }}
        </p>

        <div class="error-details">
          <p>An unexpected error has occurred.</p>
          <p>Please try again or contact support if the problem persists.</p>
        </div>

        <div class="error-actions">
          <button class="home-button" @click="goToHome">Go to Home</button>
          <button class="back-button" @click="goBack">Go Back</button>
        </div>

        <div class="refresh-hint">
          <p>You can also try refreshing the page.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Import the specialized error components
import NotFound from '~/components/error/NotFound.vue';
import ServerError from '~/components/error/ServerError.vue';

// Get the error object from Nuxt
const error = useError();
const router = useRouter();

// Navigation functions
const goToHome = () => {
  clearError({ redirect: '/' });
};

const goBack = () => {
  clearError();
  router.back();
};
</script>

<style scoped>
.error-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  background-color: #f9fafb;
  background-image:
    radial-gradient(
      circle at 10% 20%,
      rgba(234, 238, 243, 0.7) 0%,
      rgba(234, 238, 243, 0.4) 40%,
      transparent 60%
    ),
    radial-gradient(
      circle at 90% 80%,
      rgba(234, 238, 243, 0.7) 0%,
      rgba(234, 238, 243, 0.4) 40%,
      transparent 60%
    );
}

.error-card {
  width: 100%;
  max-width: 500px;
  background-color: white;
  border-radius: 16px;
  padding: 40px 30px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
  text-align: center;
  animation: fadeIn 0.5s ease-out;
}

.error-icon {
  margin: 0 auto 24px;
  width: 100px;
  height: 100px;
  animation: pulse 2s infinite;
}

.error-title {
  font-size: 3rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 16px;
}

.error-message {
  font-size: 1.2rem;
  font-weight: 500;
  color: #4b5563;
  margin: 0 0 24px;
}

.error-details {
  margin-bottom: 32px;
  color: #6b7280;
}

.error-details p {
  margin: 8px 0;
}

.error-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-bottom: 24px;
}

.home-button,
.back-button {
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.2s ease;
  cursor: pointer;
}

.home-button {
  background-color: var(--color-blue, #2563eb);
  color: white;
  border: none;
}

.home-button:hover {
  background-color: #1d4ed8;
  transform: translateY(-2px);
}

.back-button {
  background-color: transparent;
  color: #4b5563;
  border: 1px solid #d1d5db;
}

.back-button:hover {
  background-color: #f3f4f6;
  transform: translateY(-2px);
}

.refresh-hint {
  font-size: 0.9rem;
  color: #9ca3af;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}

/* Mobile responsiveness */
@media (max-width: 640px) {
  .error-card {
    padding: 30px 20px;
  }

  .error-title {
    font-size: 2.5rem;
  }

  .error-message {
    font-size: 1rem;
  }

  .error-actions {
    flex-direction: column;
    gap: 12px;
  }

  .home-button,
  .back-button {
    width: 100%;
  }
}
</style>
