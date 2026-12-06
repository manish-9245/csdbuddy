# Free distribution plan (no fees)

Only the Chrome Web Store charges (US$5 one-time). Everything below is free.

| Channel | Cost | Reaches | Package | Review |
|---|---|---|---|---|
| **Direct download** (site + GitHub Releases) | Free | Chrome, Edge, Brave, Opera (load unpacked) | `csd-buddy-chromium.zip` | None |
| **Microsoft Edge Add-ons** | Free | Edge users, one-click install | `csd-buddy-chromium.zip` | Up to ~7 business days |
| **Firefox Add-ons (AMO)** | Free | Firefox users, one-click install, signed | `csd-buddy-firefox.zip` | Often hours to days |
| **Opera Add-ons** | Free | Opera users | `csd-buddy-chromium.zip` | Days |
| Chrome Web Store | US$5 once | Chrome users, one-click install | `csd-buddy-chromium.zip` | Hours to days |

Chrome has no free one-click route: it blocks installing extensions from outside the store. Chrome users can still **load unpacked** from the free download (see the README).

## Build

```bash
bash build.sh
```

Creates `dist/csd-buddy-chromium.zip` and `dist/csd-buddy-firefox.zip` plus `SHA256SUMS`. The Firefox build adds the Gecko ID (`csdbuddy@buildwithmanish.com`) and the "no data collected" declaration, and lints clean with `npx web-ext lint`. Copy the zips into `docs/download/` and run `npx wrangler deploy` to publish them on the site.

## Microsoft Edge Add-ons (recommended first)

Everything to paste is in [`store/EDGE_LISTING.md`](store/EDGE_LISTING.md). The steps below are the overview.

1. Sign in at <https://partner.microsoft.com/dashboard/microsoftedge/overview> with a Microsoft account and register as a developer (free for individuals).
2. **Create new extension** and upload `csd-buddy-chromium.zip`.
3. **Properties:** category *Shopping*, privacy policy `https://csdbuddy.buildwithmanish.com/privacy`, website `https://csdbuddy.buildwithmanish.com/`, support `https://github.com/manish-9245/csdbuddy/issues`.
4. **Store listing:** paste the English description from [STORE_LISTING.md](STORE_LISTING.md). Logo: `store/promo/edge-store-logo-300x300.png`. Screenshots: `store/screenshots/` (1280×800). Small promo tile: `store/promo/small-promo-tile-440x280.png`.
5. **Notes for certification:** the portal needs a login, so say so, link a short screen recording (see STORE_SUBMISSION.md, step 3), and point to the source: `https://github.com/manish-9245/csdbuddy`.
6. Publish. Edge reviews are typically a few business days.

## Firefox Add-ons (AMO)

**Fastest: submit from the command line, no browser needed.** Generate a free API key at <https://addons.mozilla.org/developers/addon/api/key/> (while signed in), then run `bash publish-firefox.sh` and paste the issuer and secret when asked (they are never written to disk). It builds the package and submits it with the listing in `store/amo-metadata.json`. The manual steps below do the same thing by hand.

1. Create a free account at <https://addons.mozilla.org/developers/>.
2. **Submit a new add-on → On this site** (listed) and upload `csd-buddy-firefox.zip`.
3. **Listing:** name `CSD Buddy`, summary (≤250 chars): *Search, filter and sort the CSD AFD portal and see what you can buy at a glance. Free, private, unofficial.* Description from STORE_LISTING.md. Category *Shopping*. Support site: the GitHub issues URL. Privacy policy: the privacy URL above.
4. **License:** choose **MIT License** (the repo is MIT licensed, see `LICENSE`).
5. **Notes to reviewer:** "Content script only, runs on https://afd.csdindia.gov.in/*, requires a login to the portal. No build step; the uploaded source is unminified. Source: https://github.com/manish-9245/csdbuddy". Link the screen recording.
6. Firefox signs the add-on once approved. Want it live sooner? Choose **On your own** (unlisted): AMO signs it automatically within minutes and gives you a signed `.xpi` you can host on the site for one-click installs.

## Opera Add-ons

1. Create an account at <https://addons.opera.com/developer/>.
2. Upload `csd-buddy-chromium.zip` and reuse the Edge listing text and images.

## Chrome Web Store (optional, later)

If you ever decide the US$5 is worth it, follow [STORE_SUBMISSION.md](STORE_SUBMISSION.md). Nothing else needs to change.

## After each channel goes live

- Add its install link to the README, the landing page and `docs/llms.txt`.
- Add the URLs to the `SoftwareApplication` structured data (`installUrl`, `downloadUrl`).
- Ask real users for honest reviews. Never offer incentives.
