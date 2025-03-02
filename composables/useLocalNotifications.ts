import { ref, onMounted } from 'vue';
import { LocalNotifications } from '@capacitor/local-notifications';
import { useRouter } from 'vue-router';
import { Capacitor } from '@capacitor/core';
import messageLogger from '~/utils/messageLogger';

export function useLocalNotifications() {
  const router = useRouter();
  const notificationsReady = ref(false);
  const hasPermission = ref(false);
  const isAvailable = ref(Capacitor.isNativePlatform());
  const localePath = useLocalePath();
  const listenersRegistered = ref(false);
  const { t } = useI18n();

  const setupChannels = async () => {
    if (!isAvailable.value) return;

    if (Capacitor.getPlatform() === 'android') {
      try {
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
      } catch (error) {
        messageLogger('Error setting up notification channels:', error);
      }
    }
  };

  // Initialize without requesting permissions
  const initializeLocalNotifications = async () => {
    if (!isAvailable.value || listenersRegistered.value) {
      return;
    }

    try {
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
            } else if (extraData.type === 'join_requests') {
              router.push(localePath(`/my-offers`));
            } else if (extraData.type === 'request_accepted') {
              router.push(localePath(`/my-requests`));
            }
          }
        }
      );

      listenersRegistered.value = true;

      // Set up channels (this doesn't require permissions)
      await setupChannels();

      // Check existing permission
      await checkPermissionStatus();
    } catch (error) {
      messageLogger('Error initializing local notifications:', error);
    }
  };

  // Request permissions (should be called from a user interaction)
  const requestNotificationPermission = async () => {
    if (!isAvailable.value) {
      return false;
    }

    try {
      // Request permissions
      const permissionStatus = await LocalNotifications.requestPermissions();
      hasPermission.value = permissionStatus.display === 'granted';
      notificationsReady.value = hasPermission.value;
      return hasPermission.value;
    } catch (error) {
      messageLogger('Error requesting notification permissions:', error);
      return false;
    }
  };

  // Check if we already have permission
  const checkPermissionStatus = async () => {
    if (!isAvailable.value) {
      return false;
    }

    try {
      const status = await LocalNotifications.checkPermissions();
      hasPermission.value = status.display === 'granted';
      notificationsReady.value = hasPermission.value;
      return hasPermission.value;
    } catch (error) {
      messageLogger('Error checking notification permissions:', error);
      return false;
    }
  };

  // Function to show a notification
  const showNotification = async (title, body, type, extraData = {}) => {
    if (!notificationsReady.value || !isAvailable.value) {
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
    await showNotification(title, body, 'join_requests', { offerId });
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
    if (isAvailable.value && !listenersRegistered.value) {
      initializeLocalNotifications();
    }
  });

  const cleanup = () => {
    if (isAvailable.value && listenersRegistered.value) {
      LocalNotifications.removeAllListeners();
      listenersRegistered.value = false;
    }
  };

  onUnmounted(() => {
    cleanup();
  });

  return {
    notificationsReady,
    isAvailable,
    hasPermission,
    showNotification,
    showChatMessageNotification,
    showJoinRequestNotification,
    requestNotificationPermission,
    checkPermissionStatus,
  };
}
