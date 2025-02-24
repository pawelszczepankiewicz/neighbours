import { ref, onMounted } from 'vue';
import { LocalNotifications } from '@capacitor/local-notifications';
import { useRouter } from 'vue-router';

export function useLocalNotifications() {
  const router = useRouter();
  const notificationsReady = ref(false);

  const initializeLocalNotifications = async () => {
    try {
      // Request permissions
      const permissionStatus = await LocalNotifications.requestPermissions();

      if (permissionStatus.display === 'granted') {
        notificationsReady.value = true;
      }

      // Set up listener for notification clicks
      LocalNotifications.addListener(
        'localNotificationActionPerformed',
        (notification) => {
          console.log('Notification action performed:', notification);

          // Extract data from the notification
          const extraData = notification.notification.extra;

          // Navigate based on notification type
          if (extraData) {
            if (extraData.type === 'chat_message' && extraData.chatId) {
              router.push(`/chat/${extraData.chatId}`);
            } else if (extraData.type === 'join_request' && extraData.offerId) {
              router.push(`/offers/${extraData.offerId}`);
            }
          }
        }
      );
    } catch (error) {
      console.error('Error initializing local notifications:', error);
    }
  };

  // Function to show a notification
  const showNotification = async (title, body, type, extraData = {}) => {
    if (!notificationsReady.value) {
      console.warn('Local notifications not ready');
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
      console.error('Error scheduling notification:', error);
    }
  };

  // Specific function for join request notifications
  const showJoinRequestNotification = async (userName, offerId, offerTitle) => {
    const title = 'New Join Request';
    const body = `${userName} wants to join your offer: ${offerTitle}`;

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

  return {
    notificationsReady,
    showNotification,
    showChatMessageNotification,
    showJoinRequestNotification,
  };
}
