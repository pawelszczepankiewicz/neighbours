<template>
  <div
    v-if="user?.uid === card.userId && $route.path.includes('/my-offers')"
    class="delete-offer"
  >
    <span class="fa-solid fa-trash" @click="showDeleteConfirmation"></span>
    <span
      class="fa-solid fa-edit"
      @click="$router.push(localePath(`/offer/${card.id}/edit`))"
    ></span>

    <BaseModal
      v-model="isDeleteModalOpen"
      title="Delete offer?"
      set-yinset-auto
      @closed="handleModalClose"
    >
      <div class="delete-confirmation">
        <p>{{ $t('offers.card.sureDelete') }}</p>
        <p>{{ $t('offers.card.sureDeleteUndone') }}</p>

        <div class="actions">
          <button
            class="cancel-button"
            :disabled="loading"
            @click="handleModalClose"
          >
            Cancel
          </button>
          <button
            class="delete-button"
            :disabled="loading"
            @click="confirmDelete"
          >
            {{
              loading
                ? $t('offers.card.deletingOffer')
                : $t('offers.card.deleteOffer')
            }}
          </button>
        </div>
      </div>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore';

const props = defineProps({
  card: {
    type: Object,
    required: true,
  },
});

const { $firestore } = useNuxtApp();
const { user } = useAuth();
const { showToast } = useToast();
const myOffers = useState('myOffers');
const localePath = useLocalePath();
const { t } = useI18n();

const isDeleteModalOpen = ref(false);
const offerToDelete = ref(null);
const loading = ref(false);

const handleModalClose = () => {
  isDeleteModalOpen.value = false;
  offerToDelete.value = null;
};

const showDeleteConfirmation = () => {
  offerToDelete.value = props.card.id;
  isDeleteModalOpen.value = true;
};

const confirmDelete = async () => {
  if (!offerToDelete.value) return;

  try {
    loading.value = true;

    // Reference to the offer document
    const offerRef = doc($firestore, 'offers', offerToDelete.value);

    // Get all users who might have this offer in their favorites
    const usersRef = collection($firestore, 'users');
    const usersWithFavorites = await getDocs(
      query(usersRef, where('favorites', 'array-contains', offerToDelete.value))
    );

    // Create a batch for atomic operations
    const batch = writeBatch($firestore);

    // Set archived field to true instead of deleting
    batch.update(offerRef, {
      archived: true,
      archivedAt: serverTimestamp(), // Optional: track when it was archived
    });

    // Remove the offer from users' favorites
    usersWithFavorites.forEach((userDoc) => {
      const userData = userDoc.data();
      const updatedFavorites = (userData.favorites || []).filter(
        (favId: string) => favId !== offerToDelete.value
      );
      batch.update(userDoc.ref, { favorites: updatedFavorites });
    });

    // Commit the batch
    await batch.commit();

    // Update local state
    myOffers.value = myOffers.value.filter(
      (offer) => offer.id !== offerToDelete.value
    );

    showToast(t('offers.card.offerArchivedSuccess'), 'success');
    handleModalClose();
  } catch (error) {
    messageLogger(error);
    showToast(t('offers.card.offerArchivedError'), 'error');
  } finally {
    loading.value = false;
  }
};
</script>

<style lang="scss" scoped>
.delete-offer {
  position: absolute;
  right: 20px;
  top: 20px;

  .fa-trash {
    color: var(--color-red);
    margin-right: 10px;
  }
}

.delete-confirmation {
  padding: 20px;
  text-align: center;

  h3 {
    color: var(--color-black);
    margin-bottom: 16px;
    font-size: 1.25rem;
  }

  p {
    color: var(--color-gray);
    margin-bottom: 8px;

    &:last-of-type {
      margin-bottom: 24px;
    }
  }

  .actions {
    display: flex;
    gap: 12px;
    justify-content: center;

    button {
      min-width: 100px;

      &.cancel-button {
        background-color: var(--color-gray-light);
        color: var(--color-black);

        &:hover:not(:disabled) {
          background-color: var(--color-gray);
        }
      }

      &.delete-button {
        background-color: var(--color-red);

        &:hover:not(:disabled) {
          opacity: 0.9;
        }
      }
    }
  }
}
</style>
