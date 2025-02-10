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
        <textarea
          ref="textareaRef"
          v-model="messageText"
          placeholder="Type message..."
          :disabled="isInputDisabled"
          @keydown.enter.exact.prevent="handleSendMessage"
          @keydown.enter.shift.exact="handleNewLine"
        />
        <Transition>
          <ChatEmojiPicker
            v-if="showEmojiPicker"
            class="emoji-picker"
            @on-select-emoji="onSelectEmoji"
          />
        </Transition>
        <div class="button-container">
          <button
            type="button"
            class="emoji-picker-button"
            @click="toggleEmojiPicker"
          >
            <span>🙂</span>
          </button>
          <button type="submit" :disabled="isSendDisabled">Send</button>
        </div>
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
const textareaRef = ref(null);
const showEmojiPicker = ref(false);

const isInputDisabled = computed(() => !user.value?.uid || !props.receiverId);
const isSendDisabled = computed(
  () => !messageText.value.trim() || isInputDisabled.value
);

const toggleEmojiPicker = () => {
  showEmojiPicker.value = true;
};

const onSelectEmoji = (emoji) => {
  showEmojiPicker.value = false;
  messageText.value += emoji;
};

const scrollToBottom = () => {
  nextTick(() => {
    if (messageList.value) {
      messageList.value.scrollTop = messageList.value.scrollHeight;
    }
  });
};

const handleNewLine = () => {
  const textarea = textareaRef.value;
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  messageText.value =
    messageText.value.substring(0, start) +
    '\n' +
    messageText.value.substring(end);

  nextTick(() => {
    textarea.selectionStart = textarea.selectionEnd = start + 1;
  });
};

const handleSendMessage = async () => {
  if (isSendDisabled.value) return;

  await sendMessage(messageText.value, props.receiverId);
  messageText.value = '';
  scrollToBottom();
};

// Watchers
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

watch(messageText, () => {
  nextTick(() => {
    if (textareaRef.value) {
      textareaRef.value.style.height = 'auto';
      textareaRef.value.style.height = `${textareaRef.value.scrollHeight}px`;
    }
  });
});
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

  &-text {
    display: block;
  }

  &-time {
    display: block;
    font-size: 0.75rem;
    opacity: 0.7;
    margin-top: 0.25rem;
  }
}

.sent {
  align-self: flex-end;
  background-color: var(--color-blue);
  color: var(--color-white);
}

.received {
  align-self: flex-start;
  background-color: var(--color-gray-light);
  color: var(--color-black);
}

.input-container {
  padding-top: 20px;
  margin-top: auto;

  form {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  textarea {
    width: 100%;
    min-height: 44px;
    max-height: 150px;
    padding: 12px;
    border: 1px solid var(--color-gray-light);
    border-radius: 10px;
    resize: none;
    font-family: inherit;
    font-size: 1rem;
    line-height: 1.5;
    overflow-y: auto;

    &:focus {
      outline: none;
      border-color: var(--color-blue);
    }

    &:disabled {
      background-color: var(--color-gray-light);
      cursor: not-allowed;
    }
  }
}

.button-container {
  display: flex;
  gap: 8px;
  align-self: flex-end;
}

.emoji-picker {
  position: absolute;
  bottom: 130px;
  right: 0;
  margin: 10px;
  z-index: 10;
  background-color: var(--color-white);
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  &-button {
    width: 40px;
    height: 40px;
    background-color: transparent;
    border: 1px solid var(--color-gray-light);
    border-radius: 10px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    padding: 0;

    &:hover {
      background-color: var(--color-gray-light);
    }
  }
}

button {
  height: 40px;
  padding: 0 16px;
  background-color: var(--color-green);
  color: var(--color-white);
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s ease;

  &:hover:not(:disabled) {
    background-color: var(--color-green-light);
  }

  &:disabled {
    background-color: var(--color-gray-light);
    cursor: not-allowed;
  }
}

.loading,
.no-messages {
  text-align: center;
  color: var(--color-gray);
  padding: 1rem;
}
</style>
