<template>
  <div v-if="user" class="settings-container">
    <h1>User Settings</h1>
    <div class="profile">
      <img :src="user.photoURL" alt="User Avatar" class="avatar" />
      <h3>{{ user.displayName }}</h3>
    </div>
    <ul>
      <li><strong>Email:</strong> {{ user.email }}</li>
    </ul>
    <AuthLogout />
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  middleware: 'auth',
});

const { user } = useAuth();
</script>

<style lang="scss" scoped></style>
