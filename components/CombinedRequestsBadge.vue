<!-- components/CombinedRequestsBadge.vue -->
<template>
  <span v-if="totalCount > 0" class="combined-badge">
    {{ displayCount }}
  </span>
</template>

<script setup lang="ts">
import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { usePendingRequests } from '~/composables/usePendingRequests';
import { useAcceptedRequests } from '~/composables/useAcceptedRequests';

const props = defineProps({
  maxDisplay: {
    type: Number,
    default: 99,
  },
});

const { $firestore } = useNuxtApp();
const { pendingRequestsCount, pendingRequests } = usePendingRequests();
const { acceptedRequestsCount, acceptedRequests } = useAcceptedRequests();
const { showJoinRequestNotification, showNotification } =
  useLocalNotifications();
const { t } = useI18n();

const previousPendingCount = ref(0);
const previousAcceptedCount = ref(0);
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

onMounted(() => {
  previousPendingCount.value = pendingRequestsCount.value;
  previousAcceptedCount.value = acceptedRequestsCount.value;
  isInitialized.value = true;
});

// Update the notification flag in Firestore
const markNotificationSent = async (offerId, requestUserId, field) => {
  try {
    const offerRef = doc($firestore, 'offers', offerId);
    const offerDoc = await getDoc(offerRef);

    if (offerDoc.exists()) {
      const offerData = offerDoc.data();
      const requests = offerData.requests || [];

      // Find and update the specific request
      const updatedRequests = requests.map((request) => {
        if (request.userId === requestUserId) {
          return { ...request, [field]: true };
        }
        return request;
      });

      // Update the document
      await updateDoc(offerRef, { requests: updatedRequests });
    }
  } catch (error) {
    messageLogger('Error updating notification status:', error);
  }
};

// Watch for changes in pending requests
watch(
  () => pendingRequestsCount.value,
  async (newCount, oldCount) => {
    // Only show notifications if initialized, count increased, and not the initial load
    if (isInitialized.value && newCount > oldCount && oldCount >= 0) {
      // Find unsent notifications
      if (pendingRequests.value && pendingRequests.value.length > 0) {
        // Get requests that haven't had notifications sent yet
        const unnotifiedRequests = pendingRequests.value.filter(
          (request) => !request.notificationToOwnerSent
        );

        if (unnotifiedRequests.length > 0) {
          // Sort by requestedAt to get the most recent one first
          const sortedRequests = [...unnotifiedRequests].sort(
            (a, b) => (b.requestedAt || 0) - (a.requestedAt || 0)
          );

          for (const request of sortedRequests) {
            const offerTitle = request.offerTitle || '';
            const offerId = request.offerId;
            const userName = t('offer.notifications.someone');

            // Show the notification
            await showJoinRequestNotification(userName, offerId, offerTitle);

            // Mark this notification as sent
            await markNotificationSent(
              offerId,
              request.userId,
              'notificationToOwnerSent'
            );
          }
        }
      }
    }

    // Update the previous count for next comparison
    previousPendingCount.value = newCount;
  }
);

// Watch for changes in accepted requests
watch(
  () => acceptedRequestsCount.value,
  async (newCount, oldCount) => {
    // Only show notifications if initialized and count increased
    if (isInitialized.value && newCount > oldCount && oldCount >= 0) {
      if (acceptedRequests.value && acceptedRequests.value.length > 0) {
        // Get requests that haven't had acceptance notifications sent yet
        const unnotifiedAcceptances = acceptedRequests.value.filter(
          (request) => !request.notificationIfAcceptedSent
        );

        if (unnotifiedAcceptances.length > 0) {
          // Sort by acceptedAt to get the most recent ones first
          const sortedRequests = [...unnotifiedAcceptances].sort(
            (a, b) => (b.acceptedAt || 0) - (a.acceptedAt || 0)
          );

          for (const request of sortedRequests) {
            const offerTitle = request.offerTitle || 'an activity';
            const offerId = request.offerId;

            // Show notification that the request was accepted
            const title = t('notifications.requestAccepted.title');
            const body = t('notifications.requestAccepted.body', {
              offerTitle,
            });
            await showNotification(title, body, 'request_accepted', {
              offerId,
            });

            // Mark this notification as sent
            await markNotificationSent(
              offerId,
              request.userId,
              'notificationIfAcceptedSent'
            );
          }
        }
      }
    }

    // Update previous count for next comparison
    previousAcceptedCount.value = newCount;
  }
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
