#!/bin/bash
set -euo pipefail

cd "$(dirname "$0")/.."

ARCHIVE_PATH="ios/build/WispNote.xcarchive"

if [ ! -d "$ARCHIVE_PATH" ]; then
  echo "No archive at $ARCHIVE_PATH. Run yarn ios:archive first." >&2
  exit 1
fi

xcodebuild -exportArchive \
  -archivePath "$ARCHIVE_PATH" \
  -exportOptionsPlist ios/ExportOptions.plist \
  -exportPath ios/build/export \
  -allowProvisioningUpdates
