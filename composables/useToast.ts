export const useToast = () => {
  const toast = useState('toast', () => ({
    show: false,
    message: '',
    type: 'success' as 'success' | 'info' | 'error',
  }));

  const showToast = (
    message: string,
    type: 'success' | 'info' | 'error' = 'success'
  ) => {
    // Hide any existing toast first
    toast.value.show = false;

    // Show new toast in next tick to ensure animation works
    nextTick(() => {
      toast.value = {
        show: true,
        message,
        type,
      };

      // Auto hide after 3 seconds
      setTimeout(() => {
        toast.value.show = false;
      }, 3000);
    });
  };

  return {
    toast,
    showToast,
  };
};
