# LanguageSelector.vue
<template>
  <div class="language-selector">
    <div class="language-buttons">
      <button
        v-for="lang in languages"
        :key="lang.code"
        class="language-button"
        :class="{ active: locale === lang.code }"
        @click="setAndSaveLocale(lang.code)"
      >
        <span class="language-code">{{ lang.code }}</span>
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { doc, updateDoc } from 'firebase/firestore';

const { $firestore } = useNuxtApp();
const { setLocale, locale } = useI18n();
const { user } = useAuth();

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'pl', name: 'Polski', flag: '🇵🇱' },
];

// Function to save selected locale to user's Firebase document
const saveUserLocale = async (newLocale) => {
  if (user.value?.uid) {
    try {
      const userDocRef = doc($firestore, 'users', user.value.uid);
      await updateDoc(userDocRef, {
        locale: newLocale,
        updatedAt: Date.now(),
      });
    } catch (error) {
      messageLogger('Error saving user locale:', error);
    }
  }
};

// Custom locale setter that also saves to Firebase
const setAndSaveLocale = (newLocale) => {
  setLocale(newLocale);
  saveUserLocale(newLocale);
};
</script>

<style lang="scss" scoped>
.language-selector {
  display: flex;
  justify-content: center;
  gap: 10px;
}

.language-buttons {
  display: flex;
  gap: 8px;
  background-color: var(--color-gray-light);
  padding: 4px;
  border-radius: 10px;
}

.language-button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: var(--color-gray);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.5);
  }

  &.active {
    background-color: var(--color-white);
    color: var(--color-black);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }

  .language-flag {
    font-size: 16px;
  }

  .language-code {
    text-transform: uppercase;
  }
}
</style>
