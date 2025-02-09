<template>
  <div class="chat-container">
    <div ref="messageList" class="messages">
      <div v-if="loading" class="loading">Loading...</div>
      <template v-else>
        <div v-if="!messages.length" class="no-messages">
          No messages yet. Start the conversation!
        </div>
        <div
          v-for="msg in messages"
          v-else
          :key="msg.id"
          :class="['message', msg.userId === user?.uid ? 'sent' : 'received']"
        >
          <span class="message-text">{{ msg.text }}</span>
          <span class="message-time">{{ formatTime(msg.timestamp) }}</span>
        </div>
      </template>
    </div>

    <div class="input-container">
      <form @submit.prevent="handleSendMessage">
        <input
          v-model="messageText"
          type="text"
          placeholder="Type message..."
          :disabled="!user?.uid || !receiverId"
        />
        <Transition>
          <ChatEmojiPicker
            v-if="showEmojiPicker"
            class="emoji-picker"
            @on-select-emoji="(emoji) => onSelectEmoji(emoji)"
          />
        </Transition>
        <button
          type="button"
          class="emoji-picker-button"
          @click="showEmojiPicker = true"
        >
          <span>🙂</span>
        </button>
        <button
          type="submit"
          :disabled="!messageText.trim() || !user?.uid || !receiverId"
        >
          Send
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  receiverId: {
    type: String,
    required: true,
  },
});

const { user } = useAuth();
const { messages, loading, formatTime, initializeChat, sendMessage } =
  useChats();
const messageText = ref('');
const messageList = ref(null);

const showEmojiPicker = ref(false);

function onSelectEmoji(emoji) {
  showEmojiPicker.value = false;
  messageText.value += emoji;
}

watch(
  [() => user.value?.uid, () => props.receiverId],
  async ([userId, newReceiverId]) => {
    if (userId && newReceiverId) {
      await initializeChat(newReceiverId);
    }
  },
  { immediate: true }
);

watch(messages, () => {
  if (messages.value.length) {
    scrollToBottom();
  }
});

function scrollToBottom() {
  nextTick(() => {
    if (messageList.value) {
      messageList.value.scrollTop = messageList.value.scrollHeight;
    }
  });
}

async function handleSendMessage() {
  await sendMessage(messageText.value, props.receiverId);
  messageText.value = '';
  scrollToBottom();
}
</script>

<style lang="scss" scoped>
.chat-container {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.messages {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;
}

.message {
  max-width: 70%;
  padding: 0.5rem 1rem;
  border-radius: 1rem;
  word-break: break-word;
}

.message-text {
  display: block;
}

.message-time {
  display: block;
  font-size: 0.75rem;
  opacity: 0.7;
  margin-top: 0.25rem;
}

.sent {
  align-self: flex-end;
  background-color: #007aff;
  color: white;
}

.received {
  align-self: flex-start;
  background-color: #e9ecef;
  color: black;
}

.input-container {
  padding-top: 20px;
  margin-top: auto;
}

.input-container form {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

input {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #e9ecef;
  border-radius: 0.5rem;
}

button {
  padding: 0.5rem 1rem;
  background-color: #007aff;
  color: white;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
}

button:disabled {
  background-color: #e9ecef;
  cursor: not-allowed;
}

.emoji-picker {
  position: absolute;
  bottom: 130px;
  right: 0;
  margin: 10px;
  z-index: 10;
  background-color: var(--color-white);
  border: 1px solid var(--color-gray-light);

  &-button {
    width: 40px;
    background-color: transparent;
    border: 1px solid var(--color-gray-light);
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }
}

.loading,
.no-messages {
  text-align: center;
  color: #6c757d;
  padding: 1rem;
}
</style>
