# Microsoft Edge Add-ons: ready-to-paste listing

Dashboard: https://partner.microsoft.com/dashboard/microsoftedge/overview (free; sign in with any Microsoft account and register as an individual developer).

**Package to upload:** `dist/csd-buddy-chromium.zip` (run `bash build.sh` to rebuild) or <https://csdbuddy.buildwithmanish.com/download/csd-buddy-chromium.zip>

## Availability
Public. Markets: all (or India). Free.

## Properties
| Field | Value |
|---|---|
| Category | Shopping |
| Privacy policy URL | https://csdbuddy.buildwithmanish.com/privacy |
| Website URL | https://csdbuddy.buildwithmanish.com/ |
| Support URL | https://github.com/manish-9245/csdbuddy/issues |
| Mature content | No |

## Store listing (English)
| Field | Value |
|---|---|
| Name | CSD Buddy: AFD Portal Search & Filter (comes from the package) |
| Description | Paste the English description from [`STORE_LISTING.md`](../STORE_LISTING.md) (it is well over Edge's 250-character minimum). |
| Search terms (up to 7) | `CSD`, `CSD AFD`, `AFD portal`, `canteen stores`, `CSD eligibility`, `CSD price list`, `CSD filter` |
| Store logo (300×300) | `store/promo/edge-store-logo-300x300.png` |
| Screenshots (1280×800) | the five files in `store/screenshots/` |
| Small promo tile (440×280) | `store/promo/small-promo-tile-440x280.png` |
| Large promo tile (1400×560, optional) | `store/promo/marquee-promo-tile-1400x560.png` |
| Video URL (optional) | your screen recording on the sample catalogue, if you have one |

## Hindi listing (optional, helps India searches)
Add language **Hindi** and paste the Hindi description from `STORE_LISTING.md`. Name and summary come from `_locales/hi`.

## Notes for certification (paste into the box)
> CSD Buddy is a content-script-only extension that runs on https://afd.csdindia.gov.in/* and adds search, filters, sorting and an eligibility view to the product listing pages the user is already viewing. It requests no extension permissions, has no background page, runs no remote code, and makes no network requests except same-origin listing pages on afd.csdindia.gov.in. The portal requires a login, so a reviewer account is not possible. The code is unminified and has no build step, and the full MIT-licensed source is at https://github.com/manish-9245/csdbuddy . Screenshots use a made-up sample catalogue (store/mock/ in the repo); no real user data is shown. The extension is unofficial and says so in its listing.

## After it is approved
- Add the Edge listing link to the README, the landing page and `docs/llms.txt`.
- **Updates without the browser:** in Partner Center open *Microsoft Edge → Publish API → Create API credentials*, then run `bash store-edge-secret.sh` once (saves client ID, product ID and key in the macOS Keychain) and `bash publish-edge.sh` for every new version. The Publish API only updates an existing listing, so the first submission must be done in the dashboard. `publish-edge.sh` follows Microsoft's v1.1 docs and has not been run against a live listing yet.
