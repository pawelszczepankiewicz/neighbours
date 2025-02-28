import {
  ref as dbRef,
  onValue,
  get,
  update,
  child,
  push,
} from 'firebase/database';
import { useLocalNotifications } from './useLocalNotifications';

export const useChats = () => {
  const { $realtimedb } = useNuxtApp();
  const { user } = useAuth();
  const selectedChatId = useState('selectedChatId', () => null);
  const { showChatMessageNotification } = useLocalNotifications();

  const chats = ref({});
  const messages = ref({});
  const loading = ref(true);

  // Initialize a Set to track recently notified messages to prevent duplicates
  const recentlyNotifiedMessages = new Set();

  let unsubscribe = null;
  let chatUnsubscribe = null;

  const messagesList = computed(() =>
    messages.value
      ? Object.entries(messages.value).map(([id, msg]) => ({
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

  function initializeChats(userId) {
    const chatsRef = dbRef($realtimedb, `messages/${userId}`);

    unsubscribe = onValue(chatsRef, (snapshot) => {
      const chatsData = snapshot.val() || {};
      const updatedChats = {};

      Object.entries(chatsData).forEach(([chatId, messages]) => {
        const messagesArray = Object.values(messages);
        const lastMessage = messagesArray.sort(
          (a, b) => (b.timestamp || 0) - (a.timestamp || 0)
        )[0];

        const otherUserMessages = messagesArray.filter(
          (msg) => msg.userId === chatId
        );
        const recipientName = otherUserMessages[0]?.userName;

        const isUnread =
          lastMessage?.userId !== user.value?.uid &&
          lastMessage?.timestamp > (lastMessage?.readAt || 0) &&
          chatId !== selectedChatId.value;

        if (isUnread && lastMessage) {
          // Check if this is a new message (within the last 5 seconds)
          const isNewMessage = Date.now() - lastMessage.timestamp < 5000;

          // Add a deduplication check using a Set or ref to track recently notified messages
          if (
            isNewMessage &&
            document.visibilityState !== 'visible' &&
            !recentlyNotifiedMessages.has(lastMessage.id)
          ) {
            recentlyNotifiedMessages.add(lastMessage.id);
            showChatMessageNotification(
              recipientName || 'New message',
              lastMessage.text,
              chatId,
              Object.keys(messages).find(
                (key) => messages[key] === lastMessage
              ) || ''
            );

            // Remove from set after a while to avoid memory leaks
            setTimeout(() => {
              recentlyNotifiedMessages.delete(lastMessage.id);
            }, 10000);
          }
        }

        updatedChats[chatId] = {
          lastMessage,
          isUnread,
          recipientName,
        };
      });

      chats.value = updatedChats;
      loading.value = false;
    });
  }

  async function initializeChat(receiverId) {
    if (!user.value?.uid || !receiverId) return;

    if (chatUnsubscribe) {
      chatUnsubscribe();
      messages.value = {};
    }

    const chatPath = `messages/${user.value.uid}/${receiverId}`;
    const messagesRef = dbRef($realtimedb, chatPath);

    try {
      const snapshot = await get(messagesRef);
      messages.value = snapshot.val() || {};
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Error initializing chat:', error);
    }

    chatUnsubscribe = onValue(messagesRef, (snapshot) => {
      messages.value = snapshot.val() || {};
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
      // eslint-disable-next-line no-console
      console.error('Error sending message:', error);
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
    if (user.value?.uid && !unsubscribe) {
      initializeChats(user.value.uid);
    }
  });

  onUnmounted(() => {
    if (unsubscribe) unsubscribe();
    if (chatUnsubscribe) chatUnsubscribe();
  });

  return {
    chats,
    messages: sortedMessages,
    loading,
    formatTime,
    markAsRead,
    initializeChat,
    sendMessage,
  };
};
