<template>
  <div>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <!-- Background -->
      <rect width="400" height="400" fill="white" />

      <!-- Grid circles -->
      <circle
        cx="200"
        cy="200"
        r="160"
        stroke="black"
        stroke-width="1"
        fill="none"
        opacity="0.2"
      />
      <circle
        cx="200"
        cy="200"
        r="120"
        stroke="black"
        stroke-width="1"
        fill="none"
        opacity="0.2"
      />
      <circle
        cx="200"
        cy="200"
        r="80"
        stroke="black"
        stroke-width="1"
        fill="none"
        opacity="0.2"
      />
      <circle
        cx="200"
        cy="200"
        r="40"
        stroke="black"
        stroke-width="1"
        fill="none"
        opacity="0.2"
      />

      <!-- Grid lines -->
      <line
        x1="200"
        y1="40"
        x2="200"
        y2="360"
        stroke="black"
        stroke-width="1"
        opacity="0.2"
      />
      <line
        x1="40"
        y1="200"
        x2="360"
        y2="200"
        stroke="black"
        stroke-width="1"
        opacity="0.2"
      />

      <!-- Main circles outline -->
      <circle
        cx="200"
        cy="200"
        r="160"
        stroke="black"
        stroke-width="2"
        fill="none"
      />

      <!-- Rotating Line -->
      <g>
        <path
          d="M200,200 L200,40"
          stroke="black"
          stroke-width="2"
          fill="none"
          opacity="0.8"
        >
          <animateTransform
            attributeName="transform"
            attributeType="XML"
            type="rotate"
            from="0 200 200"
            to="360 200 200"
            dur="2.5s"
            repeatCount="indefinite"
          />
        </path>
        <!-- Second line with lower opacity for fade effect -->
        <path
          d="M200,40 L200,80"
          stroke="black"
          stroke-width="2"
          fill="none"
          opacity="0.4"
        >
          <animateTransform
            attributeName="transform"
            attributeType="XML"
            type="rotate"
            from="0 200 200"
            to="360 200 200"
            dur="2.5s"
            repeatCount="indefinite"
          />
        </path>
      </g>

      <!-- Blinking Dots -->
      <circle cx="150" cy="100" r="3" fill="black">
        <animate
          attributeName="opacity"
          values="0;1;0"
          dur="1s"
          repeatCount="indefinite"
        />
      </circle>

      <circle cx="280" cy="220" r="3" fill="black">
        <animate
          attributeName="opacity"
          values="0;1;0"
          dur="1.5s"
          repeatCount="indefinite"
        />
      </circle>

      <circle cx="180" cy="280" r="3" fill="black">
        <animate
          attributeName="opacity"
          values="0;1;0"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>

      <circle cx="120" cy="180" r="3" fill="black">
        <animate
          attributeName="opacity"
          values="0;1;0"
          dur="1.2s"
          repeatCount="indefinite"
        />
      </circle>

      <circle cx="260" cy="90" r="3" fill="black">
        <animate
          attributeName="opacity"
          values="0;1;0"
          dur="1.8s"
          repeatCount="indefinite"
        />
      </circle>

      <circle cx="310" cy="160" r="3" fill="black">
        <animate
          attributeName="opacity"
          values="0;1;0"
          dur="1.3s"
          repeatCount="indefinite"
        />
      </circle>

      <circle cx="200" cy="320" r="3" fill="black">
        <animate
          attributeName="opacity"
          values="0;1;0"
          dur="1.7s"
          repeatCount="indefinite"
        />
      </circle>

      <circle cx="90" cy="250" r="3" fill="black">
        <animate
          attributeName="opacity"
          values="0;1;0"
          dur="1.4s"
          repeatCount="indefinite"
        />
      </circle>

      <circle cx="330" cy="280" r="3" fill="black">
        <animate
          attributeName="opacity"
          values="0;1;0"
          dur="1.6s"
          repeatCount="indefinite"
        />
      </circle>

      <!-- Center dot -->
      <circle cx="200" cy="200" r="3" fill="black" />
    </svg>
  </div>
</template>
