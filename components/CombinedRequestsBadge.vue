<!-- components/CombinedRequestsBadge.vue -->
<template>
  <span v-if="totalCount > 0" class="combined-badge">
    {{ displayCount }}
  </span>
</template>

<script setup lang="ts">
import { usePendingRequests } from '~/composables/usePendingRequests';
import { useAcceptedRequests } from '~/composables/useAcceptedRequests';

const props = defineProps({
  maxDisplay: {
    type: Number,
    default: 99,
  },
});

const { pendingRequestsCount, pendingRequests } = usePendingRequests();
const { acceptedRequestsCount, acceptedRequests } = useAcceptedRequests();
const { showJoinRequestNotification, showNotification } =
  useLocalNotifications();
const { t } = useI18n();

// Store processed notification IDs to prevent duplicates
const processedPendingIds = ref(new Set());
const processedAcceptedIds = ref(new Set());
const isInitialized = ref(false);

// Calculate the total count of both request types
const totalCount = computed(() => {
  return pendingRequestsCount.value + acceptedRequestsCount.value;
});

// Format the display count to show "99+" if it exceeds maxDisplay
const displayCount = computed(() => {
  return totalCount.value > props.maxDisplay
    ? `${props.maxDisplay}+`
    : totalCount.value.toString();
});

// Create a fingerprint for a pending request to use as ID
const getPendingRequestId = (request) => {
  return `pending-${request.offerId}-${request.userId}-${request.requestedAt}`;
};

// Create a fingerprint for an accepted request to use as ID
const getAcceptedRequestId = (request) => {
  return `accepted-${request.offerId}-${request.userId}-${request.acceptedAt}`;
};

// Process pending requests and show notifications for new ones
const processPendingRequests = async () => {
  if (!pendingRequests.value || pendingRequests.value.length === 0) return;

  // Only process if document is visible (app is in foreground)
  if (document.visibilityState !== 'visible') return;

  const newRequests = pendingRequests.value.filter((req) => {
    // Check if this is a recent request (within the last minute)
    const isRecentRequest = Date.now() - (req.requestedAt || 0) < 60000;
    const requestId = getPendingRequestId(req);
    return isRecentRequest && !processedPendingIds.value.has(requestId);
  });

  // Process any new requests
  for (const request of newRequests) {
    const requestId = getPendingRequestId(request);
    const offerTitle = request.offerTitle || 'your offer';
    const offerId = request.offerId;
    const userName = request.userName || 'Someone';

    // Add to processed set before showing notification to prevent race conditions
    processedPendingIds.value.add(requestId);

    // Show notification
    await showJoinRequestNotification(userName, offerId, offerTitle);
  }
};

// Process accepted requests and show notifications for new ones
const processAcceptedRequests = async () => {
  if (!acceptedRequests.value || acceptedRequests.value.length === 0) return;

  // Only process if document is visible (app is in foreground)
  if (document.visibilityState !== 'visible') return;

  const newAcceptances = acceptedRequests.value.filter((req) => {
    // Check if this is a recent acceptance (within the last minute)
    const isRecent = Date.now() - (req.acceptedAt || 0) < 60000;
    const requestId = getAcceptedRequestId(req);
    return isRecent && !processedAcceptedIds.value.has(requestId);
  });

  // Process any new acceptances
  for (const request of newAcceptances) {
    const requestId = getAcceptedRequestId(request);
    const offerTitle = request.offerTitle || 'an activity';
    const offerId = request.offerId;

    // Add to processed set before showing notification to prevent race conditions
    processedAcceptedIds.value.add(requestId);

    // Show notification
    const title = t('notifications.requestAccepted.title');
    const body = t('notifications.requestAccepted.body', { offerTitle });
    await showNotification(title, body, 'request_accepted', { offerId });
  }
};

// Handle visibility change (app becomes visible)
const handleVisibilityChange = () => {
  if (document.visibilityState === 'visible' && isInitialized.value) {
    // Don't process notifications when the app first becomes visible
    // This prevents notifications when just opening the app
    return;
  }
};

// Initial setup when component mounts
onMounted(() => {
  // Mark component as initialized
  isInitialized.value = true;

  // Add visibility change listener
  document.addEventListener('visibilitychange', handleVisibilityChange);

  // Initial processing of existing requests (without notifications)
  if (pendingRequests.value) {
    pendingRequests.value.forEach((req) => {
      processedPendingIds.value.add(getPendingRequestId(req));
    });
  }

  if (acceptedRequests.value) {
    acceptedRequests.value.forEach((req) => {
      processedAcceptedIds.value.add(getAcceptedRequestId(req));
    });
  }
});

onUnmounted(() => {
  document.removeEventListener('visibilitychange', handleVisibilityChange);
});

// Watch for changes in pending requests
watch(
  pendingRequests,
  async () => {
    if (isInitialized.value) {
      await processPendingRequests();
    }
  },
  { deep: true }
);

// Watch for changes in accepted requests
watch(
  acceptedRequests,
  async () => {
    if (isInitialized.value) {
      await processAcceptedRequests();
    }
  },
  { deep: true }
);
</script>

<style lang="scss" scoped>
.combined-badge {
  box-sizing: border-box;
  position: absolute;
  top: -8px;
  right: -8px;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  background-color: var(--color-red);
  color: white;
  border-radius: 9px;
  font-size: 12px !important;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}
</style>
