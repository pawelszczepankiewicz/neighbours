import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { getFirestore } from 'firebase/firestore';
import { getAuth, type Auth } from 'firebase/auth';
import type { Database } from 'firebase/database';
import { getDatabase } from 'firebase/database';
import type { FirebaseOptions } from 'firebase/app';
import type { Firestore } from 'firebase/firestore';

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();

  const firebaseConfig: FirebaseOptions = {
    apiKey: config.public.apiKey,
    authDomain: config.public.authDomain,
    projectId: config.public.projectId,
    storageBucket: config.public.storageBucket,
    messagingSenderId: config.public.messagingSenderId,
    appId: config.public.appId,
    databaseURL: config.public.databaseURL as string,
    measurementId: config.public.measurementId,
  };

  const app = initializeApp(firebaseConfig);
  const auth: Auth = getAuth(app);

  const firestore: Firestore = getFirestore(app);
  const realtimedb: Database = getDatabase(app);

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const analytics = getAnalytics(app);

  nuxtApp.provide('auth', auth as Auth);
  nuxtApp.provide('firestore', firestore as Firestore);
  nuxtApp.provide('realtimedb', realtimedb);
});
