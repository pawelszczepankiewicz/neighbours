<template>
  <div class="logout-button-wrapper">
    <button class="logout-button" @click="signoutUser">
      {{ $t('auth.logout') }}
    </button>
  </div>
</template>

<script setup>
import { signOut } from 'firebase/auth';

const router = useRouter();
const localePath = useLocalePath();

const { $auth } = useNuxtApp();

const signoutUser = () => {
  signOut($auth);
  router.push(localePath('/login'));
};
</script>
