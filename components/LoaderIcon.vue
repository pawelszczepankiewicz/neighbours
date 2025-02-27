<!-- components/NoResults.vue -->
<template>
  <div class="no-results-container">
    <div class="no-results-content">
      <div class="loader-wrapper">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
          <defs>
            <!-- Main gradient -->
            <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color: #2563eb" />
              <stop offset="100%" style="stop-color: #16a34a" />
            </linearGradient>

            <!-- Inner gradient -->
            <linearGradient
              id="innerGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" style="stop-color: #60a5fa" />
              <stop offset="100%" style="stop-color: #4ade80" />
            </linearGradient>
          </defs>

          <!-- Background -->
          <rect
            x="0"
            y="0"
            width="100"
            height="100"
            rx="24"
            fill="url(#bgGradient)"
          />

          <!-- Abstract flowing shape -->
          <path
            d="M25,35 
             C35,32 45,38 50,35
             C55,32 65,38 75,35
             L75,65
             C65,62 55,68 50,65
             C45,62 35,68 25,65
             Z"
            fill="white"
            opacity="0.15"
          />

          <!-- Main icon shape -->
          <g transform="translate(50,50) rotate(-5)">
            <!-- First message shape -->
            <path
              d="M-25,-15 
                 L15,-15 
                 Q20,-15 20,-10
                 L20,5
                 Q20,10 15,10
                 L-20,10
                 L-25,15
                 L-25,-10
                 Q-25,-15 -20,-15"
              fill="white"
              transform="translate(-2,-5)"
            />

            <!-- First message dots -->
            <g transform="translate(-2,-5)">
              <circle class="dot1" cx="-10" cy="-2.5" r="2" fill="#2563eb" />
              <circle class="dot2" cx="-2" cy="-2.5" r="2" fill="#2563eb" />
              <circle class="dot3" cx="6" cy="-2.5" r="2" fill="#2563eb" />
            </g>

            <!-- Second message shape -->
            <path
              d="M25,15 
                 L-15,15 
                 Q-20,15 -20,10
                 L-20,-5
                 Q-20,-10 -15,-10
                 L20,-10
                 L25,-15
                 L25,10
                 Q25,15 20,15"
              fill="url(#innerGradient)"
              transform="translate(2,5)"
            />

            <!-- Second message dots -->
            <g transform="translate(2,5)">
              <circle class="dot1" cx="-6" cy="2.5" r="2" fill="white" />
              <circle class="dot2" cx="2" cy="2.5" r="2" fill="white" />
              <circle class="dot3" cx="10" cy="2.5" r="2" fill="white" />
            </g>
          </g>
        </svg>
      </div>
      <slot name="action"></slot>
    </div>
  </div>
</template>

<style type="text/css">
.loader-wrapper {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.no-results-container {
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 1rem;
  text-align: center;
  height: 60vh;
}

.no-results-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  max-width: 400px;
}

.no-results-icon {
  font-size: 4rem;
  color: var(--color-gray);
  margin-bottom: 1rem;
  opacity: 0.6;
}

svg {
  width: 100px;
  height: 100px;
}

@keyframes fadeInOut {
  0% {
    opacity: 0.3;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0.3;
  }
}

.dot1 {
  animation: fadeInOut 1.2s infinite;
}
.dot2 {
  animation: fadeInOut 1.2s infinite 0.4s;
}
.dot3 {
  animation: fadeInOut 1.2s infinite 0.8s;
}
</style>
