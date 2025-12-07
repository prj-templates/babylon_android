import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.babylonjs.androidapp',
  appName: 'BabylonJS App',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;

