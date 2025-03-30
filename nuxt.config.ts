// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxtjs/i18n', '@pinia/nuxt'],
  ssr: false,
  app: {
    head: {
      script: [
        {
          src: 'https://kit.fontawesome.com/263cb76fd7.js',
          crossorigin: 'anonymous',
        },
      ],
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com',
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: 'anonymous',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Rajdhani:wght@300;400;500;600;700&family=Space+Grotesk:wght@300..700&display=swap',
        },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
  css: ['~/assets/css/main.scss'],
  // devServer: {
  //   host: '0.0.0.0',
  //   port: 3000,
  // },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "~/assets/css/_mixins.scss" as *;',
        },
      },
    },
    // server: {
    //   hmr: {
    //     protocol: 'ws',
    //     host: '0.0.0.0',
    //     port: 24678,
    //     clientPort: 24678,
    //   },
    //   watch: {
    //     usePolling: true,
    //   },
    // },
  },
  nitro: {
    firebase: {
      gen: 2,
    },
  },
  runtimeConfig: {
    public: {
      apiKey: 'AIzaSyDdjXMcLLRnbfrCFopc39OBhqZvYOZ_iMs',
      authDomain: 'neightboursfind.firebaseapp.com',
      projectId: 'neightboursfind',
      storageBucket: 'neightboursfind.firebasestorage.app',
      messagingSenderId: '36304331851',
      appId: '1:36304331851:web:99867b07a92c4fd34019ce',
      measurementId: 'G-1K53TWLX39',
      databaseURL:
        'https://neightboursfind-default-rtdb.europe-west1.firebasedatabase.app',
      locationIqToken: 'pk.4e9688547ebabb7adfa5d71d088e4c7f',
    },
  },
  i18n: {
    locales: ['en', 'pl'],
    defaultLocale: 'en',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
    },
    vueI18n: './i18n.config.ts',
  },
});
