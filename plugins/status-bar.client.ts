// In a plugin file like plugins/status-bar.client.ts
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';

export default defineNuxtPlugin(() => {
  // Only run this code on native platforms (Android/iOS)
  if (Capacitor.isNativePlatform()) {
    // Set status bar to dark (black text) for light backgrounds
    StatusBar.setStyle({ style: Style.Dark });

    // For Android, you can also set the background color
    if (Capacitor.getPlatform() === 'android') {
      StatusBar.setBackgroundColor({ color: '#ffffff' });
    }
  }
});
