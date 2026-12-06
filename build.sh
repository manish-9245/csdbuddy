#!/usr/bin/env bash
# Builds store/download packages. Run from anywhere: bash build.sh
#   dist/csd-buddy-chromium.zip  Chrome, Edge, Brave, Opera (manifest as-is)
#   dist/csd-buddy-firefox.zip   Firefox (adds the gecko id and data-collection declaration)
set -euo pipefail
cd "$(dirname "$0")"
rm -rf dist && mkdir -p dist/chromium dist/firefox
cp -R content.js icons _locales manifest.json LICENSE dist/chromium/
cp -R content.js icons _locales LICENSE dist/firefox/
python3 - <<'PY'
import json
m = json.load(open('manifest.json'))
m['browser_specific_settings'] = {'gecko': {
    'id': 'csdbuddy@buildwithmanish.com',
    'strict_min_version': '140.0',
    'data_collection_permissions': {'required': ['none']},
}, 'gecko_android': {'strict_min_version': '142.0'}}
json.dump(m, open('dist/firefox/manifest.json', 'w'), indent=2, ensure_ascii=False)
PY
for t in chromium firefox; do (cd dist/$t && zip -qr "../csd-buddy-$t.zip" . -x '*.DS_Store'); done
(cd dist && shasum -a 256 csd-buddy-*.zip > SHA256SUMS && cat SHA256SUMS)
