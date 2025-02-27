// In a plugin file like plugins/status-bar.client.ts
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';

export default defineNuxtPlugin(() => {
  // Only run this code on native platforms (Android/iOS)
  if (Capacitor.isNativePlatform()) {
    try {
      // Set status bar text to black (dark mode) for light backgrounds
      StatusBar.setStyle({ style: Style.Dark });

      // For Android, ensure status bar is visible and has a contrasting background
      if (Capacitor.getPlatform() === 'android') {
        // Set a background color for the status bar (slightly different from white)
        StatusBar.setBackgroundColor({ color: '#f8f8f8' });

        // Make sure it's visible (not translucent)
        StatusBar.setOverlaysWebView({ overlay: false });
      }
    } catch (error) {
      messageLogger('Error configuring status bar:', error);
    }
  }
});
