#!/usr/bin/env bash
# Submits CSD Buddy to Firefox Add-ons (AMO) from the command line. No browser needed.
# 1) Generate a free API key: https://addons.mozilla.org/developers/addon/api/key/
# 2) Run:  bash publish-firefox.sh   (paste the issuer and secret when asked; nothing is saved to disk)
set -euo pipefail
cd "$(dirname "$0")"
bash build.sh >/dev/null
[ -n "${WEB_EXT_API_KEY:-}" ]    || read -r -p "AMO JWT issuer (looks like user:12345:67): " WEB_EXT_API_KEY
[ -n "${WEB_EXT_API_SECRET:-}" ] || { read -r -s -p "AMO JWT secret (hidden): " WEB_EXT_API_SECRET; echo; }
export WEB_EXT_API_KEY WEB_EXT_API_SECRET
npx --yes web-ext@latest sign --source-dir dist/firefox --channel listed \
  --amo-metadata store/amo-metadata.json --artifacts-dir dist/signed
echo "Submitted for review. Track it at https://addons.mozilla.org/developers/addons"
