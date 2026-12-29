#!/usr/bin/env bash
set -e

MANIFEST=android/app/src/main/AndroidManifest.xml
STYLES=android/app/src/main/res/values/styles.xml

if ! grep -q 'screenOrientation' "$MANIFEST"; then
  sed -i '/android:name=".MainActivity"/a\            android:screenOrientation="landscape"' "$MANIFEST"
fi

if ! grep -q 'windowFullscreen' "$STYLES"; then
  sed -i 's#<style name="AppTheme" parent="\([^"]*\)">#<style name="AppTheme" parent="\1">\n        <item name="android:windowFullscreen">true</item>#' "$STYLES"
fi

echo "Parche aplicado: landscape + status bar oculta"

# Versión creciente para instalar encima de la definitiva (versionCode 1)
GRADLE=android/app/build.gradle
sed -i 's/versionCode 1/versionCode 2/' "$GRADLE"
sed -i 's/versionName "1.0"/versionName "1.1-3d-prueba"/' "$GRADLE"
grep -E 'versionCode|versionName' "$GRADLE"
