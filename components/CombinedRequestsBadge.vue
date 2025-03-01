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
const { showJoinRequestNotification } = useLocalNotifications();
const { acceptedRequestsCount } = useAcceptedRequests();

const previousCount = ref(0);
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
  previousCount.value = pendingRequestsCount.value;
  isInitialized.value = true;
});

watch(
  () => pendingRequestsCount.value,
  async (newCount, oldCount) => {
    // Only show notifications if:
    // 1. Component is initialized (not the first render)
    // 2. New count is greater than old count (new requests came in)
    // 3. We're not in the initial load (previousCount has been set)
    if (isInitialized.value && newCount > oldCount && oldCount >= 0) {
      // Find the most recent pending request to get its details
      if (pendingRequests.value && pendingRequests.value.length > 0) {
        // Sort by requestedAt to get the most recent one
        const sortedRequests = [...pendingRequests.value].sort(
          (a, b) => (b.requestedAt || 0) - (a.requestedAt || 0)
        );

        const latestRequest = sortedRequests[0];
        const offerTitle = latestRequest.offerTitle || 'your offer';
        const offerId = latestRequest.offerId;
        const userName = latestRequest.userName || 'Someone';

        // Show the notification with actual data
        await showJoinRequestNotification(userName, offerId, offerTitle);
      } else {
        // Fallback if we can't find the specific request details
        await showJoinRequestNotification('Someone', 'unknown', 'your offer');
      }
    }

    // Update the previous count for next comparison
    previousCount.value = newCount;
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
