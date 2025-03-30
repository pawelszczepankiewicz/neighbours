<template>
  <div class="not-found-container">
    <div class="not-found-content">
      <div class="not-found-illustration">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 200 200"
          width="200"
          height="200"
        >
          <!-- Background circle -->
          <circle cx="100" cy="100" r="90" fill="#dbeafe" />

          <!-- Magnifying glass -->
          <g transform="translate(40, 40) scale(0.8)">
            <!-- Handle -->
            <rect
              x="100"
              y="70"
              width="60"
              height="15"
              rx="7.5"
              fill="#3b82f6"
              transform="rotate(45, 100, 70)"
            />

            <!-- Glass -->
            <circle
              cx="60"
              cy="60"
              r="40"
              fill="white"
              stroke="#3b82f6"
              stroke-width="10"
            />

            <!-- Question mark -->
            <text
              x="60"
              y="75"
              font-size="40"
              font-weight="bold"
              text-anchor="middle"
              fill="#3b82f6"
            >
              ?
            </text>
          </g>
        </svg>
      </div>

      <h1 class="not-found-title">Page Not Found</h1>
      <p class="not-found-message">
        The page you are looking for might have been removed,<br />
        had its name changed, or is temporarily unavailable.
      </p>

      <div class="not-found-suggestions">
        <h2>You might want to:</h2>
        <ul>
          <li>Check the URL for typos</li>
          <li>Go back to the previous page</li>
          <li>Visit our homepage</li>
        </ul>
      </div>

      <div class="not-found-actions">
        <button class="home-button" @click="goToHome">Go to Home</button>
        <button class="back-button" @click="goBack">Go Back</button>
      </div>
    </div>
  </div>
</template>

<script setup>
const router = useRouter();

const goToHome = () => {
  router.push('/');
};

const goBack = () => {
  router.back();
};
</script>

<style scoped>
.not-found-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  background-color: #f8fafc;
  background-image:
    linear-gradient(135deg, #f0f9ff 25%, transparent 25%),
    linear-gradient(225deg, #f0f9ff 25%, transparent 25%),
    linear-gradient(45deg, #f0f9ff 25%, transparent 25%),
    linear-gradient(315deg, #f0f9ff 25%, #f8fafc 25%);
  background-position:
    10px 0,
    10px 0,
    0 0,
    0 0;
  background-size: 20px 20px;
  background-repeat: repeat;
}

.not-found-content {
  width: 100%;
  max-width: 600px;
  background-color: white;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
  text-align: center;
  animation: slideIn 0.5s ease-out;
}

.not-found-illustration {
  margin: 0 auto;
}

.not-found-title {
  font-size: 2rem;
  font-weight: 700;
  color: #1e40af;
  margin: 0 0 16px;
}

.not-found-message {
  font-size: 1.1rem;
  color: #64748b;
  margin: 0 0 32px;
  line-height: 1.6;
}

.not-found-suggestions {
  text-align: left;
  margin: 0 auto 32px;
  max-width: 400px;
  background-color: #f8fafc;
  padding: 20px;
  border-radius: 8px;
}

.not-found-suggestions h2 {
  font-size: 1.2rem;
  margin-bottom: 12px;
  color: #334155;
}

.not-found-suggestions ul {
  margin: 0;
  padding-left: 20px;
}

.not-found-suggestions li {
  margin-bottom: 8px;
  color: #64748b;
}

.not-found-actions {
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
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2);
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

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
