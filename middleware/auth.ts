import type { Auth } from 'firebase/auth';

export default defineNuxtRouteMiddleware(async (_to, _from) => {
  const auth: Auth = useNuxtApp().$auth as Auth;

  // Wait for the authentication state to resolve
  await new Promise((resolve) => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      resolve(user);
      unsubscribe();
    });
  });

  const user = auth.currentUser;

  // If no user, redirect to login
  if (!user) {
    return navigateTo('/login');
  }
});
