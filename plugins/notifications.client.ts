// plugins/native-notification-permission.client.ts
import { Capacitor } from '@capacitor/core';
import { usePushNotifications } from '~/composables/usePushNotifications';
import { useLocalNotifications } from '~/composables/useLocalNotifications';

export default defineNuxtPlugin(async () => {
  // Only run on native platforms (Android/iOS)
  if (!Capacitor.isNativePlatform()) return;

  // Check if we've already requested permissions
  const shouldRequestPermissions = () => {
    const notificationsRequested = localStorage.getItem(
      'notificationsRequested'
    );
    return (
      notificationsRequested !== 'true' && notificationsRequested !== 'false'
    );
  };

  // Unified notification request function
  const requestNotificationPermission = async () => {
    const {
      isAvailable: pushAvailable,
      requestNotificationPermission: requestPush,
    } = usePushNotifications();

    const {
      isAvailable: localAvailable,
      requestNotificationPermission: requestLocal,
    } = useLocalNotifications();

    let success = false;

    try {
      // Try to enable both types of notifications
      if (localAvailable.value) {
        success = (await requestLocal()) || success;
      }

      if (pushAvailable.value) {
        success = (await requestPush()) || success;
      }

      // Save to localStorage that we've requested
      localStorage.setItem('notificationsRequested', String(success));

      return success;
    } catch (error) {
      messageLogger('Error requesting notification permissions:', error);
      localStorage.setItem('notificationsRequested', 'false');
      return false;
    }
  };

  // Only request if permissions haven't been requested before
  if (shouldRequestPermissions()) {
    // Wait for app to initialize
    setTimeout(async () => {
      await requestNotificationPermission();
    }, 2000);
  }

  return {
    provide: {},
  };
});
