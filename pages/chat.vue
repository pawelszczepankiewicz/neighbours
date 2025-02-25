<template>
  <section>
    <h2>{{ $t('chat.title') }}</h2>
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

<style lang="scss" scoped>
section {
  margin: calc(70px + env(safe-area-inset-top)) 10px 10px 10px;
}

h2 {
  margin: 0 0 10px 0;
}
</style>
