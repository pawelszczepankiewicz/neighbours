import { ref, onMounted } from 'vue';
import type {
  Token,
  PushNotificationSchema,
  ActionPerformed,
} from '@capacitor/push-notifications';
import { PushNotifications } from '@capacitor/push-notifications';
import messageLogger from '~/utils/messageLogger';

export function usePushNotifications() {
  const pushToken = ref<string | null>(null);

  const initializePushNotifications = async () => {
    // Request permission to use push notifications
    const result = await PushNotifications.requestPermissions();

    if (result.receive === 'granted') {
      // Register with Google to receive push via FCM
      await PushNotifications.register();
    }

    // On success, we should be able to receive notifications
    PushNotifications.addListener('registration', (token: Token) => {
      messageLogger('Push registration success, token: ' + token.value);
      pushToken.value = token.value;
    });

    // Some issue with setup and push will not work
    PushNotifications.addListener('registrationError', (error) => {
      messageLogger('Error on registration: ' + JSON.stringify(error));
    });

    // Show notification payload if the app is open
    PushNotifications.addListener(
      'pushNotificationReceived',
      (notification: PushNotificationSchema) => {
        messageLogger('Push received: ' + JSON.stringify(notification));
      }
    );

    // Method called when tapping on a notification
    PushNotifications.addListener(
      'pushNotificationActionPerformed',
      (notification: ActionPerformed) => {
        messageLogger('Push action performed: ' + JSON.stringify(notification));
      }
    );
  };

  onMounted(() => {
    initializePushNotifications();
  });

  return {
    pushToken,
    initializePushNotifications,
  };
}
