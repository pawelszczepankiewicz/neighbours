<template>
  <div class="settings-container">
    <div v-if="user" class="settings-card">
      <!-- Profile Section -->
      <section class="profile-section">
        <div class="profile-image" @click="showCropperModal = true">
          <img
            v-if="user.photoURL"
            :src="user.photoURL"
            :alt="user.displayName"
          />
          <div v-else class="profile-image-default">
            <span class="fas fa-user fa-xl"></span>
          </div>
          <div class="image-overlay">
            <i class="fas fa-camera"></i>
          </div>
        </div>

        <div class="user-info">
          <div class="name-section">
            <h2>{{ user.displayName ?? $t('settings.profile.anonymous') }}</h2>
            <button
              class="edit-btn"
              :disabled="!canChangeName"
              @click="isNameModalOpen = true"
            >
              <i class="fas fa-pencil" />
              <span v-if="!canChangeName" class="limit-text">
                {{ remainingTime }}
              </span>
            </button>
          </div>
          <p class="email">{{ user.email }}</p>
        </div>
      </section>

      <!-- Settings List -->
      <div class="settings-list">
        <button
          class="settings-item"
          @click="$router.push(localePath('/my-offers'))"
        >
          <div class="item-content">
            <i class="fa-regular fa-folder" style="position: relative">
              <PendingRequestsBadge />
            </i>
            <div class="item-text">
              <h3>{{ $t('settings.menu.myOffers') }}</h3>
            </div>
          </div>
          <i class="fas fa-chevron-right" />
        </button>

        <button
          class="settings-item"
          @click="$router.push(localePath('/my-requests'))"
        >
          <div class="item-content">
            <i class="fa-regular fa-hand" style="position: relative">
              <AcceptedRequestsBadge
            /></i>
            <div class="item-text">
              <h3>{{ $t('myRequests.title') }}</h3>
            </div>
          </div>
          <i class="fas fa-chevron-right" />
        </button>

        <button
          class="settings-item"
          @click="$router.push(localePath('/friends'))"
        >
          <div class="item-content">
            <i class="fa-solid fa-user-group"></i>
            <div class="item-text">
              <h3>{{ $t('settings.menu.friends') }}</h3>
            </div>
          </div>
          <i class="fas fa-chevron-right" />
        </button>

        <button class="settings-item" @click="isLocationModalOpen = true">
          <div class="item-content">
            <i class="fas fa-map-marker-alt" />
            <div class="item-text">
              <h3>{{ $t('settings.menu.defaultLocation') }}</h3>
              <p>
                {{
                  defaultLocation?.address?.name ||
                  $t('settings.menu.locationNotSet')
                }}
              </p>
            </div>
          </div>
          <i class="fas fa-chevron-right" />
        </button>

        <button class="settings-item" @click="isRadiusModalOpen = true">
          <div class="item-content">
            <i class="fas fa-circle-notch" />
            <div class="item-text">
              <h3>{{ $t('settings.menu.defaultRadius') }}</h3>
              <p v-if="tempRadius">
                {{
                  tempRadius === Infinity
                    ? $t('radius.display.infinity')
                    : $t('radius.display.km', { value: tempRadius })
                }}
              </p>
              <p v-else>
                {{ $t('settings.menu.radiusNotSet') }}
              </p>
            </div>
          </div>
          <i class="fas fa-chevron-right" />
        </button>

        <button class="settings-item" @click="handleLogout">
          <div class="item-content">
            <i class="fas fa-sign-out-alt" />
            <div class="item-text">
              <h3>{{ $t('settings.menu.logout') }}</h3>
            </div>
          </div>
          <i class="fas fa-chevron-right" />
        </button>

        <button class="settings-item" @click="isLangModalOpen = true">
          <div class="item-content">
            <i class="fa-solid fa-language"></i>
            <div class="item-text">
              <h3>{{ $t('settings.menu.language') }}</h3>
            </div>
          </div>
          <i class="fas fa-chevron-right" />
        </button>

        <button
          v-if="notificationsAvailable"
          class="settings-item"
          @click="handleNotificationPermission"
        >
          <div class="item-content">
            <i
              :class="[
                notificationsEnabled ? 'fa-solid' : 'fa-regular',
                'fa-bell',
              ]"
            ></i>
            <div class="item-text">
              <h3>{{ $t('settings.menu.notifications') }}</h3>
              <p>
                {{
                  notificationsEnabled
                    ? $t('settings.notifications.enabled')
                    : $t('settings.notifications.disabled')
                }}
              </p>
            </div>
          </div>
          <i v-if="notificationsEnabled" class="fa-regular fa-circle-check"></i>
          <i v-else class="fa-regular fa-circle-xmark"></i>
        </button>
        <button class="settings-item danger" @click="isDeleteModalOpen = true">
          <div class="item-content">
            <i class="fas fa-trash" />
            <div class="item-text">
              <h3>{{ $t('settings.menu.deleteAccount') }}</h3>
            </div>
          </div>
          <i class="fas fa-chevron-right" />
        </button>

        <button class="settings-item" @click="showDocsModal = true">
          <div class="item-content">
            <i class="fa-solid fa-file"></i>
            <div class="item-text">
              <h3>{{ $t('settings.menu.docs') }}</h3>
            </div>
          </div>
          <i class="fas fa-chevron-right" />
        </button>
      </div>
    </div>

    <!-- Modals -->
    <BaseModal
      v-model="isNameModalOpen"
      :title="$t('settings.modals.changeName.title')"
      set-yinset-auto
    >
      <form class="modal-form" @submit.prevent="handleNameChange">
        <input
          v-model="newDisplayName"
          :placeholder="$t('settings.profile.newDisplayName')"
          class="material-input"
        />
        <button type="submit" :disabled="!newDisplayName">
          {{ $t('settings.profile.save') }}
        </button>
      </form>
    </BaseModal>

    <BaseModal
      v-model="isLocationModalOpen"
      :title="$t('settings.modals.location.title')"
      set-yinset-auto
    >
      <LocationAutocomplete @update:selected-location="handleLocationChange" />
      <div class="location-modal-map">
        <i class="fa-regular fa-map fa-xl"></i>
      </div>
    </BaseModal>

    <BaseModal
      v-model="isDeleteModalOpen"
      :title="$t('settings.modals.deleteAccount.title')"
      set-yinset-auto
    >
      <div class="delete-confirmation">
        <p>{{ $t('settings.modals.deleteAccount.confirmText') }}</p>
        <input
          v-model="deleteConfirmation"
          :placeholder="$t('settings.modals.deleteAccount.emailPlaceholder')"
          class="material-input"
        />
        <button
          class="delete-button danger"
          :disabled="deleteConfirmation !== user?.email"
          @click="handleDeleteAccount"
        >
          {{ $t('settings.modals.deleteAccount.deleteButton') }}
        </button>
      </div>
    </BaseModal>

    <BaseModal
      v-model="isLangModalOpen"
      :title="$t('settings.menu.language')"
      set-yinset-auto
    >
      <LocaleSwitcher />
    </BaseModal>

    <BaseModal
      v-model="isRadiusModalOpen"
      :title="$t('settings.modals.radius.title')"
      set-yinset-auto
    >
      <div class="radius-container">
        <div class="radius-options">
          <button
            v-for="option in radiusOptions"
            :key="option.value"
            class="outline"
            :class="{ active: tempRadius === option.value }"
            @click="selectRadius(option.value)"
          >
            {{ option.label }}
          </button>
        </div>
        <div class="radius-modal-actions">
          <button
            class="cancel-btn secondary"
            @click="isRadiusModalOpen = false"
          >
            {{ $t('common.cancel') }}
          </button>
          <button class="confirm-btn" @click="saveDefaultRadius">
            {{ $t('settings.modals.radius.save') }}
          </button>
        </div>
      </div>
    </BaseModal>

    <BaseModal
      v-model="showCropperModal"
      :title="
        $t('settings.profile.updatePhoto') || $t('settings.profile.updatePhoto')
      "
      set-yinset-auto
    >
      <LoaderIcon v-if="isUploading" />
      <ImageCropper
        v-else
        :preview-url="user?.photoURL || ''"
        :aspect-ratio="1"
        @crop-complete="handleCroppedImage"
        @crop-cancel="closeCropperModal"
      />
    </BaseModal>

    <BaseModal v-model="showDocsModal" :title="$t('docs.docs')" set-yinset-auto>
      <ul class="docs-list">
        <li>
          <NuxtLink to="/privacy">{{ $t('docs.privacy') }}</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/terms">{{ $t('docs.terms') }}</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/cookies">{{ $t('docs.cookies') }}</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/csae">{{ $t('docs.csae') }}</NuxtLink>
        </li>
      </ul>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watchEffect } from 'vue';
import { updateProfile, deleteUser, signOut } from 'firebase/auth';
import {
  doc,
  setDoc,
  getDoc,
  deleteDoc,
  collection,
  query,
  where,
  getDocs,
  writeBatch,
} from 'firebase/firestore';
import {
  getStorage,
  ref as storageRef,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage';

// Page metadata
definePageMeta({
  middleware: 'auth',
});

// Composables
const { user } = useAuth();
const { $auth, $firestore } = useNuxtApp();
const defaultLocation = useState('defaultLocation');
const { showToast } = useToast();
const selectedLocation = useState('selectedLocation');
const localePath = useLocalePath();

const isNameModalOpen = ref(false);
const isLocationModalOpen = ref(false);
const isLangModalOpen = ref(false);
const isDeleteModalOpen = ref(false);
const newDisplayName = ref('');
const deleteConfirmation = ref('');
const isUploading = ref(false);
const showDocsModal = ref(false);

const { radiusOptions } = useOfferConstants();
const currentRadius = useState('radius');
const { t } = useI18n();

const showCropperModal = ref(false);
const tempRadius = ref(200);
const isRadiusModalOpen = ref(false);

const selectRadius = (value) => {
  tempRadius.value = value;
};

const {
  isAvailable: pushAvailable,
  hasPermission: pushEnabled,
  requestNotificationPermission: requestPushPermission,
} = usePushNotifications();

const {
  isAvailable: localAvailable,
  hasPermission: localEnabled,
  requestNotificationPermission: requestLocalPermission,
} = useLocalNotifications();

// Unified notification handling for settings
const notificationsAvailable = computed(
  () => pushAvailable.value || localAvailable.value
);
const notificationsEnabled = computed(
  () => pushEnabled.value || localEnabled.value
);

// Handle notification permission request
const handleNotificationPermission = async () => {
  let success = false;

  try {
    // Try to enable both types if available
    if (localAvailable.value) {
      success = (await requestLocalPermission()) || success;
    }

    if (pushAvailable.value) {
      success = (await requestPushPermission()) || success;
    }

    showToast(
      success
        ? t('settings.notifications.enableSuccess')
        : t('settings.notifications.enableError'),
      success ? 'success' : 'error'
    );
  } catch (error) {
    messageLogger('Error requesting notification permissions:', error);
    showToast(t('settings.notifications.enableError'), 'error');
  }
};

const saveDefaultRadius = async () => {
  if (!user.value?.uid) return;

  try {
    const userDocRef = doc($firestore, 'users', user.value.uid);
    await setDoc(
      userDocRef,
      { defaultRadius: tempRadius.value },
      { merge: true }
    );
    currentRadius.value = tempRadius.value;
    isRadiusModalOpen.value = false;
    showToast(t('settings.notifications.radius.success'), 'success');
  } catch (error) {
    messageLogger('Error updating default radius:', error);
    showToast(t('settings.notifications.radius.error'), 'error');
  }
};

// State
const nameChanges = ref<NameChangeLimit>({
  count: 0,
  lastReset: new Date().toISOString(),
  nextReset: new Date().toISOString(),
});

// Computed
const canChangeName = computed(() => {
  return nameChanges.value.count < 2;
});

const remainingTime = computed(() => {
  const nextReset = new Date(nameChanges.value.nextReset);
  const now = new Date();
  const diff = nextReset.getTime() - now.getTime();

  if (diff <= 0) {
    return '0h 0m';
  }

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  return `${hours}h ${minutes}m`;
});

// Helper Functions
const updateUserProfiles = async (updates: {
  displayName?: string;
  photoURL?: string;
}) => {
  if (!user.value?.uid) return;

  try {
    // Update private user document
    const userDocRef = doc($firestore, 'users', user.value.uid);
    await setDoc(userDocRef, updates, { merge: true });

    // For public profile, only include fields that are provided
    const publicProfileUpdates = {
      updatedAt: Date.now(),
    };

    if (updates.displayName) {
      publicProfileUpdates.userName = updates.displayName;
    }
    if (updates.photoURL) {
      publicProfileUpdates.photoURL = updates.photoURL;
    }

    // Update public profile
    const publicProfileRef = doc($firestore, 'userProfiles', user.value.uid);
    await setDoc(publicProfileRef, publicProfileUpdates, { merge: true });
  } catch (error) {
    messageLogger('Error updating user profiles:', error);
    throw error;
  }
};

const updateNameChangeLimits = async (
  limits: Omit<NameChangeLimit, 'nextReset'>
) => {
  if (!user.value?.uid) return;

  try {
    const userDocRef = doc($firestore, 'users', user.value.uid);

    // Calculate the next reset time (midnight of the next day from lastReset)
    const lastReset = new Date(limits.lastReset);
    const nextReset = new Date(lastReset);
    nextReset.setDate(lastReset.getDate() + 1);
    nextReset.setHours(0, 0, 0, 0);

    const updatedLimits = {
      ...limits,
      nextReset: nextReset.toISOString(),
    };

    await setDoc(
      userDocRef,
      {
        nameChangeLimits: updatedLimits,
      },
      { merge: true }
    );

    // Update local state
    nameChanges.value = updatedLimits;
  } catch (error) {
    messageLogger('Error updating name change limits:', error);
    showToast(t('settings.notifications.nameChangeLimits.error'), 'error');
  }
};

const checkAndResetNameChanges = async () => {
  const now = new Date();
  const nextReset = new Date(nameChanges.value.nextReset);

  if (now.getTime() >= nextReset.getTime()) {
    const newLimits = {
      count: 0,
      lastReset: now.toISOString(),
    };
    await updateNameChangeLimits(newLimits);
    return true;
  }
  return false;
};

// This will handle the cropped image when the user completes cropping
const handleCroppedImage = async (croppedFile: File) => {
  if (!user.value?.uid) return;

  try {
    isUploading.value = true;
    const storage = getStorage();
    const imageRef = storageRef(storage, `users/${user.value.uid}/profile`);
    const snapshot = await uploadBytes(imageRef, croppedFile);
    const downloadURL = await getDownloadURL(snapshot.ref);

    // Update Firebase Auth profile
    await updateProfile($auth.currentUser, { photoURL: downloadURL });

    // Update both profiles with new photo URL
    await updateUserProfiles({ photoURL: downloadURL });

    user.value = { ...user.value, photoURL: downloadURL };
    showToast(t('settings.notifications.profilePicture.success'), 'success');

    // Close the modal
    closeCropperModal();
  } catch (error) {
    messageLogger('Error updating profile image:', error);
    showToast(t('settings.notifications.profilePicture.error'), 'error');
  } finally {
    isUploading.value = false;
  }
};

// Close the cropper modal
const closeCropperModal = () => {
  showCropperModal.value = false;
};

const handleNameChange = async () => {
  if (!canChangeName.value || !newDisplayName.value || !user.value) return;

  try {
    const wasReset = await checkAndResetNameChanges();

    if (!wasReset && nameChanges.value.count >= 2) {
      showToast(t('settings.notifications.displayName.limitReached'), 'error');
      return;
    }

    // Update Firebase Auth profile
    await updateProfile($auth.currentUser, {
      displayName: newDisplayName.value,
    });

    // Update both profiles with new display name
    await updateUserProfiles({ displayName: newDisplayName.value });

    user.value = { ...user.value, displayName: newDisplayName.value };

    const newLimits = {
      ...nameChanges.value,
      count: nameChanges.value.count + 1,
    };

    await updateNameChangeLimits(newLimits);

    isNameModalOpen.value = false;
    newDisplayName.value = '';

    showToast(t('settings.notifications.displayName.success'), 'success');
  } catch (error) {
    messageLogger('Error updating display name:', error);
    showToast(t('settings.notifications.displayName.error'), 'error');
  }
};

const handleLocationChange = async (location: { lat: number; lon: number }) => {
  if (!user.value?.uid) return;

  try {
    const userDocRef = doc($firestore, 'users', user.value.uid);
    await setDoc(userDocRef, { defaultLocation: location }, { merge: true });
    defaultLocation.value = location;
    isLocationModalOpen.value = false;
    selectedLocation.value = location;
    showToast(t('settings.notifications.location.success'), 'success');
  } catch (error) {
    messageLogger('Error updating default location:', error);
    showToast(t('settings.notifications.location.error'), 'error');
  }
};

const handleLogout = async () => {
  try {
    await signOut($auth);
    navigateTo('/login');
  } catch (error) {
    messageLogger('Error signing out:', error);
    showToast(t('settings.notifications.logout.error'), 'error');
  }
};

const handleDeleteAccount = async () => {
  if (deleteConfirmation.value !== user.value?.email) return;

  try {
    const uid = user.value.uid;
    const { $firestore } = useNuxtApp();

    // Delete user's profile picture from storage
    try {
      const storage = getStorage();
      const imageRef = storageRef(storage, `users/${uid}/profile`);
      await deleteObject(imageRef);
    } catch (error) {
      messageLogger('Error deleting profile picture:', error);
      // Continue with account deletion even if image deletion fails
    }

    // Get all user's offers
    const offersRef = collection($firestore, 'offers');
    const q = query(offersRef, where('userId', '==', uid));
    const offersSnapshot = await getDocs(q);

    // Create a batch operation
    const batch = writeBatch($firestore);

    // Add all offer updates to batch
    offersSnapshot.forEach((doc) => {
      batch.update(doc.ref, {
        archived: true,
        status: 'finished',
        updatedAt: Date.now(),
      });
    });

    // Delete user documents and commit offer updates in parallel
    await Promise.all([
      batch.commit(),
      deleteDoc(doc($firestore, 'users', uid)),
      deleteDoc(doc($firestore, 'userProfiles', uid)),
    ]);

    // Delete Firebase Auth user
    await deleteUser($auth.currentUser);

    navigateTo('/');
    showToast(t('settings.deleteAccount.success'), 'success');
  } catch (error) {
    messageLogger('Error deleting account:', error);
    showToast(t('settings.deleteAccount.error'), 'error');
  }
};

// Watch Effects
watchEffect(async () => {
  if (!user.value?.uid) return;

  try {
    const userDocRef = doc($firestore, 'users', user.value.uid);
    const userDoc = await getDoc(userDocRef);

    if (userDoc.exists()) {
      const userData = userDoc.data();
      defaultLocation.value = userData.defaultLocation ?? null;
      tempRadius.value = userData.defaultRadius ?? null;

      if (userData.nameChangeLimits) {
        if (!userData.nameChangeLimits.nextReset) {
          const lastReset = new Date(userData.nameChangeLimits.lastReset);
          const nextReset = new Date(lastReset);
          nextReset.setDate(lastReset.getDate() + 1);
          nextReset.setHours(0, 0, 0, 0);

          await updateNameChangeLimits({
            count: userData.nameChangeLimits.count,
            lastReset: userData.nameChangeLimits.lastReset,
          });
        } else {
          nameChanges.value = userData.nameChangeLimits;
          await checkAndResetNameChanges();
        }
      } else {
        const initialLimits = {
          count: 0,
          lastReset: new Date().toISOString(),
        };
        await updateNameChangeLimits(initialLimits);
      }
    }
  } catch (error) {
    messageLogger('Error fetching user data:', error);
  }
});
</script>

<style lang="scss" scoped>
.settings-card {
  margin: calc(70px + env(safe-area-inset-top)) 10px 10px 10px;
  border-radius: 10px;
  border: 1px solid var(--color-gray-light);
}

.profile-section {
  padding: 2rem;
  background: linear-gradient(
    to bottom,
    var(--color-green-light),
    var(--color-green)
  );
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

.profile-image {
  position: relative;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 2px solid white;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .profile-image-default {
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--color-gray-light);
    color: var(--color-gray);
    height: 100%;
  }

  .image-overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s ease;
    color: white;

    &:hover {
      opacity: 1;
    }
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
    display: inline-block;
    font-size: 0.9rem;
    border: 1px solid var(--color-black);
    border-radius: 10px;
    padding: 5px 15px;
    white-space: wrap;
    word-break: break-all;
  }
}

.edit-btn {
  color: var(--color-black);
  background: transparent;
  padding: 0.5rem;
  width: auto;
  border: none;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .limit-text {
    font-size: 0.7rem;
    margin-left: 0.5rem;
  }
}

.settings-item {
  color: var(--color-black);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  cursor: pointer;
  transition: background-color 0.2s;
  box-sizing: border-box;
  min-height: 70px;
  width: 100%;
  background: none;
  border: none;
  text-align: left;

  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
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
    }

    p {
      font-size: 0.9rem;
      color: var(--color-gray);
    }
  }
}

.location-modal-map {
  color: var(--color-gray);
  width: 100%;
  height: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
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
  width: 100%;
  background: transparent;

  &:focus {
    outline: none;
    border-color: var(--color-green);
  }
}

.delete-confirmation {
  text-align: center;
  padding: 1rem;

  p {
    margin-bottom: 1rem;
    color: var(--color-gray-dark);
  }

  .delete-button {
    margin-top: 1rem;
    width: 100%;
  }
}

.radius-container {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.radius-options {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 300px;
  overflow-y: auto;

  /* Customize scrollbar */
  scrollbar-width: thin; /* Firefox */
  scrollbar-color: var(--color-gray) transparent; /* Firefox */

  /* Webkit scrollbar styling */
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background-color: var(--color-gray);
    border-radius: 3px;
  }

  button {
    &.active {
      background-color: var(--color-green);
    }
  }
}

.radius-modal-actions {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

.docs-list {
  display: flex;
  flex-direction: column;
  gap: 10px;

  a {
    color: var(--color-green);
  }
}

.hidden {
  display: none;
}
</style>
