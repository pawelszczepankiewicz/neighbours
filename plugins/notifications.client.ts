// plugins/notifications.client.ts - Modified
import { Capacitor } from '@capacitor/core';
import { PushNotifications } from '@capacitor/push-notifications';
import { LocalNotifications } from '@capacitor/local-notifications';

export default defineNuxtPlugin(() => {
  // Return the plugin object with the request function
  return {
    provide: {
      requestNotificationsAfterLogin: async () => {
        // Only run on native platforms
        if (!Capacitor.isNativePlatform()) {
          return false;
        }

        let success = false;

        try {
          // Set up notification channels (doesn't require permissions)
          if (Capacitor.getPlatform() === 'android') {
            try {
              // Check if channels exist first
              const channels = await LocalNotifications.listChannels();

              // Only create if it doesn't exist
              if (!channels.channels.find((c) => c.id === 'chat_messages')) {
                await LocalNotifications.createChannel({
                  id: 'chat_messages',
                  name: 'Chat Messages',
                  importance: 4,
                  vibration: true,
                });
              }

              if (!channels.channels.find((c) => c.id === 'join_requests')) {
                await LocalNotifications.createChannel({
                  id: 'join_requests',
                  name: 'Join Requests',
                  importance: 4,
                  vibration: true,
                });
              }
            } catch (error) {
              messageLogger('Error setting up notification channels:', error);
            }
          }

          // Request permissions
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

          // Set up listeners once permissions are granted
          if (success) {
            // Set up listener for notification clicks
            LocalNotifications.addListener(
              'localNotificationActionPerformed',
              (notification) => {
                messageLogger('Notification action performed:', notification);
              }
            );

            // Push notification listeners if needed
            if (typeof PushNotifications !== 'undefined') {
              PushNotifications.addListener('registration', (token) => {
                messageLogger(
                  'Push registration success, token: ' + token.value,
                  ''
                );
              });

              PushNotifications.addListener(
                'pushNotificationReceived',
                (notification) => {
                  messageLogger(
                    'Push notification received:',
                    JSON.stringify(notification)
                  );
                }
              );
            }
          }

          return success;
        } catch (error) {
          messageLogger('Error in notification permission flow:', error);
          return false;
        }
      },
    },
  };
});
