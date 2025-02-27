import { ref, onMounted } from 'vue';
import { LocalNotifications } from '@capacitor/local-notifications';
import { useRouter } from 'vue-router';
import { Capacitor } from '@capacitor/core';
import messageLogger from '~/utils/messageLogger';

export function useLocalNotifications() {
  const router = useRouter();
  const notificationsReady = ref(false);
  const { t } = useI18n();
  const localePath = useLocalePath();

  const setupChannels = async () => {
    if (Capacitor.getPlatform() === 'android') {
      // Optionally check if channels exist first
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
    }
  };
  const initializeLocalNotifications = async () => {
    try {
      // Request permissions
      const permissionStatus = await LocalNotifications.requestPermissions();

      if (permissionStatus.display === 'granted') {
        notificationsReady.value = true;
      }

      await setupChannels();

      // Set up listener for notification clicks
      LocalNotifications.addListener(
        'localNotificationActionPerformed',
        (notification) => {
          messageLogger('Notification action performed:', notification);

          // Extract data from the notification
          const extraData = notification.notification.extra;

          // Navigate based on notification type
          if (extraData) {
            if (extraData.type === 'chat_message' && extraData.chatId) {
              router.push(localePath(`/chat`));
            } else if (extraData.type === 'join_request' && extraData.offerId) {
              router.push(localePath(`/offers`));
            }
          }
        }
      );
    } catch (error) {
      messageLogger('Error initializing local notifications:', error);
    }
  };

  // Function to show a notification
  const showNotification = async (title, body, type, extraData = {}) => {
    if (!notificationsReady.value) {
      messageLogger('Local notifications not ready');
      return;
    }

    try {
      // Generate a smaller integer ID
      const notificationId = Math.floor(Math.random() * 100000);

      await LocalNotifications.schedule({
        notifications: [
          {
            id: notificationId,
            title: title,
            body: body,
            extra: {
              type,
              ...extraData,
            },
            // Optional configurations
            smallIcon: 'ic_stat_chat',
            iconColor: '#2563eb',
          },
        ],
      });
    } catch (error) {
      messageLogger('Error scheduling notification:', error);
    }
  };

  // Specific function for join request notifications
  const showJoinRequestNotification = async (userName, offerId, offerTitle) => {
    const title = t('notifications.joinRequest.title');
    const body = t('notifications.joinRequest.body', { userName, offerTitle });

    await showNotification(title, body, 'join_request', { offerId });
  };

  // Specific function for chat notifications
  const showChatMessageNotification = async (
    title,
    body,
    chatId,
    messageId
  ) => {
    await showNotification(title, body, 'chat_message', { chatId, messageId });
  };

  onMounted(() => {
    initializeLocalNotifications();
  });

  const cleanup = () => {
    LocalNotifications.removeAllListeners();
  };

  onUnmounted(() => {
    cleanup();
  });

  return {
    notificationsReady,
    showNotification,
    showChatMessageNotification,
    showJoinRequestNotification,
  };
}
