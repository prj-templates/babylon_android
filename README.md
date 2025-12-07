# BabylonJS Android App

A 3D BabylonJS application built with Vite and packaged as an Android app using Capacitor.

## Project Structure

```
babylon_android/
├── android/              # Native Android project (auto-generated)
├── dist/                 # Built web assets
├── src/
│   ├── main.ts          # BabylonJS scene and app logic
│   └── style.css        # Global styles
├── index.html           # Entry HTML file
├── capacitor.config.ts  # Capacitor configuration
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies and scripts
```

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Android Studio (for building APK)
- Java Development Kit (JDK 17 or higher)

## Installation

Install all dependencies:

```bash
npm install
```

## Development

### Run Development Server

Start the Vite development server to test the app in browser:

```bash
npm run dev
```

The app will open at `http://localhost:3000` with hot module reloading enabled.

### Run on Android Device/Emulator

1. Build the web assets:
```bash
npm run build
```

2. Sync to Android platform:
```bash
npx cap sync android
```

3. Open in Android Studio:
```bash
npx cap open android
```

4. In Android Studio, click the "Run" button to deploy to a connected device or emulator.

## Building APK

### Method 1: Using Android Studio (Recommended)

1. Build the web assets:
```bash
npm run build
npx cap sync android
```

2. Open the Android project in Android Studio:
```bash
npx cap open android
```

3. In Android Studio:
   - Go to **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
   - Wait for the build to complete
   - Click "locate" in the notification to find your APK

The APK will be located at:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

### Method 2: Using Command Line

1. Build the web assets:
```bash
npm run build
npx cap sync android
```

2. Navigate to the Android directory and build:
```bash
cd android
./gradlew assembleDebug
```

For Windows:
```bash
cd android
gradlew.bat assembleDebug
```

The APK will be generated at:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

### Building Release APK

For a production-ready signed APK:

1. Create a keystore (one-time setup):
```bash
keytool -genkey -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

2. Configure signing in `android/app/build.gradle`:
```gradle
android {
    ...
    signingConfigs {
        release {
            storeFile file("path/to/my-release-key.keystore")
            storePassword "your-keystore-password"
            keyAlias "my-key-alias"
            keyPassword "your-key-password"
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            ...
        }
    }
}
```

3. Build the release APK:
```bash
cd android
./gradlew assembleRelease
```

The signed APK will be at:
```
android/app/build/outputs/apk/release/app-release.apk
```

## Development Workflow

When you make changes to the web app:

1. Make your changes in `src/`
2. Build the web assets: `npm run build`
3. Sync to Android: `npx cap sync android`
4. Rebuild in Android Studio or rebuild APK

## Project Configuration

### App Information

To customize the app name, ID, or icon:

1. Edit `capacitor.config.ts`:
```typescript
const config: CapacitorConfig = {
  appId: 'com.yourcompany.yourapp',  // Change this
  appName: 'Your App Name',          // Change this
  webDir: 'dist',
  // ...
};
```

2. Update app icon and splash screen:
   - Replace icons in `android/app/src/main/res/` directories
   - Or use Capacitor's asset generation tools

3. Sync the changes:
```bash
npx cap sync android
```

### BabylonJS Scene

The 3D scene is configured in `src/main.ts`. The default scene includes:
- An arc rotate camera (touch-enabled for mobile)
- A hemispheric light
- A sphere mesh
- A ground plane

Modify this file to customize your 3D scene.

### Network Security Configuration

The project includes a network security configuration that allows:
- Cleartext (HTTP) traffic for development
- User-installed certificates (useful for debugging with proxies)
- System-trusted certificates

**Configuration files:**
- `android/app/src/main/res/xml/network_security_config.xml` - Network security rules
- `android/app/src/main/AndroidManifest.xml` - References the security config

**For production builds**, you should:
1. Edit `network_security_config.xml`
2. Set `cleartextTrafficPermitted="false"`
3. Remove `<certificates src="user" />` for better security
4. Only allow specific domains if needed

Example production config:
```xml
<base-config cleartextTrafficPermitted="false">
    <trust-anchors>
        <certificates src="system" />
    </trust-anchors>
</base-config>
```

## Troubleshooting

### Build Fails

- Ensure Java 17 or higher is installed
- Verify Android SDK is properly configured in Android Studio
- Try cleaning the build: `cd android && ./gradlew clean`

### App Crashes on Android

- Check Android Logcat in Android Studio for error messages
- Ensure all BabylonJS features used are mobile-compatible
- Verify WebGL support on the device

### Assets Not Updating

- Run `npm run build` to rebuild web assets
- Run `npx cap sync android` to copy to Android
- Clean and rebuild in Android Studio

## Performance Tips for Mobile

- Use lower polygon counts for 3D models
- Optimize textures (compress, resize)
- Implement LOD (Level of Detail)
- Use BabylonJS optimization tools
- Test on actual devices, not just emulators

## Learn More

- [BabylonJS Documentation](https://doc.babylonjs.com/)
- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Vite Documentation](https://vitejs.dev/)

## License

MIT

