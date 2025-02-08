<template>
  <section>
    <h1>Chats</h1>
    <ChatList @select-chat="handleChatSelect" />
  </section>
</template>

<script lang="ts" setup>
definePageMeta({
  middleware: 'auth',
});

const receiverId = useState('receiverId');
const { showChatModal } = useUi();

const handleChatSelect = (uid) => {
  receiverId.value = uid;
  showChatModal();
};
</script>
