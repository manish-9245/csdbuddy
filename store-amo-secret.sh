#!/usr/bin/env bash
# One-time: save your AMO API credentials in the macOS Keychain so publish-firefox.sh never asks again.
# Nothing is written to disk or the repo. Re-run to replace them (e.g. after regenerating the key).
set -euo pipefail
read -r -p "AMO JWT issuer (user:12345:67) [Enter to keep the saved one]: " ISS
[ -z "$ISS" ] || security add-generic-password -U -a "$USER" -s csdbuddy-amo-issuer -w "$ISS"
echo "Paste the AMO JWT secret (hidden), then Enter, then once more to confirm:"
security add-generic-password -U -a "$USER" -s csdbuddy-amo-secret -w
echo "Saved in Keychain: csdbuddy-amo-issuer, csdbuddy-amo-secret"
