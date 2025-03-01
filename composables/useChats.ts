import {
  ref as dbRef,
  onValue,
  get,
  update,
  child,
  push,
} from 'firebase/database';
import { useLocalNotifications } from './useLocalNotifications';

// Create a singleton instance to prevent multiple instantiations
let initialized = false;
const globalRecentlyNotifiedMessages = new Set();

// Shared state across all composable instances
const sharedState = {
  chats: ref({}),
  messages: ref({}),
  loading: ref(true),
  unsubscribe: null,
  chatUnsubscribe: null,
};

export const useChats = () => {
  const { $realtimedb } = useNuxtApp();
  const { user } = useAuth();
  const selectedChatId = useState('selectedChatId', () => null);
  const { showChatMessageNotification } = useLocalNotifications();

  const messagesList = computed(() =>
    sharedState.messages.value
      ? Object.entries(sharedState.messages.value).map(([id, msg]) => ({
          ...msg,
          id,
        }))
      : []
  );

  const sortedMessages = computed(() =>
    [...messagesList.value].sort(
      (a, b) => (a.timestamp || 0) - (b.timestamp || 0)
    )
  );

  // Use a message ID generator to create consistent IDs for deduplication
  const generateMessageId = (chatId, message) => {
    return `${chatId}-${message.userId}-${message.timestamp}`;
  };

  function initializeChats(userId) {
    // If already initialized with the same user, don't initialize again
    if (initialized && sharedState.unsubscribe) {
      return;
    }

    initialized = true;
    const chatsRef = dbRef($realtimedb, `messages/${userId}`);

    // Clean up any existing subscription first
    if (sharedState.unsubscribe) {
      sharedState.unsubscribe();
      sharedState.unsubscribe = null;
    }

    sharedState.unsubscribe = onValue(chatsRef, (snapshot) => {
      const chatsData = snapshot.val() || {};
      const updatedChats = {};

      Object.entries(chatsData).forEach(([chatId, messages]) => {
        const messagesArray = Object.values(messages);

        // Sort to find the last message
        const lastMessage = messagesArray.sort(
          (a, b) => (b.timestamp || 0) - (a.timestamp || 0)
        )[0];

        if (!lastMessage) return;

        const otherUserMessages = messagesArray.filter(
          (msg) => msg.userId === chatId
        );
        const recipientName = otherUserMessages[0]?.userName;

        const isUnread =
          lastMessage?.userId !== user.value?.uid &&
          lastMessage?.timestamp > (lastMessage?.readAt || 0) &&
          chatId !== selectedChatId.value;

        // Store in updatedChats
        updatedChats[chatId] = {
          lastMessage,
          isUnread,
          recipientName,
        };

        // Handle notification logic only for unread messages from the other user
        if (isUnread && lastMessage?.userId !== user.value?.uid) {
          // Create a unique ID for this message
          const messageKey =
            Object.keys(messages).find(
              (key) => messages[key] === lastMessage
            ) || '';
          const messageId = generateMessageId(chatId, lastMessage);

          // Check if this is a recent message (within the last 10 seconds)
          const isRecentMessage = Date.now() - lastMessage.timestamp < 10000;

          // Only show notification if:
          // 1. It's a recent message
          // 2. App is not in foreground (document is not visible)
          // 3. We haven't already notified about this message
          if (
            isRecentMessage &&
            document.visibilityState !== 'visible' &&
            !globalRecentlyNotifiedMessages.has(messageId)
          ) {
            // Add to our deduplication set
            globalRecentlyNotifiedMessages.add(messageId);

            // Show the notification
            showChatMessageNotification(
              recipientName || 'New message',
              lastMessage.text,
              chatId,
              messageKey
            );

            // Clean up the set after a while to prevent memory leaks
            setTimeout(() => {
              globalRecentlyNotifiedMessages.delete(messageId);
            }, 30000); // Longer timeout to ensure we catch all instances
          }
        }
      });

      // Update shared state
      sharedState.chats.value = updatedChats;
      sharedState.loading.value = false;
    });
  }

  async function initializeChat(receiverId) {
    if (!user.value?.uid || !receiverId) return;

    if (sharedState.chatUnsubscribe) {
      sharedState.chatUnsubscribe();
      sharedState.messages.value = {};
    }

    const chatPath = `messages/${user.value.uid}/${receiverId}`;
    const messagesRef = dbRef($realtimedb, chatPath);

    try {
      const snapshot = await get(messagesRef);
      sharedState.messages.value = snapshot.val() || {};
    } catch (error) {
      messageLogger('Error initializing chat:', error);
    }

    sharedState.chatUnsubscribe = onValue(messagesRef, (snapshot) => {
      sharedState.messages.value = snapshot.val() || {};
    });
  }

  async function sendMessage(text, receiverId) {
    if (!text.trim() || !user.value?.uid || !receiverId) return;

    const messageData = {
      text,
      userId: user.value.uid,
      timestamp: Date.now(),
      userName: user.value.displayName,
    };

    try {
      const senderRef = dbRef(
        $realtimedb,
        `messages/${user.value.uid}/${receiverId}`
      );
      const receiverRef = dbRef(
        $realtimedb,
        `messages/${receiverId}/${user.value.uid}`
      );

      await Promise.all([
        push(senderRef, messageData),
        push(receiverRef, messageData),
      ]);
    } catch (error) {
      messageLogger('Error sending message:', error);
    }
  }

  async function markAsRead(chatId) {
    if (!user.value?.uid || !chatId) return;

    const chatRef = dbRef($realtimedb, `messages/${user.value.uid}/${chatId}`);
    const snapshot = await get(chatRef);
    const messages = snapshot.val() || {};

    Object.entries(messages).forEach(([messageId, message]) => {
      if (message.userId !== user.value.uid && !message.readAt) {
        update(child(chatRef, messageId), {
          readAt: Date.now(),
        });
      }
    });
  }

  function formatTime(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();

    if (date.toDateString() === now.toDateString()) {
      return date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
    }
    return date.toLocaleDateString();
  }

  onMounted(() => {
    if (user.value?.uid) {
      initializeChats(user.value.uid);
    }
  });

  onUnmounted(() => {
    // We don't unsubscribe on unmount to maintain the chat state
    // Only unsubscribe when the app is closing or changing users
  });

  // Clean up function to be called when app unmounts or user changes
  const cleanup = () => {
    if (sharedState.unsubscribe) {
      sharedState.unsubscribe();
      sharedState.unsubscribe = null;
    }
    if (sharedState.chatUnsubscribe) {
      sharedState.chatUnsubscribe();
      sharedState.chatUnsubscribe = null;
    }
    initialized = false;
    globalRecentlyNotifiedMessages.clear();
  };

  return {
    chats: sharedState.chats,
    messages: sortedMessages,
    loading: sharedState.loading,
    formatTime,
    markAsRead,
    initializeChat,
    sendMessage,
    cleanup,
  };
};
