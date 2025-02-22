<!-- components/NeighborsRequests.vue -->
<template>
  <div v-if="hasAnyRequests" class="join-requests-section">
    <h3>{{ $t('offers.joinRequests.title') }}</h3>
    <div class="requests-list">
      <div
        v-for="offer in offersWithRequests"
        :key="offer.id"
        class="offer-requests"
      >
        <h4>{{ offer.title }}</h4>

        <!-- Pending Requests -->
        <div v-if="getPendingRequests(offer).length > 0">
          <p class="requests-subtitle">
            {{ $t('offers.joinRequests.pending') }}
          </p>
          <div class="requests">
            <div
              v-for="request in getPendingRequests(offer)"
              :key="request.userId"
              class="request-item"
            >
              <div class="user-info">
                <NeighborsImage
                  v-if="userProfiles[request.userId]?.photoURL"
                  :user-photo="userProfiles[request.userId].photoURL"
                  class="user-avatar"
                />
                <span v-else class="user-avatar-placeholder">
                  <i class="fa-regular fa-user"></i>
                </span>
                <span class="username">
                  {{
                    userProfiles[request.userId]?.userName ||
                    $t('common.anonymous')
                  }}
                </span>
              </div>
              <div class="request-actions">
                <button
                  class="accept-btn"
                  :disabled="isAccepting === request.userId"
                  @click="acceptRequest(offer.id, request)"
                >
                  {{
                    isAccepting === request.userId
                      ? $t('offers.joinRequests.accepting')
                      : $t('offers.joinRequests.accept')
                  }}
                </button>
                <button
                  class="remove-btn"
                  :disabled="isRemoving === request.userId"
                  @click="showRemoveConfirmation(offer.id, request)"
                >
                  <i class="fas fa-times"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Accepted Requests -->
        <div v-if="getAcceptedRequests(offer).length > 0">
          <p class="requests-subtitle">
            {{ $t('offers.joinRequests.accepted') }}
          </p>
          <div class="requests">
            <div
              v-for="request in getAcceptedRequests(offer)"
              :key="request.userId"
              class="request-item accepted"
            >
              <div class="user-info">
                <img
                  v-if="userProfiles[request.userId]?.photoURL"
                  :src="userProfiles[request.userId].photoURL"
                  :alt="userProfiles[request.userId].userName"
                  class="user-avatar"
                />
                <span v-else class="user-avatar-placeholder">
                  <i class="fa-regular fa-user"></i>
                </span>
                <span class="username">
                  {{
                    userProfiles[request.userId]?.userName ||
                    $t('common.anonymous')
                  }}
                </span>
              </div>
              <div class="request-actions">
                <div class="status-badge">
                  <i class="fas fa-check"></i>
                  {{ $t('offers.joinRequests.statusAccepted') }}
                </div>
                <button
                  class="unaccept-btn"
                  @click="showUnacceptConfirmation(offer.id, request)"
                >
                  <i class="fas fa-undo"></i>
                </button>
                <button
                  class="remove-btn"
                  @click="showRemoveConfirmation(offer.id, request)"
                >
                  <i class="fas fa-times"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Add this with your other modals -->
    <BaseModal
      v-model="isUnacceptModalOpen"
      :title="$t('offers.joinRequests.unaccept.title')"
      set-yinset-auto
    >
      <div class="confirmation-modal">
        <p>{{ $t('offers.joinRequests.unaccept.message') }}</p>
        <div class="modal-actions">
          <button class="secondary-btn" @click="isUnacceptModalOpen = false">
            {{ $t('common.cancel') }}
          </button>
          <button
            class="danger-btn"
            :disabled="isUnaccepting"
            @click="
              unacceptRequest(
                selectedRequest?.offerId,
                selectedRequest?.request
              )
            "
          >
            {{
              isUnaccepting
                ? $t('offers.joinRequests.unaccept.unaccepting')
                : $t('offers.joinRequests.unaccept.confirm')
            }}
          </button>
        </div>
      </div>
    </BaseModal>

    <!-- Remove Request Modal -->
    <BaseModal
      v-model="isRemoveModalOpen"
      :title="$t('offers.joinRequests.remove.title')"
      set-yinset-auto
    >
      <div class="confirmation-modal">
        <p>{{ $t('offers.joinRequests.remove.message') }}</p>
        <div class="modal-actions">
          <button class="secondary-btn" @click="isRemoveModalOpen = false">
            {{ $t('common.cancel') }}
          </button>
          <button
            class="danger-btn"
            :disabled="isRemoving"
            @click="confirmRemoveRequest"
          >
            {{
              isRemoving
                ? $t('offers.joinRequests.remove.removing')
                : $t('offers.joinRequests.remove.confirm')
            }}
          </button>
        </div>
      </div>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import { doc, getDoc, updateDoc } from 'firebase/firestore';

interface Request {
  userId: string;
  accepted: boolean;
  requestedAt: number;
}

const props = defineProps<{
  offers;
}>();

const emit = defineEmits<{
  (e: 'update:offers', offers): void;
}>();

const { $firestore } = useNuxtApp();
const { t } = useI18n();
const { showToast } = useToast();

// Refs
const userProfiles = ref({});
const isAccepting = ref<string | null>(null);
const isRemoving = ref<string | null>(null);
const isUnaccepting = ref<string | null>(null);
const isRemoveModalOpen = ref(false);
const isUnacceptModalOpen = ref(false);
const selectedRequest = ref<{ offerId: string; request: Request } | null>(null);

// Computed
const hasAnyRequests = computed(() =>
  props.offers.some((offer) => offer.requests?.length > 0)
);

const offersWithRequests = computed(() =>
  props.offers.filter((offer) => offer.requests?.length > 0)
);

// Helper functions
const getPendingRequests = (offer) => {
  return offer.requests?.filter((request) => !request.accepted) || [];
};

const getAcceptedRequests = (offer) => {
  return offer.requests?.filter((request) => request.accepted) || [];
};

const fetchUserProfile = async (userId: string) => {
  if (userProfiles.value[userId]) return;

  try {
    const profileDoc = await getDoc(doc($firestore, 'userProfiles', userId));
    if (profileDoc.exists()) {
      userProfiles.value[userId] = profileDoc.data();
    }
  } catch (error) {
    console.error('Error fetching user profile:', error);
  }
};

const fetchRequestUserProfiles = async () => {
  const userIds = new Set<string>();
  offersWithRequests.value.forEach((offer) => {
    offer.requests?.forEach((request: Request) => {
      userIds.add(request.userId);
    });
  });

  await Promise.all([...userIds].map(fetchUserProfile));
};

// Actions
const acceptRequest = async (offerId: string, request: Request) => {
  isAccepting.value = request.userId;
  try {
    const offerRef = doc($firestore, 'offers', offerId);
    const offerDoc = await getDoc(offerRef);

    if (offerDoc.exists()) {
      const currentRequests = offerDoc.data().requests || [];
      const updatedRequests = currentRequests.map((r: Request) =>
        r.userId === request.userId ? { ...r, accepted: true } : r
      );

      await updateDoc(offerRef, { requests: updatedRequests });

      const updatedOffers = props.offers.map((offer) =>
        offer.id === offerId ? { ...offer, requests: updatedRequests } : offer
      );
      emit('update:offers', updatedOffers);

      showToast(t('offers.joinRequests.acceptSuccess'), 'success');
    }
  } catch (error) {
    console.error('Error accepting request:', error);
    showToast(t('offers.joinRequests.acceptError'), 'error');
  } finally {
    isAccepting.value = null;
  }
};

const unacceptRequest = async (offerId: string, request: Request) => {
  isUnaccepting.value = request.userId;
  try {
    const offerRef = doc($firestore, 'offers', offerId);
    const offerDoc = await getDoc(offerRef);

    if (offerDoc.exists()) {
      const currentRequests = offerDoc.data().requests || [];
      const updatedRequests = currentRequests.map((r: Request) =>
        r.userId === request.userId ? { ...r, accepted: false } : r
      );

      await updateDoc(offerRef, { requests: updatedRequests });

      const updatedOffers = props.offers.map((offer) =>
        offer.id === offerId ? { ...offer, requests: updatedRequests } : offer
      );
      emit('update:offers', updatedOffers);

      showToast(t('offers.joinRequests.unacceptSuccess'), 'success');
      isUnacceptModalOpen.value = false;
    }
  } catch (error) {
    console.error('Error unaccepting request:', error);
    showToast(t('offers.joinRequests.unacceptError'), 'error');
  } finally {
    isUnaccepting.value = null;
    selectedRequest.value = null;
  }
};

const showRemoveConfirmation = (offerId: string, request: Request) => {
  selectedRequest.value = { offerId, request };
  isRemoveModalOpen.value = true;
};

const showUnacceptConfirmation = (offerId: string, request: Request) => {
  selectedRequest.value = { offerId, request };
  isUnacceptModalOpen.value = true;
};

const confirmRemoveRequest = async () => {
  if (!selectedRequest.value) return;

  isRemoving.value = selectedRequest.value.request.userId;
  try {
    const { offerId, request } = selectedRequest.value;
    const offerRef = doc($firestore, 'offers', offerId);
    const offerDoc = await getDoc(offerRef);

    if (offerDoc.exists()) {
      const currentRequests = offerDoc.data().requests || [];
      const updatedRequests = currentRequests.filter(
        (r: Request) => r.userId !== request.userId
      );

      await updateDoc(offerRef, { requests: updatedRequests });

      const updatedOffers = props.offers.map((offer) =>
        offer.id === offerId ? { ...offer, requests: updatedRequests } : offer
      );
      emit('update:offers', updatedOffers);

      showToast(t('offers.joinRequests.remove.success'), 'success');
      isRemoveModalOpen.value = false;
    }
  } catch (error) {
    console.error('Error removing request:', error);
    showToast(t('offers.joinRequests.remove.error'), 'error');
  } finally {
    isRemoving.value = null;
    selectedRequest.value = null;
  }
};

// Initialize
watchEffect(async () => {
  await fetchRequestUserProfiles();
});
</script>

<style lang="scss" scoped>
.request-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.cancel-btn {
  padding: 0.5rem;
  border: none;
  background: transparent;
  color: var(--color-gray);
  cursor: pointer;
  border-radius: 50%;
  transition: all 0.2s ease;

  &:hover {
    background-color: var(--color-gray-light);
    color: var(--color-red);
  }
}

.confirmation-modal {
  padding: 1.5rem;
  text-align: center;

  p {
    margin-bottom: 1.5rem;
    color: var(--color-gray);
  }
}

.modal-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;

  button {
    padding: 0.75rem 1.5rem;
    border-radius: 8px;
    font-size: 0.875rem;
    cursor: pointer;
    transition: all 0.2s ease;

    &.secondary-btn {
      background-color: transparent;
      border: 1px solid var(--color-gray-light);
      color: var(--color-gray);

      &:hover {
        background-color: var(--color-gray-light);
      }
    }

    &.danger-btn {
      background-color: var(--color-red);
      color: white;
      border: none;

      &:hover:not(:disabled) {
        opacity: 0.9;
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }
  }
}

.my-offers {
  margin: calc(70px + env(safe-area-inset-top)) 10px 10px 10px;
}

h2 {
  margin: 0 0 10px 0;
}

.join-requests-section {
  margin-bottom: 2rem;
  padding: 1rem;
  background-color: white;
  border-radius: 12px;
  border: 1px solid var(--color-gray-light);

  h3 {
    font-size: 1.25rem;
    margin-bottom: 1rem;
    color: var(--color-black);
  }
}

.offer-requests {
  margin-bottom: 1.5rem;

  h4 {
    font-size: 1rem;
    color: var(--color-gray);
    margin-bottom: 0.5rem;
  }
}

.requests {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.requests-subtitle {
  font-size: 0.875rem;
  color: var(--color-gray);
  margin: 1rem 0 0.5rem;
  font-weight: 500;
}

.request-item {
  &.accepted {
    background-color: rgb(243 244 246);

    .status-badge {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--color-green);
      font-size: 0.875rem;
      font-weight: 500;

      i {
        font-size: 0.75rem;
      }
    }
  }
}

.request-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem;
  background-color: rgb(249 250 251);
  border-radius: 8px;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgb(243 244 246);
  }
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 9999px;
  object-fit: cover;
}

.user-avatar-placeholder {
  width: 32px;
  height: 32px;
  border-radius: 9999px;
  background-color: var(--color-gray-light);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-gray);
}

.username {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-black);
}

.accept-btn {
  padding: 0.5rem 1rem;
  background-color: var(--color-green);
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    opacity: 0.9;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}

.remove-btn {
  padding: 0.5rem;
  border: none;
  background: transparent;
  color: var(--color-gray);
  cursor: pointer;
  border-radius: 50%;
  transition: all 0.2s ease;

  &:hover {
    background-color: var(--color-gray-light);
    color: var(--color-red);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}
</style>
