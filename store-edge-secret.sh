#!/usr/bin/env bash
# One-time: save Edge Add-ons Publish API credentials in the macOS Keychain (nothing written to disk).
# Get them in Partner Center -> Microsoft Edge -> Publish API -> "Create API credentials".
# The product ID is the extension's ID shown on its overview page (after the first manual submission).
set -euo pipefail
read -r -p "Edge API Client ID: " CID
read -r -p "Edge product ID (GUID): " PID
security add-generic-password -U -a "$USER" -s csdbuddy-edge-clientid  -w "$CID"
security add-generic-password -U -a "$USER" -s csdbuddy-edge-productid -w "$PID"
echo "Paste the Edge API key (hidden), Enter, then once more to confirm:"
security add-generic-password -U -a "$USER" -s csdbuddy-edge-apikey -w
echo "Saved in Keychain: csdbuddy-edge-clientid, csdbuddy-edge-productid, csdbuddy-edge-apikey"
