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

mkdir -p "$OUT_DIR/screenshots" "$OUT_DIR/maestro" "$OUT_DIR/junit"

adb wait-for-device
until [ "$(adb shell getprop sys.boot_completed | tr -d '\r')" = "1" ]; do sleep 2; done
adb shell input keyevent 82 || true

adb install -r "$APK"
adb shell pm list packages | grep -q "$APP_ID"
adb logcat -c || true

# Stops the app and waits until Android has removed its task.
#
# Why: when a flow ends, its activity is still alive. The next flow's
# `launchApp: clearState: true` force-stops it, and Android schedules the old
# task's removal with a ~1 s destroy timeout. If the new process starts inside
# that second, the timeout kills it ("Killing <pid>: remove task") and the app
# hangs on the splash screen. Maestro has no command that waits on the task
# list, so the runner settles the device between flows instead.
#
# A stopped app can stay in recents, so the check is for live activity records,
# not tasks. Once they are gone, wait past the ~1 s destroy timeout so any
# pending remove-task kill fires before the next launch.
settle_app() {
  adb shell am force-stop "$APP_ID" || true
  for _ in $(seq 1 30); do
    if ! adb shell dumpsys activity activities | grep -q "ActivityRecord{[^}]* $APP_ID/"; then
      sleep 2
      return 0
    fi
    sleep 0.5
  done
  echo "Activities for $APP_ID still present after 15 s; continuing" >&2
  sleep 2
}

# Flow order comes from config.yaml so a direct `maestro test .maestro/` run
# and this runner agree.
mapfile -t FLOW_ORDER < <(
  sed -n '/flowsOrder:/,$p' "$FLOWS/config.yaml" | sed -n 's/^[[:space:]]*-[[:space:]]*\([^[:space:]#]*\).*/\1/p'
)
if [ "${#FLOW_ORDER[@]}" -eq 0 ]; then
  echo "No flowsOrder entries in $FLOWS/config.yaml" >&2
  exit 1
fi

maestro --version
status=0
for flow in "${FLOW_ORDER[@]}"; do
  echo "::group::Maestro flow $flow"
  settle_app
  # takeScreenshot writes relative to the working directory, so run from the
  # screenshot folder. --test-output-dir keeps Maestro's own debug output.
  # Every flow runs even if an earlier one failed, so one report shows them all.
  # Without a device there is nothing left to learn, so stop at once.
  (
    cd "$OUT_DIR/screenshots"
    maestro test "$FLOWS/$flow.yaml" \
      --format junit \
      --output "$OUT_DIR/junit/$flow.xml" \
      --test-output-dir "$OUT_DIR/maestro"
  ) || {
    echo "Flow $flow failed" >&2
    status=1
  }
  echo "::endgroup::"
  if [ "$(adb get-state 2>/dev/null)" != "device" ]; then
    echo "The emulator is gone after flow $flow; skipping the other flows" >&2
    status=1
    break
  fi
done

# One JUnit file for the artifact: every flow's <testsuite> under one root.
python3 - "$OUT_DIR/junit" "$OUT_DIR/maestro-report.xml" <<'PY'
import glob, sys, xml.etree.ElementTree as ET
src, out = sys.argv[1], sys.argv[2]
root = ET.Element("testsuites")
for path in sorted(glob.glob(f"{src}/*.xml")):
    tree = ET.parse(path).getroot()
    suites = [tree] if tree.tag == "testsuite" else tree.findall("testsuite")
    root.extend(suites)
ET.ElementTree(root).write(out, encoding="utf-8", xml_declaration=True)
PY

# Newer Maestro versions may write screenshots under the test output dir.
find "$OUT_DIR/maestro" -name '[0-2][0-9]-*.png' -exec cp -n {} "$OUT_DIR/screenshots/" \; 2>/dev/null || true

if [ "$status" -ne 0 ]; then
  echo "Maestro failed; capturing logcat" >&2
fi
# adb waits forever for a device that is gone.
timeout 60 adb logcat -d > "$OUT_DIR/logcat.txt" || true

ls -la "$OUT_DIR/screenshots"
if [ "$status" -eq 0 ]; then
  for shot in 01-welcome 02-home-en 03-home-vi 04-guess 05-lab 06-discover 07-reward 08-browse 09-article \
    10-article-large-high-contrast 11-collection 12-family-quiz 13-locked 14-grown-up-check 15-plus \
    18-popcorn 19-story 20-fur 21-penguins; do
    if [ ! -f "$OUT_DIR/screenshots/$shot.png" ]; then
      echo "Missing screenshot $shot.png" >&2
      status=1
    fi
  done
fi
exit "$status"
