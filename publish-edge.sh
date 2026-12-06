#!/usr/bin/env bash
# Uploads dist/csd-buddy-chromium.zip as a new version of the EXISTING Edge Add-ons listing and publishes it.
# Prereqs: first submission done in Partner Center, and `bash store-edge-secret.sh` run once.
# NOTE: written against Microsoft's Publish API v1.1 docs; not yet exercised against a live listing.
set -euo pipefail
cd "$(dirname "$0")"
bash build.sh >/dev/null
kc() { security find-generic-password -a "$USER" -s "$1" -w 2>/dev/null || true; }
CID="${EDGE_CLIENT_ID:-$(kc csdbuddy-edge-clientid)}"; KEY="${EDGE_API_KEY:-$(kc csdbuddy-edge-apikey)}"; PID="${EDGE_PRODUCT_ID:-$(kc csdbuddy-edge-productid)}"
{ [ -n "$CID" ] && [ -n "$KEY" ] && [ -n "$PID" ]; } || { echo "Missing credentials. Run: bash store-edge-secret.sh"; exit 1; }
API="https://api.addons.microsoftedge.microsoft.com/v1/products/$PID"
H=(-H "Authorization: ApiKey $KEY" -H "X-ClientID: $CID")
VER=$(python3 -c "import json;print(json.load(open('manifest.json'))['version'])")

op_id() { tr -d '\r' | awk -F': ' 'tolower($1)=="location"{n=split($2,a,"/"); print a[n]}'; }
poll() { # $1 = operation status URL
  for _ in $(seq 1 72); do
    out=$(curl -sS "${H[@]}" "$1"); st=$(printf '%s' "$out" | python3 -c "import sys,json;print(json.load(sys.stdin).get('status',''))")
    if [ "$st" != "InProgress" ]; then printf '%s\n' "$out"; [ "$st" = "Succeeded" ]; return; fi
    sleep 5
  done; echo "Timed out waiting for Microsoft"; return 1
}

echo "Uploading package (version $VER)..."
UP=$(curl -sS -D - -o /dev/null "${H[@]}" -H "Content-Type: application/zip" -X POST --data-binary @dist/csd-buddy-chromium.zip "$API/submissions/draft/package" | op_id)
[ -n "$UP" ] || { echo "Upload was not accepted (check credentials and product ID)"; exit 1; }
poll "$API/submissions/draft/package/operations/$UP"

echo "Publishing..."
PB=$(curl -sS -D - -o /dev/null "${H[@]}" -H "Content-Type: application/json" -X POST -d "{\"notes\":\"CSD Buddy $VER. Source and notes: https://github.com/manish-9245/csdbuddy\"}" "$API/submissions" | op_id)
[ -n "$PB" ] || { echo "Publish request was not accepted"; exit 1; }
poll "$API/submissions/operations/$PB"
echo "Submitted. Track it in Partner Center."
