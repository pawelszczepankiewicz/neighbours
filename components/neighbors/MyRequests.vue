<template>
  <section class="my-requests">
    <div v-if="card?.status !== 'finished'" class="request-card">
      <h3>{{ $t('myRequests.requestStatus') }}</h3>
      <span class="request-status">{{
        new Date(localCard.myRequests.requestedAt).toLocaleString()
      }}</span>
      <span
        class="request-status"
        :class="{
          accepted: localCard.myRequests.accepted,
          cancelled: isCancelled,
        }"
      >
        {{
          isCancelled
            ? $t('myRequests.status.cancelled')
            : localCard.myRequests.accepted
              ? $t('myRequests.status.accepted')
              : $t('myRequests.status.pending')
        }}
      </span>

      <div v-if="!isCancelled" class="request-actions">
        <button
          class="cancel-btn"
          :disabled="isCancelling === localCard.id"
          @click="showCancelConfirmation(localCard)"
        >
          <i class="fas fa-times"></i>
          {{ $t('myRequests.actions.cancel') }}
        </button>
      </div>
    </div>

    <div
      v-else-if="card?.status === 'finished' && localCard.myRequests.accepted"
      class="request-card"
    >
      <h3>{{ $t('myRequests.addUserOpinion') }}</h3>
      <NeighborsRatingInput
        :user-id-to-rate="card.userId"
        :user-profile="userProfile"
      />
    </div>

    <div
      v-else-if="card?.status === 'finished' && !localCard.myRequests.accepted"
      class="request-card"
    >
      <h3 style="text-align: center">
        {{ $t('myRequests.userNotResponded') }}
      </h3>
    </div>

    <!-- Cancel Modal -->
    <BaseModal
      v-model="isCancelModalOpen"
      :title="$t('myRequests.cancel.title')"
      set-yinset-auto
    >
      <div class="confirmation-modal">
        <p>{{ $t('myRequests.cancel.message') }}</p>
        <div class="modal-actions">
          <button class="secondary" @click="isCancelModalOpen = false">
            {{ $t('common.cancel') }}
          </button>
          <button
            class="danger"
            :disabled="!!isCancelling"
            @click="confirmCancelRequest"
          >
            {{
              isCancelling
                ? $t('myRequests.cancel.canceling')
                : $t('myRequests.cancel.confirm')
            }}
          </button>
        </div>
      </div>
    </BaseModal>
  </section>
</template>

<script setup lang="ts">
import { doc, getDoc, updateDoc } from 'firebase/firestore';

const props = defineProps({
  card: {
    type: Object,
    required: true,
  },
  userProfile: {
    type: Object,
    required: true,
  },
});

const { $firestore } = useNuxtApp();
const { user } = useAuth();
const { showToast } = useToast();
const { t } = useI18n();

const isCancelling = ref<string | null>(null);
const isCancelModalOpen = ref(false);
const selectedRequest = ref(null);
const localCard = ref({ ...props.card });
const isCancelled = ref(false);

// Add watch to keep localCard in sync with props
watch(
  () => props.card,
  (newRequest) => {
    localCard.value = newRequest;
  },
  { deep: true }
);

const showCancelConfirmation = (request) => {
  selectedRequest.value = request;
  isCancelModalOpen.value = true;
};

const confirmCancelRequest = async () => {
  if (!selectedRequest.value || !user.value?.uid) return;

  isCancelling.value = selectedRequest.value.id;
  try {
    const offerRef = doc($firestore, 'offers', selectedRequest.value.id);
    const offerDoc = await getDoc(offerRef);

    if (offerDoc.exists()) {
      const currentRequests = offerDoc.data().requests || [];
      const updatedRequests = currentRequests.filter(
        (request) => request.userId !== user.value?.uid
      );

      await updateDoc(offerRef, { requests: updatedRequests });

      isCancelled.value = true;

      showToast(t('myRequests.cancel.success'), 'success');
      isCancelModalOpen.value = false;
    }
  } catch (error) {
    messageLogger('Error canceling request:', error);
    showToast(t('myRequests.cancel.error'), 'error');
  } finally {
    isCancelling.value = null;
    selectedRequest.value = null;
  }
};
</script>

<style lang="scss" scoped>
.loading,
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  color: var(--color-gray);

  .empty-icon {
    font-size: 48px;
    margin-bottom: 16px;
  }
}

.request-card {
  border-top: 1px solid var(--color-gray-light);
  margin-top: 10px;
  padding-top: 15px;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
}

.request-status {
  font-size: 0.875rem;
  padding: 4px 12px;
  border-radius: 10px;
  background-color: var(--color-gray-light);

  &.accepted {
    background-color: var(--color-green-light);
  }

  &.cancelled {
    color: var(--color-red);
  }
}

.request-actions {
  display: flex;
  gap: 8px;

  .view-btn {
    background-color: var(--color-blue-light);
    color: var(--color-blue);
  }

  .cancel-btn {
    background-color: transparent;
    border: 1px solid var(--color-red);
    color: var(--color-red);
  }
}

.confirmation-modal {
  padding: 24px;
  text-align: center;

  p {
    margin-bottom: 24px;
    color: var(--color-gray);
  }
}

.modal-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}
</style>
