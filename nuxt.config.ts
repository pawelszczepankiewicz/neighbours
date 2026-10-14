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
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "~/assets/css/_mixins.scss" as *;',
        },
      },
    },
  },
  nitro: {
    firebase: {
      gen: 2,
    },
  },
  runtimeConfig: {
    public: {
      // Values come from .env (see .env.example)
      apiKey: process.env.NUXT_PUBLIC_API_KEY || '',
      authDomain: process.env.NUXT_PUBLIC_AUTH_DOMAIN || '',
      projectId: process.env.NUXT_PUBLIC_PROJECT_ID || '',
      storageBucket: process.env.NUXT_PUBLIC_STORAGE_BUCKET || '',
      messagingSenderId: process.env.NUXT_PUBLIC_MESSAGING_SENDER_ID || '',
      appId: process.env.NUXT_PUBLIC_APP_ID || '',
      measurementId: process.env.NUXT_PUBLIC_MEASUREMENT_ID || '',
      databaseURL: process.env.NUXT_PUBLIC_DATABASE_URL || '',
      locationIqToken: process.env.NUXT_PUBLIC_LOCATION_IQ_TOKEN || '',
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
    vueI18n: '../i18n.config.ts',
    bundle: {
      optimizeTranslationDirective: false,
    },
  },
});
