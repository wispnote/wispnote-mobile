#!/bin/bash
set -euo pipefail

cd "$(dirname "$0")/.."

export ENVFILE=.env.production
ARCHIVE_PATH="ios/build/WispNote.xcarchive"

if [ ! -s "$ENVFILE" ]; then
  echo "$ENVFILE is missing. Create it from .env.example with the production values." >&2
  exit 1
fi

if ! grep -q '^BASE_API_URL=https://' "$ENVFILE"; then
  echo "BASE_API_URL in $ENVFILE must be an https address." >&2
  exit 1
fi

rm -rf "$ARCHIVE_PATH"

xcodebuild archive \
  -workspace ios/WispNote.xcworkspace \
  -scheme WispNote \
  -configuration Release \
  -destination 'generic/platform=iOS' \
  -archivePath "$ARCHIVE_PATH" \
  -allowProvisioningUpdates

echo "Archive: $ARCHIVE_PATH"
