# Goyim-Ranked

## Android app

The Android app is a native APK shell around the existing offline web app. Its
progress and profile data are stored on the device.

To build an APK, run the **Build Android APK** workflow from the Actions tab.
The generated debug APK is available as the `goyim-ranked-android` workflow
artifact. For local builds, install Android SDK 35 and Gradle 8.10.2, then run
`gradle --no-daemon assembleDebug` from the `android` directory. The APK is
written to `android/app/build/outputs/apk/debug/app-debug.apk`.

The current installable APK is also checked in at `android/Goyim_Ranked-debug.apk`.

Install the downloaded APK on an Android device to use the app offline.

## Windows app

The Windows desktop app is built separately from the Android APK and also
works offline. Run the **Build Windows app** workflow from the Actions tab and
download the `goyim-ranked-windows` artifact. It contains a portable x64
executable. For local builds on Windows, run `npm ci` and `npm run dist:win`
from the `windows` directory; the executable is written to `windows/dist`.