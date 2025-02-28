import { ref, onMounted } from 'vue';
import type {
  Token,
  PushNotificationSchema,
  ActionPerformed,
} from '@capacitor/push-notifications';
import { PushNotifications } from '@capacitor/push-notifications';
import { Capacitor } from '@capacitor/core';
import messageLogger from '~/utils/messageLogger';

export function usePushNotifications() {
  const pushToken = ref<string | null>(null);
  const isAvailable = ref(Capacitor.isNativePlatform());
  const hasPermission = ref(false);

  // Initialize push notification listeners but don't request permission yet
  const initializePushNotifications = async () => {
    // Skip completely on web platforms
    if (!isAvailable.value) {
      messageLogger('Push notifications not available on web', '');
      return;
    }

    try {
      // Set up listeners
      PushNotifications.addListener('registration', (token: Token) => {
        messageLogger('Push registration success, token: ' + token.value);
        pushToken.value = token.value;
      });

      PushNotifications.addListener('registrationError', (error) => {
        messageLogger('Error on registration: ' + JSON.stringify(error));
      });

      PushNotifications.addListener(
        'pushNotificationReceived',
        (notification: PushNotificationSchema) => {
          messageLogger('Push received: ' + JSON.stringify(notification));
        }
      );

      PushNotifications.addListener(
        'pushNotificationActionPerformed',
        (notification: ActionPerformed) => {
          messageLogger(
            'Push action performed: ' + JSON.stringify(notification)
          );
        }
      );
    } catch (error) {
      messageLogger(
        'Error initializing push notifications',
        JSON.stringify(error)
      );
    }
  };

  // This function should be called from a button click or user gesture
  const requestNotificationPermission = async () => {
    if (!isAvailable.value) {
      messageLogger('Push notifications not available on web', '');
      return false;
    }

    try {
      const result = await PushNotifications.requestPermissions();

      if (result.receive === 'granted') {
        hasPermission.value = true;
        await PushNotifications.register();
        return true;
      }
      return false;
    } catch (error) {
      messageLogger(
        'Error requesting notification permissions',
        JSON.stringify(error)
      );
      return false;
    }
  };

  // Check the current permission status
  const checkPermissionStatus = async () => {
    if (!isAvailable.value) {
      return false;
    }

    try {
      const status = await PushNotifications.checkPermissions();
      hasPermission.value = status.receive === 'granted';
      return hasPermission.value;
    } catch (error) {
      messageLogger(
        'Error checking notification permissions',
        JSON.stringify(error)
      );
      return false;
    }
  };

  onMounted(() => {
    if (isAvailable.value) {
      initializePushNotifications();
      checkPermissionStatus();
    }
  });

  return {
    pushToken,
    isAvailable,
    hasPermission,
    requestNotificationPermission,
    checkPermissionStatus,
  };
}
