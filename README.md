<p align="center">
  <img src="docs/assets/og.png" alt="CSD Buddy: find what you can actually buy on the CSD AFD portal" width="100%">
</p>

<h1 align="center">CSD Buddy</h1>

<p align="center">
  <b>Find what you can actually buy on the CSD AFD portal.</b><br>
  A free browser extension that adds search, filters, sorting and a clear “you can buy this” label to <code>afd.csdindia.gov.in</code>.
</p>

<p align="center">
  <a href="https://csdbuddy.buildwithmanish.com/">Website</a> ·
  <a href="#install">Install</a> ·
  <a href="https://addons.mozilla.org/en-US/firefox/addon/csd-buddy/">Firefox</a> ·
  <a href="#features">Features</a> ·
  <a href="PRIVACY.md">Privacy</a> ·
  <a href="https://github.com/manish-9245/csdbuddy/issues">Report a problem</a>
</p>

<p align="center">
  <img alt="Manifest V3" src="https://img.shields.io/badge/Manifest-V3-0f766e">
  <img alt="Permissions: none" src="https://img.shields.io/badge/permissions-none-0f766e">
  <img alt="No tracking" src="https://img.shields.io/badge/tracking-none-0f766e">
  <img alt="No build step" src="https://img.shields.io/badge/build-none-0f766e">
  <img alt="Licence: MIT" src="https://img.shields.io/badge/licence-MIT-0f766e">
  <img alt="Unofficial" src="https://img.shields.io/badge/status-unofficial-f59e0b">
</p>

> **Unofficial.** CSD Buddy is an independent project. It is not made, endorsed or supported by the Canteen Stores Department or the Government of India.

---

## Why this exists

The AFD portal shows twelve products per page, and whether you are allowed to buy an item is hidden behind a hover message. Finding your options means paging through every result and hovering over each card.

CSD Buddy reads every page of the listing you are on, once, and puts everything in one fast table:

- **See only what you can buy.** The default view hides products above your ceiling limit. Switch to **Above limit** or **All** whenever you like.
- **Search the way you think.** Type `nexon amt` or `brezza zxi`; every word must match.
- **Narrow with filters that fit the catalogue.** Category, brand, keywords found in product names, and price ranges are worked out from the products on the page. Nothing is hard-coded to cars, so it works for bikes, appliances and anything else the portal sells.
- **Sort, export, move on.** Sort by price or name and export the exact view you are looking at as CSV.

<p align="center">
  <img src="store/screenshots/1-can-buy-by-default.png" alt="CSD Buddy showing eligible products with category, brand, keyword and price filters" width="49%">
  <img src="store/screenshots/2-search-and-keyword-filters.png" alt="Search with highlighted matches and a keyword filter, with live counts" width="49%">
  <img src="store/screenshots/3-see-why-above-limit.png" alt="The Above limit view showing why products are not eligible" width="49%">
  <img src="store/screenshots/4-price-ranges-dark-mode.png" alt="Dark mode with a price range filter applied" width="49%">
</p>

<sub>Screens use a made-up sample catalogue (see `store/mock/`), so no personal eligibility data is shown.</sub>

## Meet Tagi

The logo is alive. Tagi is a price tag whose tick is a smile, and it reacts to what you are doing.

| Mood | When | What Tagi does |
|---|---|---|
| Idle | Waiting | Blinks every few seconds. Eyes follow your cursor. |
| Busy | Reading the portal | Rocks side to side, eyes scan left and right. |
| Happy | Products found, or when clicked | Hops, redraws the tick, gives a tip. |
| Sad | A filter matches nothing | Tick becomes a frown, eyes look down. |

Motion stops when your system's “reduce motion” setting is on. Brand details are in [BRANDING.md](BRANDING.md).

## Features

| | |
|---|---|
| **One-time crawl, then instant** | Reads all pages (four at a time, to be gentle on a slow server) and caches the result in your browser for 12 hours. **Refresh** re-reads on demand. |
| **Eligibility first** | “Can buy” is the default. Products you cannot buy show the portal's own reason on hover. |
| **Dynamic filters** | Category, Brand, “Name contains” keywords (all selected keywords must match), and Price with quick ranges based on the real price spread. Counts update live as you filter. |
| **Multi-word search** | Matches name, SKU and category. Matches are highlighted. |
| **Active filter chips** | Every filter is a removable chip. One click clears all. |
| **Sort** | Price or name, from the dropdown or by clicking a column title. |
| **Export CSV** | Name, SKU, category, price, eligibility and link for the rows you see. |
| **Remembers you** | Your filters and sort stay between visits. |
| **Keyboard** | `/` jumps to search, `Esc` closes. |
| **Light and dark** | Follows your system theme. |
| **Narrow-window friendly** | The filter rail folds into a **Filters** button. |

## Install

**Free, no account.** Chrome has no free one-click store, so CSD Buddy ships as a download you load once (about two minutes). It works in Chrome, Edge, Brave and Opera.

1. **Get it.** Download [`csd-buddy-chromium.zip`](https://csdbuddy.buildwithmanish.com/download/csd-buddy-chromium.zip) and unzip it somewhere permanent. (Or use the [latest GitHub release](https://github.com/manish-9245/csdbuddy/releases/latest), or clone the repo.) Checksums are in [`SHA256SUMS`](https://csdbuddy.buildwithmanish.com/download/SHA256SUMS).
2. Open `chrome://extensions` (Edge: `edge://extensions`).
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and choose the folder that contains `manifest.json`.
5. Log in to the AFD portal, open any product listing or search result, and click the **CSD Buddy** button at the bottom right.

The first run takes about a minute because the portal is slow. After that it is instant.

**Firefox:** [CSD Buddy on Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/csd-buddy/). *Submitted and under Mozilla review; the link goes live once it is approved.* Until then, `csd-buddy-firefox.zip` is the Firefox package. Release Firefox only runs signed add-ons, so for now test it temporarily via `about:debugging` → *This Firefox* → *Load Temporary Add-on* (pick `manifest.json` from the unzipped folder).

**Store listings:** the plan for free stores (Edge Add-ons, Firefox Add-ons, Opera) is in [DISTRIBUTION.md](DISTRIBUTION.md).

## Using it

1. Open a listing on `afd.csdindia.gov.in`: a search (`?s=...`), a category page, or the shop.
2. Click **CSD Buddy**. Tagi reads every page while you wait.
3. Narrow down with the search box, the left rail, or the eligibility switch.
4. Click a product name to open it on the portal and place your demand there as usual.

CSD Buddy never places orders, fills forms or changes anything on the portal. It only reads listing pages you could already see.

## Privacy

- **Nothing leaves your browser.** CSD Buddy makes requests only to `afd.csdindia.gov.in`, using your existing logged-in session, to read the same listing pages you would otherwise click through.
- **No accounts, no analytics, no tracking, no third-party servers.**
- **Local storage only.** The cached product list and your filter choices live in your browser's local storage for this site. Clearing site data removes them.
- **No extension permissions requested.** The manifest asks for none; the script runs only on `https://afd.csdindia.gov.in/*`.

Full text in [PRIVACY.md](PRIVACY.md).

## How it works

1. A content script runs on portal pages that contain a product list (`li.product`).
2. When you open CSD Buddy, it reads the last page number from the pagination and fetches every page of the same listing, four in parallel, retrying once on failure.
3. Each product card is parsed: name, price, SKU, link, category (from the portal's own category class) and eligibility. A product is **Can buy** when its card has no `.eligible-msg` notice, which is the portal's own marker for items above your ceiling limit.
4. Facets are derived from the data. Brand is the first word of the name. Keywords are words that appear in at least three product names but in fewer than 60% of them, so they genuinely split the list.
5. Everything renders inside a Shadow DOM, so the portal's styles cannot affect it and it cannot affect the portal.

## Known limits

- **It depends on the portal's page structure.** If the portal changes its markup, parsing may need an update.
- **Brand and keywords are heuristics.** Brand is the first word of the product name, which suits most products but not all.
- **Eligibility is whatever the portal tells your logged-in account.** CSD Buddy does not decide it. Update your registration form on the portal if your ceiling limit is wrong.
- **Listings only.** It reads search, category and shop listings, not individual product pages.
- **Testing so far.** It has been verified by loading the script into a Chromium browser on a live search listing (229 products over 20 pages) and exercising search, keyword filtering, eligibility switching, live counts and the mascot moods. It has not yet been tried as a packaged, installed extension in Chrome, or across other listing types. Please [open an issue](https://github.com/manish-9245/csdbuddy/issues) if something looks off.

## Project layout

```
csdbuddy/
├── wrangler.jsonc       Cloudflare deploy config for the site (serves docs/)
├── LICENSE              MIT licence
├── manifest.json        Manifest V3, content script only, no permissions
├── content.js           The whole extension: crawl, parse, filter, UI, mascot
├── icons/               Toolbar and store icons (16, 32, 48, 128)
├── _locales/            Store name and summary in English and Hindi
├── logo.svg             Master logo (Tagi)
├── BRANDING.md          Name, logo, colour, voice and mascot guide
├── PRIVACY.md           Privacy policy
├── STORE_LISTING.md     Chrome Web Store copy, SEO and GEO notes
├── DISTRIBUTION.md      Free distribution plan (Edge, Firefox, Opera, direct)
├── STORE_SUBMISSION.md  Chrome Web Store checklist (US$5, optional)
├── build.sh             Builds the Chromium and Firefox packages
├── store/               Store assets: screenshots, promo tiles, mock catalogue
│   └── make-screenshots.sh   Regenerates the screenshots (needs Chrome)
└── docs/                Landing page, guides and write-up (static)
    ├── index.html, privacy.html, guides/
    ├── llms.txt, robots.txt, sitemap.xml
    └── assets/          Favicon, social card, screenshots, logo
```

## Development

There is no build step. Edit `content.js`, click the reload icon for CSD Buddy on `chrome://extensions`, then refresh the portal tab.

Package for distribution:

```bash
bash build.sh   # writes dist/csd-buddy-chromium.zip and dist/csd-buddy-firefox.zip
```

## Landing page

`docs/` is a plain static site, hosted on Cloudflare at <https://csdbuddy.buildwithmanish.com/> (Workers static assets, configured in `wrangler.jsonc`). Deploy it with `npx wrangler deploy` from the repo root (needs `CLOUDFLARE_API_TOKEN` or `wrangler login`). After changes go live, submit `https://csdbuddy.buildwithmanish.com/sitemap.xml` to Google Search Console.

## Contributing

Bug reports and ideas are welcome in [issues](https://github.com/manish-9245/csdbuddy/issues), and pull requests are welcome under the MIT licence. If the portal changes and something breaks, the most useful report says which page you were on and what you expected to see (please leave out personal details).

## Roadmap ideas

- Compare two or three products side by side.
- Favourites that persist.
- “Newly eligible” and price-change notices when a refresh finds differences.
- Saved searches.
- Listings on Edge Add-ons and Firefox Add-ons (see [DISTRIBUTION.md](DISTRIBUTION.md)); Chrome Web Store later if the US$5 is ever worth it.

## Licence

[MIT](LICENSE). Free to use, modify and share. If you redistribute it, please keep the "unofficial, not affiliated with CSD or the Government of India" wording.

---

<p align="center"><sub>CSD Buddy is an independent, unofficial tool. It is not affiliated with, endorsed by or supported by the Canteen Stores Department or the Government of India.</sub></p>
