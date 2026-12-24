#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export ANDROID_HOME="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-/usr/local/lib/android/sdk}}"
if [[ ! -d "$ANDROID_HOME/platforms/android-36" ]]; then
  echo 'Instala Android SDK Platform 36 y configura ANDROID_HOME.' >&2
  exit 1
fi
npm ci
npm run cap:build:debug
echo 'APK generado en android/app/build/outputs/apk/debug/app-debug.apk'
