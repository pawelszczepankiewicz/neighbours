<template>
  <div class="chats-container">
    <div v-if="loading" class="loading">{{ $t('chat.loading.chats') }}</div>
    <div v-else-if="!Object.keys(chats).length" class="no-chats">
      {{ $t('chat.empty.chats') }}
    </div>
    <div v-else class="chat-list">
      <div
        v-for="(chat, uid) in chats"
        :key="uid"
        :class="[
          'chat-item',
          {
            unread: chat.isUnread,
            'is-friend': friendsList.includes(uid),
          },
        ]"
        @click="handleChatSelect(uid)"
      >
        <div class="chat-info">
          <div class="chat-name">
            {{ chat.recipientName || $t('chat.waitingForResponse') }}
            <span v-if="friendsList.includes(uid)" class="friend-badge">
              <span class="fa-solid fa-user-check"></span>
              Friend
            </span>
          </div>
          <div class="last-message">
            {{ chat.lastMessage?.text || $t('chat.noMessages') }}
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
import { ref, onMounted } from 'vue';
import { doc, getDoc } from 'firebase/firestore';

const { user } = useAuth();
const { chats, loading, formatTime, markAsRead } = useChats();
const { $firestore } = useNuxtApp();
const emit = defineEmits(['select-chat']);

const friendsList = ref([]);

async function fetchFriendsList() {
  if (!user.value?.uid) return;

  try {
    const userRef = doc($firestore, 'users', user.value.uid);
    const userDoc = await getDoc(userRef);

    if (userDoc.exists()) {
      friendsList.value = userDoc.data().friends || [];
    }
  } catch (error) {
    console.error('Error fetching friends list:', error);
  }
}

async function handleChatSelect(uid) {
  await markAsRead(uid);
  emit('select-chat', uid);
}

onMounted(fetchFriendsList);
</script>

<style scoped>
.chat-item.unread {
  background-color: #e3f2fd;
  font-weight: bold;
}

.chat-item.unread .last-message {
  color: var(--color-green);

  border-color: var(--color-green);
}

.chat-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.chat-item {
  position: relative;
  padding: 1rem;
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease;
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
  display: flex;
  align-items: center;
  gap: 8px;
}

.friend-badge {
  position: absolute;
  right: 11px;
  bottom: 10px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.75rem;
  color: var(--color-blue);
  background-color: var(--color-blue-light);
  padding: 2px 8px;
  border-radius: 10px;
  font-weight: normal;
}

.last-message {
  color: var(--color-gray);
  font-size: 0.875rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-right: 20px;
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
  color: var(--color-gray);
}
</style>
