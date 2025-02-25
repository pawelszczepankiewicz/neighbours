# ChatComponent.vue
<template>
  <div class="chat-container">
    <div ref="messageList" class="messages">
      <div v-if="loading" class="loading">
        {{ $t('chat.loading.messages') }}
      </div>
      <template v-else>
        <div v-if="!messages.length" class="no-messages">
          {{ $t('chat.empty.messages') }}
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

    <InputForm
      :disabled="isInputDisabled"
      :placeholder="$t('chat.input.placeholder')"
      @submit="handleSendMessage"
      @input-focus="handleInputFocus"
    />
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

const messageList = ref(null);
const isInputDisabled = computed(() => !user.value?.uid || !props.receiverId);

const scrollToBottom = () => {
  nextTick(() => {
    if (messageList.value) {
      messageList.value.scrollTop = messageList.value.scrollHeight;
    }
  });
};

const handleInputFocus = () => {
  // Set a timeout to scroll down after 300ms
  setTimeout(() => {
    scrollToBottom();
  }, 300);
};

const handleSendMessage = async (text) => {
  await sendMessage(text, props.receiverId);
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
</script>

<style lang="scss" scoped>
.chat-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  gap: 20px;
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
  border-radius: 10px;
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

.loading,
.no-messages {
  text-align: center;
  color: var(--color-gray);
  padding: 1rem;
}
</style>
