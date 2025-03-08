// plugins/native-notification-permission.client.ts
import { Capacitor } from '@capacitor/core';
import { PushNotifications } from '@capacitor/push-notifications';
import { LocalNotifications } from '@capacitor/local-notifications';

export default defineNuxtPlugin(() => {
  // Return the plugin object immediately
  const plugin = {
    provide: {},
  };

  // Only run the notification setup on native platforms
  if (!Capacitor.isNativePlatform()) {
    return plugin;
  }

  // Check if we've already requested permissions using app storage
  const getNotificationsRequested = () => {
    try {
      return localStorage.getItem('notificationsRequested');
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      return null;
    }
  };

  const setNotificationsRequested = (value) => {
    try {
      localStorage.setItem('notificationsRequested', String(value));
    } catch (error) {
      // Silent fail if localStorage isn't available
      messageLogger('Could not save notification preference to storage', error);
    }
  };

  // Unified notification request function
  const requestNotificationPermission = async () => {
    let success = false;

    try {
      // Check if Local Notifications are available
      if (typeof LocalNotifications !== 'undefined') {
        try {
          const result = await LocalNotifications.requestPermissions();
          if (result.display === 'granted') {
            success = true;
          }
        } catch (error) {
          messageLogger(
            'Error requesting local notification permissions:',
            error
          );
        }
      }

      // Check if Push Notifications are available
      if (typeof PushNotifications !== 'undefined') {
        try {
          const result = await PushNotifications.requestPermissions();
          if (result.receive === 'granted') {
            await PushNotifications.register();
            success = true;
          }
        } catch (error) {
          messageLogger(
            'Error requesting push notification permissions:',
            error
          );
        }
      }

      // Save to storage that we've requested
      setNotificationsRequested(success);
      return success;
    } catch (error) {
      messageLogger('Error in notification permission flow:', error);
      setNotificationsRequested(false);
      return false;
    }
  };

  // Only request if permissions haven't been requested before
  const notificationsRequested = getNotificationsRequested();
  if (notificationsRequested !== 'true' && notificationsRequested !== 'false') {
    // Wait for app to initialize - using setTimeout to not block the plugin return
    setTimeout(async () => {
      await requestNotificationPermission();
    }, 3000);
  }

  return plugin;
});
