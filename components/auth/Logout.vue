<template>
  <div class="logout-button-wrapper">
    <button class="logout-button" @click="signoutUser">Logout</button>
  </div>
</template>

<script setup>
import { signOut } from 'firebase/auth';

const router = useRouter();

const { $auth } = useNuxtApp();

const signoutUser = () => {
  signOut($auth);
  router.push('/login');
};
</script>
