import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.neighborsfind.app',
  appName: 'Neighbors Find',
  webDir: 'dist',
  plugins: {
    Keyboard: {
      resizeOnFullScreen: true,
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_chat',
      iconColor: '#2563eb',
    },
  },
};

export default config;
