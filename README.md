# Goyim-Ranked

## Android app

The Android app is a native APK shell around the existing offline web app. Its
progress, profile data, RPG opponents, and battles are stored on the device.
Goyim+ fights bots, offline player stand-ins, and third-party NPCs bundled with
the app; it does not connect to live players or servers. RPG EXP is separate
from ranking EXP. Battles can drop gear into a 50-item inventory, with five
equipment slots; selling gear earns Goycoin, and only exchanging 10 Goycoin
for 1 ranking EXP affects the ladder.

To build an installable APK, run the **Build Android APK** workflow from the
Actions tab. Download `Goyim_Ranked-debug.apk` from the
`goyim-ranked-android` workflow artifact. It uses Android's temporary debug
signature and is not update-compatible with previously signed APKs; uninstall
the existing app before installing it. Uninstalling removes its local data.

For local debug builds, install Android SDK 35 and Gradle 8.10.2, then run
`gradle --no-daemon assembleDebug` from the `android` directory. The APK is
written to `android/app/build/outputs/apk/debug/app-debug.apk`.

The latest debug APK is also checked in at
`android/Goyim_Ranked-debug.apk`.

Install the downloaded APK on an Android device to use the app offline.

## Windows app

The Windows desktop app is built separately from the Android APK and also
works offline. Run the **Build Windows app** workflow from the Actions tab and
download the `goyim-ranked-windows` artifact. It contains a portable x64
executable. For local builds on Windows, run `npm ci` and `npm run dist:win`
from the `windows` directory; the executable is written to `windows/dist`.