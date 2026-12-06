#!/usr/bin/env bash
# Regenerates the Chrome Web Store screenshots (1280x800) from the mock catalogue (synthetic data only).
# Needs: Google Chrome, python3. Run from the repo root: bash store/make-screenshots.sh
set -euo pipefail
cd "$(dirname "$0")"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
(cd mock && python3 -m http.server 8780 --bind 127.0.0.1 >/dev/null 2>&1 & echo $! > /tmp/csdb-srv.pid)
trap 'kill "$(cat /tmp/csdb-srv.pid)" 2>/dev/null || true' EXIT
sleep 1
shoot() { # name shot-id [extra chrome flags]
  local out="screenshots/$1.png"; shift; local id="$1"; shift
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --window-size=1280,800 --user-data-dir="$(mktemp -d)" --virtual-time-budget=8000 "$@" \
    --screenshot="$out" "http://127.0.0.1:8780/?shot=$id" >/dev/null 2>&1
  magick "$out" -gravity northwest -crop 1280x800+0+0 +repage -alpha off "$out"
}
shoot 1-can-buy-by-default 1
shoot 2-search-and-keyword-filters 2
shoot 3-see-why-above-limit 3
shoot 4-price-ranges-dark-mode 4
shoot 5-friendly-empty-state 5
magick identify screenshots/*.png
