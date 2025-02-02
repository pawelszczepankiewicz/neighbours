export const useAuth = () => {
  const { $auth } = useNuxtApp();
  const user = useState('user', () => null);

  $auth.onAuthStateChanged((authUser) => {
    user.value = authUser;
  });

  return { user };
};
