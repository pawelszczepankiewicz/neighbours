const isAppLoaderVisible = ref(false);
const isChatModalVisible = ref(false);
let loaderTimeout = null;

export const useUi = () => {
  const showChatModal = () => {
    isChatModalVisible.value = true;
  };

  const hideChatModal = () => {
    isChatModalVisible.value = false;
  };

  const showAppLoader = () => {
    loaderTimeout = setTimeout(() => {
      isAppLoaderVisible.value = true;
    }, 1000);
  };

  const hideAppLoader = () => {
    if (loaderTimeout) {
      clearTimeout(loaderTimeout);
    }
    isAppLoaderVisible.value = false;
  };

  return {
    isAppLoaderVisible,
    showAppLoader,
    hideAppLoader,
    isChatModalVisible,
    showChatModal,
    hideChatModal,
  };
};
