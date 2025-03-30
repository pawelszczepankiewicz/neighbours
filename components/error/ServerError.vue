<template>
  <div class="server-error-container">
    <div class="server-error-card">
      <div class="server-error-illustration">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 220 220"
          width="220"
          height="220"
        >
          <!-- Background -->
          <rect x="10" y="40" width="200" height="140" rx="10" fill="#f3f4f6" />

          <!-- Server stack -->
          <rect
            x="40"
            y="60"
            width="140"
            height="20"
            rx="3"
            fill="#e5e7eb"
            stroke="#9ca3af"
            stroke-width="1"
          />
          <rect
            x="40"
            y="90"
            width="140"
            height="20"
            rx="3"
            fill="#e5e7eb"
            stroke="#9ca3af"
            stroke-width="1"
          />
          <rect
            x="40"
            y="120"
            width="140"
            height="20"
            rx="3"
            fill="#e5e7eb"
            stroke="#9ca3af"
            stroke-width="1"
          />

          <!-- Error lightning bolt -->
          <path
            d="M110,20 L90,80 L120,90 L90,170 L135,100 L105,90 L130,20 Z"
            fill="#ef4444"
            stroke="#b91c1c"
            stroke-width="2"
          />

          <!-- Server lights -->
          <circle cx="60" cy="70" r="5" fill="#10b981" />
          <circle cx="60" cy="100" r="5" fill="#f59e0b" />
          <circle cx="60" cy="130" r="5" fill="#ef4444" />
        </svg>
      </div>

      <h1 class="server-error-title">Server Error</h1>
      <p class="server-error-message">
        Something went wrong on our servers. We're working to fix the issue.
      </p>

      <div class="server-error-details">
        <div class="error-code">
          <span class="code-label">Error Code:</span>
          <span class="code-value">{{ error?.statusCode || 500 }}</span>
        </div>

        <div v-if="error?.message" class="error-message">
          <span class="message-label">Message:</span>
          <span class="message-value">{{ error.message }}</span>
        </div>

        <div class="error-timestamp">
          <span class="timestamp-label">Timestamp:</span>
          <span class="timestamp-value">{{ new Date().toLocaleString() }}</span>
        </div>
      </div>

      <div class="troubleshooting-tips">
        <h2>What can you do?</h2>
        <ul>
          <li>
            Reload the page
            <button class="reload-btn" @click="reloadPage">
              <i class="fa-solid fa-arrow-rotate-right"></i>
            </button>
          </li>
          <li>Try again in a few minutes</li>
          <li>Clear your browser cache and cookies</li>
          <li>Check your internet connection</li>
        </ul>
      </div>

      <div class="server-error-actions">
        <button class="home-button" @click="goToHome">Go to Home</button>
        <button class="back-button" @click="goBack">Go Back</button>
      </div>
    </div>
  </div>
</template>

<script setup>
const error = useError();
const router = useRouter();

const goToHome = () => {
  clearError({ redirect: '/' });
};

const goBack = () => {
  clearError();
  router.back();
};

const reloadPage = () => {
  window.location.reload();
};
</script>

<style scoped>
.server-error-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  background-color: #f9fafb;
  background-image:
    linear-gradient(
      30deg,
      #f0f0f0 12%,
      transparent 12.5%,
      transparent 87%,
      #f0f0f0 87.5%,
      #f0f0f0
    ),
    linear-gradient(
      150deg,
      #f0f0f0 12%,
      transparent 12.5%,
      transparent 87%,
      #f0f0f0 87.5%,
      #f0f0f0
    ),
    linear-gradient(
      30deg,
      #f0f0f0 12%,
      transparent 12.5%,
      transparent 87%,
      #f0f0f0 87.5%,
      #f0f0f0
    ),
    linear-gradient(
      150deg,
      #f0f0f0 12%,
      transparent 12.5%,
      transparent 87%,
      #f0f0f0 87.5%,
      #f0f0f0
    ),
    linear-gradient(
      60deg,
      #f8f8f8 25%,
      transparent 25.5%,
      transparent 75%,
      #f8f8f8 75%,
      #f8f8f8
    ),
    linear-gradient(
      60deg,
      #f8f8f8 25%,
      transparent 25.5%,
      transparent 75%,
      #f8f8f8 75%,
      #f8f8f8
    );
  background-size: 80px 140px;
  background-position:
    0 0,
    0 0,
    40px 70px,
    40px 70px,
    0 0,
    40px 70px;
}

.server-error-card {
  width: 100%;
  max-width: 600px;
  background-color: white;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
  text-align: center;
  animation: slideUp 0.5s ease-out;
}

.server-error-illustration {
  margin: 0 auto 30px;
  width: 220px;
  height: 220px;
  animation: shake 5s ease-in-out infinite;
}

.server-error-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #b91c1c;
  margin: 0 0 16px;
}

.server-error-message {
  font-size: 1.2rem;
  color: #4b5563;
  margin: 0 0 32px;
}

.server-error-details {
  margin: 0 auto 32px;
  max-width: 450px;
  background-color: #f9fafb;
  padding: 20px;
  border-radius: 8px;
  text-align: left;
  border-left: 4px solid #e5e7eb;
}

.error-code,
.error-message,
.error-timestamp {
  margin-bottom: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.code-label,
.message-label,
.timestamp-label {
  font-weight: 500;
  color: #4b5563;
  min-width: 100px;
}

.code-value,
.message-value,
.timestamp-value {
  font-family: monospace;
  color: #1f2937;
}

.troubleshooting-tips {
  margin: 0 auto 32px;
  text-align: left;
  max-width: 450px;
}

.troubleshooting-tips h2 {
  font-size: 1.2rem;
  margin-bottom: 16px;
  color: #4b5563;
}

.troubleshooting-tips ul {
  list-style-type: none;
  padding: 0;
}

.troubleshooting-tips li {
  padding-left: 24px;
  position: relative;
  margin-bottom: 12px;
  color: #6b7280;
}

.troubleshooting-tips li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: #ef4444;
  font-weight: bold;
}

.reload-btn {
  background: none;
  border: none;
  color: #2563eb;
  cursor: pointer;
  padding: 0;
  margin-left: 5px;
  font-size: 14px;
}

.reload-btn:hover {
  color: #1d4ed8;
}

.server-error-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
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

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes shake {
  0%,
  100% {
    transform: translateX(0);
  }
  92% {
    transform: translateX(0);
  }
  94% {
    transform: translateX(-3px);
  }
  96% {
    transform: translateX(3px);
  }
  98% {
    transform: translateX(-3px);
  }
  99% {
    transform: translateX(3px);
  }
}

/* Mobile responsiveness */
@media (max-width: 640px) {
  .server-error-card {
    padding: 30px 20px;
  }

  .server-error-title {
    font-size: 2rem;
  }

  .server-error-illustration {
    width: 180px;
    height: 180px;
  }

  .server-error-message {
    font-size: 1rem;
  }

  .server-error-actions {
    flex-direction: column;
    gap: 12px;
  }

  .home-button,
  .back-button {
    width: 100%;
  }

  .server-error-details {
    padding: 15px;
  }

  .error-code,
  .error-message,
  .error-timestamp {
    flex-direction: column;
    gap: 4px;
  }
}
</style>
