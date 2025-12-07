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

### Method 0: Quick Build Script (最简单)

使用提供的一键构建脚本：

**Windows:**
```bash
build-apk.bat
```

**Linux/Mac:**
```bash
chmod +x build-apk.sh
./build-apk.sh
```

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

**重要：国内用户必须使用 --init-script 参数来使用阿里云镜像**

For Linux/Mac:
```bash
cd android
./gradlew assembleDebug --init-script init.gradle
```

For Windows:
```bash
cd android
gradlew.bat assembleDebug --init-script init.gradle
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

## 国内网络配置说明

本项目已针对国内网络环境进行了优化配置：

### 已配置的镜像源

- 阿里云 Maven 镜像（Google、Public、Central）
- 自动优先使用国内镜像，失败后回退到官方源

### 配置文件说明

1. **`android/build.gradle`** - 主构建配置，包含阿里云镜像
2. **`android/init.gradle`** - Gradle 初始化脚本，全局镜像配置
3. **`android/gradle.properties`** - Gradle 性能优化配置

### 构建注意事项

**重要：** 在国内网络环境下，所有 Gradle 命令都必须添加 `--init-script init.gradle` 参数：

```bash
# 正确
gradlew.bat assembleDebug --init-script init.gradle

# 错误（可能失败）
gradlew.bat assembleDebug
```

或者使用提供的 `build-apk.bat` 脚本，已自动包含此参数。

### 如果仍然遇到网络问题

1. 检查网络连接
2. 尝试使用 VPN
3. 清除 Gradle 缓存：
```bash
cd android
gradlew.bat clean --init-script init.gradle
```

## Troubleshooting

### Build Fails

- Ensure Java 17 or higher is installed (推荐 Java 21)
- Verify Android SDK is properly configured in Android Studio
- Try cleaning the build: `cd android && gradlew.bat clean --init-script init.gradle`
- 国内用户：确保使用 `--init-script init.gradle` 参数

### App Crashes on Android

- Check Android Logcat in Android Studio for error messages
- Ensure all BabylonJS features used are mobile-compatible
- Verify WebGL support on the device

### Assets Not Updating

- Run `npm run build` to rebuild web assets
- Run `npx cap sync android` to copy to Android
- Clean and rebuild: `cd android && gradlew.bat clean --init-script init.gradle`
- Rebuild APK using the build script

### SSL 或网络错误

如果遇到类似以下错误：
- `PKIX path building failed`
- `Could not HEAD 'https://dl.google.com/...'`
- `SSL handshake exception`

**解决方案：**
1. 确保所有 Gradle 命令都使用 `--init-script init.gradle`
2. 检查 `android/build.gradle` 中镜像配置是否正确
3. 使用提供的 `build-apk.bat` 脚本自动处理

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

