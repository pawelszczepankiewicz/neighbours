export const useUi = () => {
  const isAppLoaderVisible = ref(false);

  const showAppLoader = () => {
    isAppLoaderVisible.value = true;
  };

  const hideAppLoader = () => {
    isAppLoaderVisible.value = false;
  };

  return {
    isAppLoaderVisible,
    showAppLoader,
    hideAppLoader,
  };
};
