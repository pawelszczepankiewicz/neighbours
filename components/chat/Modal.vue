<template>
  <BaseModal
    v-model="isChatModalVisible"
    title="Chat"
    @closed="handleModalClose"
  >
    <ChatWindow :receiver-id="receiverId" />
  </BaseModal>
</template>

<script lang="ts" setup>
const receiverId = useState('receiverId');
const { isChatModalVisible } = useUi();

const handleModalClose = () => {
  receiverId.value = null;
};
</script>
