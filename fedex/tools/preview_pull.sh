#!/usr/bin/env bash
# Pull the latest full/Video stills release into fedex/out/preview/ (served on :8000) and rebuild the zips.
# usage: bash fedex/tools/preview_pull.sh <release-tag> <label>
set -euo pipefail
TAG="${1:?release tag}"
LABEL="${2:-latest}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
PREV="$ROOT/fedex/out/preview"
TMP="$(mktemp -d)"
gh release download "$TAG" -D "$TMP" --clobber
rm -f "$PREV"/*.png "$PREV"/*.jpg "$PREV"/*.zip
cp "$TMP"/*.png "$TMP"/*.jpg "$PREV"/ 2>/dev/null || true
# strip the frame suffix: 01_hook_f330.png -> 01_hook.png
for f in "$PREV"/*_f[0-9]*.png; do [ -e "$f" ] || continue; mv "$f" "$(echo "$f" | sed -E 's/_f[0-9]+//')"; done
# STABLE filename so the gallery link never goes stale (the label is only echoed, not in the name)
( cd "$PREV" && zip -q "fedex-preview-fullHD-stills.zip" [0-9]*.png )
echo "pulled $TAG (label $LABEL) -> $PREV"
ls "$PREV"
