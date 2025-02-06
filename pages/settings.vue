<!-- components/UserSettings.vue -->
<template>
  <div v-if="user" class="settings-container">
    <h1 class="settings-title">User Settings</h1>

    <div class="profile-card">
      <div class="profile-image">
        <img :src="user.photoURL" :alt="`${user.displayName}'s avatar`" />
      </div>
      <h3 class="profile-name">{{ user.displayName }}</h3>
      <div class="profile-details">
        <div class="detail-item">
          <i class="fas fa-envelope"></i>
          <span>{{ user.email }}</span>
        </div>
      </div>
    </div>

    <AuthLogout class="logout-button" />
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  middleware: 'auth',
});

const { user } = useAuth();
</script>

<style lang="scss" scoped>
.settings-title {
  margin-bottom: 10px;
  text-align: center;
}

.profile-card {
  background: var(--color-white);
  border-radius: 10px;
  padding: 2rem;
  border: 1px solid var(--color-gray-light);
  text-align: center;
  margin-bottom: 2rem;

  .profile-image {
    width: 120px;
    height: 120px;
    margin: 0 auto 1.5rem;
    border-radius: 50%;
    overflow: hidden;
    border: 2px solid var(--color-green);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .profile-name {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
  }

  .profile-details {
    .detail-item {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      color: var(--color-gray);
      margin-bottom: 0.5rem;

      i {
        color: var(--color-green);
      }
    }
  }
}
</style>
