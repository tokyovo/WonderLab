#!/usr/bin/env bash
# Installs a release APK on the running emulator or device and runs the
# Maestro flows in apps/mobile/.maestro. Every output lands in OUT_DIR:
#   screenshots/*.png, maestro-report.xml, logcat.txt, maestro/ (debug output)
#
# Usage: apps/mobile/scripts/run-e2e.sh <path/to/app-release.apk> <out-dir>
set -euo pipefail

APK="$(realpath "$1")"
OUT_DIR="$(realpath -m "$2")"
FLOWS="$(realpath "$(dirname "$0")/../.maestro")"
APP_ID="com.tokyovo.wonderlab"

mkdir -p "$OUT_DIR/screenshots" "$OUT_DIR/maestro"

adb wait-for-device
until [ "$(adb shell getprop sys.boot_completed | tr -d '\r')" = "1" ]; do sleep 2; done
adb shell input keyevent 82 || true

adb install -r "$APK"
adb shell pm list packages | grep -q "$APP_ID"
adb logcat -c || true

maestro --version
status=0
# takeScreenshot writes relative to the working directory, so run from the
# screenshot folder. --test-output-dir keeps Maestro's own debug output.
(
  cd "$OUT_DIR/screenshots"
  maestro test "$FLOWS" \
    --format junit \
    --output "$OUT_DIR/maestro-report.xml" \
    --test-output-dir "$OUT_DIR/maestro"
) || status=$?

# Newer Maestro versions may write screenshots under the test output dir.
find "$OUT_DIR/maestro" -name '0[0-9]-*.png' -exec cp -n {} "$OUT_DIR/screenshots/" \; 2>/dev/null || true

if [ "$status" -ne 0 ]; then
  echo "Maestro failed with exit $status; capturing logcat" >&2
fi
adb logcat -d > "$OUT_DIR/logcat.txt" || true

ls -la "$OUT_DIR/screenshots"
if [ "$status" -eq 0 ]; then
  for shot in 01-discover-en 02-discover-vi 03-reader-default 04-reader-a2-high-contrast 05-saved-passport; do
    if [ ! -f "$OUT_DIR/screenshots/$shot.png" ]; then
      echo "Missing screenshot $shot.png" >&2
      status=1
    fi
  done
fi
exit "$status"
