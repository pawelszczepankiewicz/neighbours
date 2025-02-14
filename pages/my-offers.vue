<template>
  <div class="my-offers">
    <h2>My Offers</h2>

    <NeightbourCards
      :cards-list="offers"
      @delete-card="showDeleteConfirmation"
    />
    <BaseModal
      v-model="isDeleteModalOpen"
      title="Delete offer?"
      set-yinset-auto
      @closed="handleModalClose"
    >
      <div class="delete-confirmation">
        <p>Are you sure you want to delete this offer?</p>
        <p>This action cannot be undone.</p>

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
            {{ loading ? 'Deleting' : 'Delete' }}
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
  orderBy,
  doc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore';

definePageMeta({
  middleware: 'auth',
});

const { $firestore } = useNuxtApp();
const { user } = useAuth();
const { showToast } = useToast();
const offers = ref([]);
const loading = ref(true);
const isDeleteModalOpen = ref(false);
const offerToDelete = ref<string | null>(null);

const fetchMyOffers = async () => {
  try {
    loading.value = true;

    const offersRef = collection($firestore, 'offers');
    const q = query(
      offersRef,
      where('userId', '==', user.value?.uid),
      where('archived', '!=', true),
      orderBy('archived'),
      orderBy('createdAt', 'desc')
    );

    const querySnapshot = await getDocs(q);
    offers.value = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error('Error fetching offers:', error);
    showToast('Error fetching offers', 'error');
  } finally {
    loading.value = false;
  }
};

const showDeleteConfirmation = (card: string) => {
  offerToDelete.value = card.id;
  isDeleteModalOpen.value = true;
};

const handleModalClose = () => {
  isDeleteModalOpen.value = false;
  offerToDelete.value = null;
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
    offers.value = offers.value.filter(
      (offer) => offer.id !== offerToDelete.value
    );

    showToast('Offer archived successfully', 'success');
    handleModalClose();
  } catch (error) {
    console.error('Error archiving offer:', error);
    showToast('Error archiving offer', 'error');
  } finally {
    loading.value = false;
  }
};

watchEffect(() => {
  if (user.value?.uid) {
    fetchMyOffers();
  }
});
</script>

<style lang="scss" scoped>
.my-offers {
  h2 {
    margin-bottom: 20px;
  }

  .offers-count {
    color: var(--color-gray);
    margin-bottom: 20px;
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
