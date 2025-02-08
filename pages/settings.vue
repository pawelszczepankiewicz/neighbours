<template>
  <div class="settings-container">
    <div v-if="user" class="settings-card">
      <div class="profile-section">
        <div class="profile-image" @click="triggerFileInput">
          <img :src="user.photoURL" :alt="`${user.displayName}'s avatar`" />
          <div class="image-overlay">
            <i class="fas fa-camera"></i>
          </div>
          <input
            ref="fileInput"
            type="file"
            accept="image/*"
            class="hidden"
            @change="handleImageChange"
          />
        </div>

        <div class="user-info">
          <div class="name-section">
            <h2>{{ user.displayName }}</h2>
            <button
              class="edit-btn"
              :disabled="!canChangeName"
              @click="isNameModalOpen = true"
            >
              <i class="fas fa-pencil"></i>
              <span v-if="!canChangeName" class="limit-text">{{
                remainingTime
              }}</span>
            </button>
          </div>
          <p class="email">{{ user.email }}</p>
        </div>
      </div>

      <div class="settings-list">
        <div class="settings-item" @click="isLocationModalOpen = true">
          <div class="item-content">
            <i class="fas fa-map-marker-alt"></i>
            <div class="item-text">
              <h3>Default Location</h3>
              <p>
                {{
                  defaultLocation
                    ? `${defaultLocation.lat}, ${defaultLocation.lon}`
                    : 'Not set'
                }}
              </p>
            </div>
          </div>
          <i class="fas fa-chevron-right"></i>
        </div>

        <div class="settings-item" @click="handleLogout">
          <div class="item-content">
            <i class="fas fa-sign-out-alt"></i>
            <div class="item-text">
              <h3>Logout</h3>
            </div>
          </div>
          <i class="fas fa-chevron-right"></i>
        </div>

        <div class="settings-item danger" @click="isDeleteModalOpen = true">
          <div class="item-content">
            <i class="fas fa-trash"></i>
            <div class="item-text">
              <h3>Delete Account</h3>
            </div>
          </div>
          <i class="fas fa-chevron-right"></i>
        </div>
      </div>
    </div>

    <!-- Modals -->
    <BaseModal
      v-model="isNameModalOpen"
      set-yinset-auto
      title="Change username"
    >
      <form class="modal-form" @submit.prevent="handleNameChange">
        <input
          v-model="newDisplayName"
          placeholder="New display name"
          class="material-input"
        />
        <button type="submit" :disabled="!newDisplayName">Save</button>
      </form>
    </BaseModal>

    <BaseModal v-model="isLocationModalOpen" title="Set default location">
      <LocationAutocomplete @update:selected-location="handleLocationChange" />
    </BaseModal>

    <BaseModal
      v-model="isDeleteModalOpen"
      set-yinset-auto
      title="Delete account"
    >
      <div class="delete-confirmation">
        <p>Type your email to confirm account deletion:</p>
        <input
          v-model="deleteConfirmation"
          placeholder="Your email"
          class="material-input"
        />
        <button
          :disabled="deleteConfirmation !== user.email"
          class="delete-button"
          @click="handleDeleteAccount"
        >
          Delete Account
        </button>
      </div>
    </BaseModal>
  </div>
</template>

<script lang="ts" setup>
import { updateProfile, deleteUser, signOut } from 'firebase/auth';
import {
  getStorage,
  ref as storageRef,
  uploadBytes,
  getDownloadURL,
} from 'firebase/storage';

definePageMeta({
  middleware: 'auth',
});

const { user } = useAuth();
const { $auth } = useNuxtApp();
const defaultLocation = useState('defaultLocation');

const fileInput = ref<HTMLInputElement | null>(null);
const isNameModalOpen = ref(false);
const isLocationModalOpen = ref(false);
const isDeleteModalOpen = ref(false);
const newDisplayName = ref('');
const deleteConfirmation = ref('');

// Name change limit handling
const nameChanges = useState('nameChanges', () => ({
  count: 0,
  lastReset: new Date().toISOString(),
}));

const resetNameChangesIfNeeded = () => {
  const lastReset = new Date(nameChanges.value.lastReset);
  const now = new Date();
  if (now.getDate() !== lastReset.getDate()) {
    nameChanges.value = {
      count: 0,
      lastReset: now.toISOString(),
    };
  }
};

const canChangeName = computed(() => {
  resetNameChangesIfNeeded();
  return nameChanges.value.count < 2;
});

const remainingTime = computed(() => {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  const diff = tomorrow.getTime() - now.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${minutes}m`;
});

// Methods
const triggerFileInput = () => {
  fileInput.value?.click();
};

const handleImageChange = async (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;

  const storage = getStorage();
  const imageRef = storageRef(storage, `users/${user.value.uid}/profile`);

  try {
    const snapshot = await uploadBytes(imageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    await updateProfile($auth.currentUser, {
      photoURL: downloadURL,
    });
  } catch (error) {
    console.error('Error updating profile image:', error);
  }
};

const handleNameChange = async () => {
  if (!canChangeName.value || !newDisplayName.value) return;

  try {
    await updateProfile($auth.currentUser, {
      displayName: newDisplayName.value,
    });
    nameChanges.value.count++;
    isNameModalOpen.value = false;
    newDisplayName.value = '';
  } catch (error) {
    console.error('Error updating display name:', error);
  }
};

const handleLocationChange = (location: { lat: number; lon: number }) => {
  defaultLocation.value = location;
  isLocationModalOpen.value = false;
};

const handleLogout = async () => {
  try {
    await signOut($auth);
    navigateTo('/login');
  } catch (error) {
    console.error('Error signing out:', error);
  }
};

const handleDeleteAccount = async () => {
  if (deleteConfirmation.value !== user.value?.email) return;

  try {
    await deleteUser($auth.currentUser);
    // Redirect to home page or login page
    navigateTo('/');
  } catch (error) {
    console.error('Error deleting account:', error);
  }
};
</script>

<style lang="scss" scoped>
.settings-card {
  border-radius: 12px;
  border: 1px solid var(--color-gray-light);
}

.profile-section {
  padding: 2rem;
  background: linear-gradient(
    to bottom,
    var(--color-green-light),
    var(--color-green)
  );
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

.profile-image {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 2px solid white;
  overflow: hidden;
  position: relative;
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .image-overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.2s;
    color: var(--color-white);

    i {
      font-size: 1.5rem;
    }
  }

  &:hover .image-overlay {
    opacity: 1;
  }
}

.user-info {
  text-align: center;
  width: 100%;

  .name-section {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    margin-bottom: 0.5rem;

    h2 {
      font-size: 1.5rem;
      font-weight: 500;
    }
  }

  .email {
    font-size: 0.9rem;
  }
}

.edit-btn {
  background: transparent;
  padding: 0.5rem;
  width: auto;

  &:disabled {
    opacity: 0.5;
  }

  .limit-text {
    font-size: 0.7rem;
    margin-left: 0.5rem;
  }
}

.settings-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
  }

  &.danger {
    color: #dc3545;
  }

  .item-content {
    display: flex;
    align-items: center;
    gap: 1rem;

    i {
      font-size: 1.2rem;
      width: 24px;
      text-align: center;
    }
  }

  .item-text {
    h3 {
      font-size: 1rem;
      font-weight: 500;
      margin-bottom: 0.2rem;
    }

    p {
      font-size: 0.9rem;
      color: var(--color-gray);
    }
  }
}

.modal-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.material-input {
  border: none;
  border-bottom: 2px solid var(--color-gray-light);
  border-radius: 0;
  padding: 0.5rem 0;
  transition: border-color 0.2s;

  &:focus {
    border-color: var(--color-green);
  }
}

.delete-confirmation {
  text-align: center;

  p {
    margin-bottom: 1rem;
  }

  .delete-button {
    background-color: #dc3545;
    margin-top: 1rem;

    &:disabled {
      opacity: 0.5;
    }
  }
}
</style>
