import { defineNuxtPlugin } from '#app';
import { Capacitor } from '@capacitor/core';
import { usePushNotifications } from '~/composables/usePushNotifications';

export default defineNuxtPlugin(() => {
  // Only run on client side and in mobile capacitor environment
  if (Capacitor.isNativePlatform()) {
    const { initializePushNotifications } = usePushNotifications();
    initializePushNotifications();
  }
});
