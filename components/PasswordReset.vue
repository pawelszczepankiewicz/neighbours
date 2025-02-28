<template>
  <form class="reset-form" @submit.prevent>
    <input
      v-if="!passwordReseted"
      id="email-reset"
      v-model="email"
      type="email"
      name="email-reset"
      :placeholder="$t('auth.form.email.label')"
    />
    <p v-else>{{ $t('auth.resetPasswordLinkSent') }}</p>
    <button
      class="reset-button"
      :disabled="passwordReseted"
      @click="passwordReset"
    >
      {{ $t('auth.resetPassword') }}
    </button>
  </form>
</template>

<script setup>
import { sendPasswordResetEmail } from 'firebase/auth';

const email = ref();
const { $auth } = useNuxtApp();
const passwordReseted = ref(false);

const passwordReset = async () => {
  try {
    await sendPasswordResetEmail($auth, email.value);
    passwordReseted.value = true;
  } catch (error) {
    messageLogger('Error resetig password:', error);
  }
};
</script>

<style lang="scss" scoped>
.reset-form {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
</style>
