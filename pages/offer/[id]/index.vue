<template>
  <section class="main-offers">
    <PageTitleBack title="Offer details" />
    <div v-if="offerRef">
      <NeighborsCard :card="offerRef" />
      <button
        v-if="user?.uid && user.uid !== offerRef.userId"
        class="request-to-join"
        :class="{ cancel: hasActiveRequest }"
        @click="hasActiveRequest ? showCancelConfirmation() : requestToJoin()"
      >
        {{
          hasActiveRequest
            ? $t('offer.buttons.cancelRequest')
            : $t('offer.buttons.requestToJoin')
        }}
      </button>
      <ShareButton
        title="Check out this awesome page!"
        text="Share"
        class="share-button"
        :url="fullUrl"
      />
    </div>
    <div v-else class="no-offer">
      <LoaderIcon />
    </div>

    <BaseModal
      v-model="isSendRequestModalOpen"
      :title="$t('offer.modal.sendRequest')"
      set-yinset-auto
    >
      <div class="request-confirmation">
        <p>{{ $t('offer.modal.requestConfirmation') }}</p>
        <div class="modal-actions">
          <button class="cancel-btn" @click="isSendRequestModalOpen = false">
            {{ $t('offer.modal.buttons.cancel') }}
          </button>
          <button
            class="confirm-btn"
            :disabled="isSubmitting"
            @click="confirmRequest"
          >
            {{
              isSubmitting
                ? $t('offer.modal.buttons.sending')
                : $t('offer.modal.buttons.send')
            }}
          </button>
        </div>
      </div>
    </BaseModal>

    <BaseModal
      v-model="isCancelModalOpen"
      :title="$t('offer.modal.cancelRequest')"
      set-yinset-auto
    >
      <div class="request-confirmation">
        <p>{{ $t('offer.modal.cancelConfirmation') }}</p>
        <div class="modal-actions">
          <button class="cancel-btn" @click="isCancelModalOpen = false">
            {{ $t('offer.modal.buttons.back') }}
          </button>
          <button
            class="confirm-btn danger"
            :disabled="isSubmitting"
            @click="confirmCancelRequest"
          >
            {{
              isSubmitting
                ? $t('offer.modal.buttons.canceling')
                : $t('offer.modal.buttons.confirmCancel')
            }}
          </button>
        </div>
      </div>
    </BaseModal>
  </section>
</template>

<script lang="ts" setup>
import { doc, getDoc, updateDoc } from 'firebase/firestore';

interface Request {
  userId: string;
  accepted: boolean;
  requestedAt: number;
}

definePageMeta({
  middleware: 'auth',
});

const { user } = useAuth();
const { showToast } = useToast();
const { t } = useI18n();
const { $firestore } = useNuxtApp();

const isSendRequestModalOpen = ref(false);
const isCancelModalOpen = ref(false);
const isSubmitting = ref(false);
const offerId = useRoute().params.id;
const offerRef = ref<DocumentData | null>(null);

const fullUrl = computed(() => window?.location?.href || '');

const hasActiveRequest = computed(() => {
  if (!user.value?.uid || !offerRef.value?.requests) return false;
  return offerRef.value.requests.some(
    (request: Request) =>
      request.userId === user.value?.uid && !request.accepted
  );
});

const showCancelConfirmation = () => {
  isCancelModalOpen.value = true;
};

const requestToJoin = () => {
  isSendRequestModalOpen.value = true;
};

const confirmRequest = async () => {
  if (!user.value || !offerRef.value) return;

  isSubmitting.value = true;
  try {
    const docRef = doc($firestore, 'offers', offerId as string);
    const currentRequests: Request[] = offerRef.value.requests || [];

    if (currentRequests.some((request) => request.userId === user.value?.uid)) {
      showToast(t('offer.notifications.alreadyRequested'), 'error');
      isSendRequestModalOpen.value = false;
      return;
    }

    const updatedRequests = [
      ...currentRequests,
      {
        userId: user.value.uid,
        accepted: false,
        requestedAt: Date.now(),
      },
    ];

    await updateDoc(docRef, {
      requests: updatedRequests,
    });

    // Update local state
    offerRef.value = { ...offerRef.value, requests: updatedRequests };

    showToast(t('offer.notifications.requestSent'), 'success');
    isSendRequestModalOpen.value = false;
  } catch (error) {
    console.error('Error sending request:', error);
    showToast(t('offer.notifications.requestError'), 'error');
  } finally {
    isSubmitting.value = false;
  }
};

const confirmCancelRequest = async () => {
  if (!user.value || !offerRef.value) return;

  isSubmitting.value = true;
  try {
    const docRef = doc($firestore, 'offers', offerId as string);
    const updatedRequests = offerRef.value.requests.filter(
      (request: Request) => request.userId !== user.value?.uid
    );

    await updateDoc(docRef, {
      requests: updatedRequests,
    });

    offerRef.value = { ...offerRef.value, requests: updatedRequests };

    showToast(t('offer.notifications.requestCanceled'), 'success');
    isCancelModalOpen.value = false;
  } catch (error) {
    console.error('Error canceling request:', error);
    showToast(t('offer.notifications.cancelError'), 'error');
  } finally {
    isSubmitting.value = false;
  }
};

onMounted(async () => {
  const docRef = doc($firestore, 'offers', offerId as string);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    offerRef.value = { id: docSnap.id, ...docSnap.data() };
  }
});
</script>

<style lang="scss" scoped>
.main-offers {
  margin: calc(70px + env(safe-area-inset-top)) 10px 10px 10px;
}

.request-to-join {
  margin: 10px 0 0 0;
  background-color: var(--color-blue);
  color: white;
  transition: all 0.2s ease;

  &.cancel {
    background-color: var(--color-red);
  }

  &:hover {
    opacity: 0.9;
  }
}

.share-button {
  margin-top: 10px;
}

.no-offer {
  height: 60vh;
}

.request-confirmation {
  padding: 1.5rem;
  text-align: center;

  p {
    margin-bottom: 1.5rem;
    color: var(--color-gray);
    font-size: 0.875rem;
  }
}

.modal-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;

  button {
    padding: 0.75rem;
    border-radius: 8px;
    font-size: 0.875rem;
    cursor: pointer;
    transition: all 0.2s ease;

    &.cancel-btn {
      background: transparent;
      color: var(--color-gray);
      border: 1px solid var(--color-gray-light);

      &:hover {
        background: var(--color-gray-light);
      }
    }

    &.confirm-btn {
      background: var(--color-blue);
      color: white;
      border: none;

      &:hover:not(:disabled) {
        opacity: 0.9;
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      &.danger {
        background: var(--color-red);
      }
    }
  }
}
</style>
