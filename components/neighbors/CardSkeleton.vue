<template>
  <div class="skeleton-loader" aria-label="$t('common.loading')">
    <div class="skeleton user pulse">
      <div class="skeleton-circle"></div>
      <div class="skeleton-text"></div>
    </div>
    <div class="skeleton-rating pulse"></div>
    <div class="skeleton-title pulse"></div>
    <div class="skeleton-description pulse"></div>
    <div class="skeleton-category pulse"></div>
    <div class="skeleton-location pulse"></div>
    <div class="skeleton-participants pulse"></div>
    <div class="skeleton-time pulse"></div>
    <div class="skeleton-interactions pulse"></div>
  </div>
</template>

<style lang="scss" scoped>
.skeleton-loader {
  width: 100%;
  display: flex;
  flex-direction: column;

  & * {
    border-radius: 5px;
  }
}

.skeleton {
  background: var(--color-gray-light);
  margin-bottom: 10px;
}

.pulse {
  animation: pulse 1.5s infinite;
}

.user {
  display: flex;
  gap: 10px;
  align-items: center;
}

.skeleton-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-gray-light);
}

.skeleton-text {
  height: 20px;
  width: 150px;
  background: var(--color-gray-light);
}

.skeleton-rating {
  height: 20px;
  width: 100px;
  background: var(--color-gray-light);
  margin: 10px 0;
}

.skeleton-title {
  height: 24px;
  width: 80%;
  background: var(--color-gray-light);
  margin: 15px 0;
}

.skeleton-description {
  height: 60px;
  width: 100%;
  background: var(--color-gray-light);
}

.skeleton-category {
  height: 24px;
  width: 120px;
  background: var(--color-gray-light);
  margin: 10px 0;
}

.skeleton-location {
  height: 20px;
  width: 200px;
  background: var(--color-gray-light);
}

.skeleton-participants {
  height: 20px;
  width: 80px;
  background: var(--color-gray-light);
  margin: 10px 0;
}

.skeleton-time {
  height: 20px;
  width: 150px;
  background: var(--color-gray-light);
}

.skeleton-interactions {
  height: 40px;
  width: 100%;
  background: var(--color-gray-light);
  margin-top: 10px;
}

@keyframes pulse {
  0% {
    opacity: 0.2;
  }
  50% {
    opacity: 0.8;
  }
  100% {
    opacity: 0.2;
  }
}
</style>
