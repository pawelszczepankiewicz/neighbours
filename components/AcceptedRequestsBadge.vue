<!-- components/AcceptedRequestsBadge.vue -->
<template>
  <span v-if="acceptedRequestsCount > 0" class="accepted-badge">
    {{ displayCount }}
  </span>
</template>

<script setup lang="ts">
import { useAcceptedRequests } from '~/composables/useAcceptedRequests';

const props = defineProps({
  maxDisplay: {
    type: Number,
    default: 99,
  },
});

const { acceptedRequestsCount } = useAcceptedRequests();

// Format the display count to show "99+" if it exceeds maxDisplay
const displayCount = computed(() => {
  return acceptedRequestsCount.value > props.maxDisplay
    ? `${props.maxDisplay}+`
    : acceptedRequestsCount.value.toString();
});
</script>

<style lang="scss" scoped>
.accepted-badge {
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
