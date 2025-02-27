<!-- components/PendingRequestsBadge.vue -->
<template>
  <span v-if="pendingRequestsCount > 0" class="pending-badge">
    {{ displayCount }}
  </span>
</template>

<script setup lang="ts">
import { usePendingRequests } from '~/composables/usePendingRequests';

const props = defineProps({
  maxDisplay: {
    type: Number,
    default: 99,
  },
});

const { pendingRequestsCount } = usePendingRequests();

// Format the display count to show "99+" if it exceeds maxDisplay
const displayCount = computed(() => {
  return pendingRequestsCount.value > props.maxDisplay
    ? `${props.maxDisplay}+`
    : pendingRequestsCount.value.toString();
});
</script>

<style lang="scss" scoped>
.pending-badge {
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
