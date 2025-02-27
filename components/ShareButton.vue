# ShareButton.vue
<template>
  <button class="share-button" @click="handleShare">
    <i class="fa-regular fa-share-from-square fa-md"></i>
    <span class="share-text">{{ text }}</span>
  </button>
</template>

<script lang="ts" setup>
import { Share } from '@capacitor/share';
import { Capacitor } from '@capacitor/core';

const { t } = useI18n();

const props = defineProps({
  title: {
    type: String,
    default: document?.title || '',
  },
  text: {
    type: String,
    default: 'Share',
  },
  url: {
    type: String,
    default: window?.location?.href || '',
  },
  dialogTitle: {
    type: String,
    default: 'Share this page',
  },
});

const isSharing = ref(false);

const handleShare = async () => {
  if (isSharing.value) return;

  try {
    isSharing.value = true;

    // Check if running in Capacitor (mobile)
    if (Capacitor.isNativePlatform()) {
      await Share.share({
        title: props.title,
        text: props.title,
        url: props.url,
        dialogTitle: props.dialogTitle,
      });
    }
    // Web Share API fallback
    else if (navigator.share) {
      await navigator.share({
        title: props.title,
        text: props.title,
        url: props.url,
      });
    }
    // Clipboard fallback
    else {
      await navigator.clipboard.writeText(props.url);
      alert('Link copied to clipboard!');
    }
  } catch (error) {
    if (error.name !== 'AbortError') {
      console.error('Error sharing:', error);
      // Fallback to clipboard copy if sharing fails
      try {
        await navigator.clipboard.writeText(props.url);
        alert('Link copied to clipboard!');
      } catch (clipboardError) {
        console.error('Error copying to clipboard:', clipboardError);
        alert(t('share.linkCopied'));
      }
    }
  } finally {
    isSharing.value = false;
  }
};
</script>

<style lang="scss" scoped>
.share-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background-color: var(--color-blue);
  color: var(--color-white);
  cursor: pointer;
  transition: all 0.2s ease;
}
</style>
