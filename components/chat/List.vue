<template>
  <div class="chats-container">
    <div v-if="loading" class="loading">Loading chats...</div>
    <div v-else-if="!Object.keys(chats).length" class="no-chats">
      No chats yet
    </div>
    <div v-else class="chat-list">
      <div
        v-for="(chat, uid) in chats"
        :key="uid"
        :class="['chat-item', { unread: chat.isUnread }]"
        @click="handleChatSelect(uid)"
      >
        <div class="chat-info">
          <div class="chat-name">
            {{
              chat.lastMessage?.userId === user?.uid
                ? 'You'
                : chat.lastMessage?.userName || 'Anonymous'
            }}
          </div>
          <div class="last-message">
            {{ chat.lastMessage?.text || 'No messages' }}
          </div>
        </div>
        <div v-if="chat.lastMessage?.timestamp" class="chat-time">
          {{ formatTime(chat.lastMessage.timestamp) }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { user } = useAuth();
const { chats, loading, formatTime, markAsRead } = useChats();
const emit = defineEmits(['select-chat']);

async function handleChatSelect(uid) {
  await markAsRead(uid);
  emit('select-chat', uid);
}
</script>

<style scoped>
.chat-item.unread {
  background-color: #e3f2fd;
  font-weight: bold;
}

.chat-item.unread .last-message {
  color: #1976d2;
}
.chats-container {
  height: 100%;
  border-right: 1px solid #e9ecef;
}

.chat-list {
  display: flex;
  flex-direction: column;
}

.chat-item {
  padding: 1rem;
  border-bottom: 1px solid #e9ecef;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
}

.chat-item:hover {
  background-color: #f8f9fa;
}

.chat-info {
  flex: 1;
  min-width: 0;
}

.chat-name {
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.last-message {
  color: #6c757d;
  font-size: 0.875rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chat-time {
  font-size: 0.75rem;
  color: #6c757d;
  white-space: nowrap;
  margin-left: 1rem;
}

.loading,
.no-chats {
  padding: 1rem;
  text-align: center;
  color: #6c757d;
}
</style>
