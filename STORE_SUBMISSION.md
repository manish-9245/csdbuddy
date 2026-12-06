# Publishing CSD Buddy on the Chrome Web Store (optional, US$5)

> Looking for the free route? See [DISTRIBUTION.md](DISTRIBUTION.md): Edge Add-ons, Firefox Add-ons, Opera and direct download cost nothing.

The store requires the publisher to sign in, pay a one-time registration fee, verify their identity and accept the store's terms, so these steps are done by you in the browser. Everything you need to paste or upload is already in this repo.

## 0. Before you start (about 15 minutes)

- [ ] A Google account you want to publish under. Turn on **2-step verification** (required).
- [ ] A payment method for the one-time developer registration fee (US$5 at time of writing).
- [ ] Decide the public publisher name and a support email. Both are shown on the listing. Consider a dedicated address.
- [ ] Decide whether to declare yourself a **trader** or **non-trader** (the dashboard asks, mainly for EU rules). A free hobby tool with no business activity is normally a non-trader; choose what is true for you.

## 1. Build the package

```bash
bash build.sh   # then upload dist/csd-buddy-chromium.zip
```

The zip must have `manifest.json` at its top level. (`csd-buddy.zip` is gitignored; attach it to a GitHub release if you like.)

## 2. Create the item

1. Open the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole) and register as a developer if prompted.
2. **Add new item → upload `dist/csd-buddy-chromium.zip`.**
3. **Store listing tab:** paste from [STORE_LISTING.md](STORE_LISTING.md): description (English), category, language, website and support URLs. Upload the icon, the five screenshots from `store/screenshots/`, the small promo tile and the marquee tile from `store/promo/`.
4. Add the **Hindi** listing: use the Hindi description from STORE_LISTING.md (the localised name and summary come from `_locales/hi`).
5. **Privacy tab:** paste the single-purpose statement and permission justification, answer "remote code: no", select **no** data categories collected, tick the three certifications, and enter the privacy policy URL `https://csdbuddy.buildwithmanish.com/privacy` (the site must be live first, see below).
6. **Distribution tab:** Public, all regions (or India only if you prefer), free.

## 3. Reviewer test instructions (important)

The portal needs a login, so reviewers cannot test it with an account you do not give them. In **Test instructions** write something like:

> The extension only works on https://afd.csdindia.gov.in while logged in. The portal is a restricted government-services site, so a public test account is not possible. To review: the extension adds a floating "CSD Buddy" button on any product listing page; clicking it reads the listing pages the user is already viewing and shows them in a searchable table. It makes no requests to any other host and requests no permissions. A screen recording of the full flow is linked here: `<your video link>`.

Record a short screen recording using the **sample catalogue** (see `store/make-screenshots.sh` and `store/mock/`) rather than your own account, so no personal eligibility data is exposed, and link it in the test instructions. Never put real credentials in the repo or in the dashboard notes.

## 4. Turn on the website first

The privacy-policy URL and the website link must resolve before you submit.

- [ ] The site is hosted on Cloudflare (`wrangler.jsonc`, custom domain `csdbuddy.buildwithmanish.com`). Redeploy with `npx wrangler deploy` after any change.
- [ ] Open https://csdbuddy.buildwithmanish.com/ and https://csdbuddy.buildwithmanish.com/privacy and confirm they load.

## 5. Submit and wait

- [ ] **Submit for review.** Typical review takes from a few hours to several days. Narrow host access (one site, no permissions) helps.
- [ ] If rejected, the email says why; the usual causes are unclear single purpose, missing privacy details, or screenshots that do not match behaviour. Fix and resubmit.

## 6. After it is live

- [ ] Add the store link to the README, the landing page (a prominent "Add to Chrome" button) and `docs/llms.txt`. Update the install section so the store is the primary way, with "load unpacked" as the developer option.
- [ ] Add the store URL to the `SoftwareApplication` structured data on the landing page (`installUrl` and `downloadUrl`).
- [ ] Submit https://csdbuddy.buildwithmanish.com/sitemap.xml in Google Search Console and verify the site.
- [ ] Ask real users for honest reviews. Do not offer incentives.
- [ ] For each update: bump `version` in `manifest.json`, rebuild the zip, upload as a new version in the dashboard.

## Policies to keep in mind

- **Single purpose:** the extension does one thing (improve AFD listing pages). Do not add unrelated features.
- **No misleading branding:** keep "unofficial" and "not affiliated" wording. Do not use government emblems or imply endorsement.
- **Data:** keep it local. If you ever add analytics or a server, update the privacy policy, the dashboard disclosures and the listing before shipping.
- **Metadata:** no keyword stuffing, no fake reviews, accurate screenshots.
