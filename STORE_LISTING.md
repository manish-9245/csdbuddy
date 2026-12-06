# Chrome Web Store listing

Everything to paste into the Developer Dashboard. Copy is written to read naturally for people first; the Web Store's spam policy forbids keyword stuffing, so keywords appear where a human would use them.

## Store fields

| Field | Value |
|---|---|
| **Name** (from `manifest.json`, localised) | `CSD Buddy: AFD Portal Search & Filter` (37 chars; limit 45) |
| **Summary** (from `manifest.json`, localised) | `Search, filter and sort the CSD AFD portal and see what you can buy at a glance. Free, private, unofficial.` (107 chars; limit 132) |
| **Category** | Shopping (alternative: Productivity) |
| **Primary language** | English (India) / English |
| **Additional listing language** | Hindi (`hi`) |
| **Website** | https://manish-9245.github.io/csdbuddy/ |
| **Support URL** | https://github.com/manish-9245/csdbuddy/issues |
| **Privacy policy URL** | https://manish-9245.github.io/csdbuddy/privacy.html |
| **Icon** | `icons/128.png` |
| **Screenshots** (1280×800, up to 5) | `store/screenshots/1-…` to `5-…` (sample data only) |
| **Small promo tile** (440×280) | `store/promo/small-promo-tile-440x280.png` |
| **Marquee promo tile** (1400×560) | `store/promo/marquee-promo-tile-1400x560.png` |

The first sentences of the description matter most: they are what search results and many AI assistants quote.

## Description (English)

CSD Buddy helps you shop the CSD AFD portal faster. It reads every page of a product listing once and shows everything in one searchable table, with the products you are eligible to buy shown first.

If you have ever paged through the AFD portal and hovered over each product to see whether you can buy it, this is for you.

WHAT YOU GET
• Eligibility first. The default view shows only products you can buy. Switch to "Above limit" to see the portal's reason for the rest, or "All" for everything.
• Search that works. Type "nexon amt" or "brezza zxi": every word must match, and matches are highlighted.
• Filters that fit the catalogue. Category, brand, keywords from product names and price ranges, with live counts so you never land on an empty result. Works for cars, two-wheelers, appliances and anything else the portal lists.
• Sort by price or name. Export exactly what you see as a CSV file.
• Remembers your filters. Light and dark mode. Works in a narrow window too.
• Meet Tagi, the price-tag mascot. Its eyes follow your cursor, it hops when it finds products and gives you quick tips.

HOW TO USE IT
1. Log in to afd.csdindia.gov.in and open any search, category or shop listing.
2. Click the CSD Buddy button at the bottom right.
3. Wait about a minute the first time (the portal is slow). After that it is instant for 12 hours.

PRIVATE BY DESIGN
Everything stays in your browser. CSD Buddy only talks to afd.csdindia.gov.in, has no analytics or tracking, and asks for no extension permissions. It never places orders or changes anything on the portal. Source code: https://github.com/manish-9245/csdbuddy

FAQ
• Does it decide what I can buy? No. Eligibility is exactly what the portal reports for your account.
• Is it official? No. CSD Buddy is an independent tool, not affiliated with, endorsed by or supported by the Canteen Stores Department or the Government of India.
• Is it only for cars? No. Filters are built from whatever products are on the page.

## Description (Hindi)

CSD Buddy से CSD AFD पोर्टल पर खरीदारी आसान हो जाती है। यह किसी भी लिस्टिंग के सभी पेज एक बार पढ़कर सारे उत्पाद एक खोजने-योग्य तालिका में दिखाता है, और जो उत्पाद आप खरीद सकते हैं वे सबसे पहले दिखते हैं।

क्या मिलता है
• पात्रता पहले: डिफ़ॉल्ट व्यू में सिर्फ़ वही उत्पाद दिखते हैं जो आप खरीद सकते हैं। "Above limit" में बाकी उत्पादों का कारण (जो पोर्टल बताता है) देखें, या "All" में सब कुछ।
• काम की खोज: "nexon amt" जैसे शब्द लिखें; हर शब्द मेल खाना चाहिए और मिलान हाइलाइट होता है।
• कैटलॉग के हिसाब से फ़िल्टर: श्रेणी, ब्रांड, नाम के कीवर्ड और कीमत की रेंज, लाइव गिनती के साथ। कार, दोपहिया, घरेलू उपकरण, पोर्टल पर जो भी हो, सब पर काम करता है।
• कीमत या नाम से सॉर्ट करें, और जो देख रहे हैं उसे CSV में एक्सपोर्ट करें।
• आपके फ़िल्टर याद रखता है। लाइट और डार्क मोड।
• Tagi से मिलिए: यह प्राइस-टैग मैस्कॉट आपके कर्सर को देखता है और छोटे सुझाव देता है।

कैसे इस्तेमाल करें
1. afd.csdindia.gov.in में लॉग इन करें और कोई भी सर्च, कैटेगरी या शॉप लिस्टिंग खोलें।
2. नीचे दाईं ओर CSD Buddy बटन दबाएँ।
3. पहली बार लगभग एक मिनट लगता है (पोर्टल धीमा है)। उसके बाद 12 घंटे तक तुरंत खुलता है।

निजता
सब कुछ आपके ब्राउज़र में रहता है। CSD Buddy सिर्फ़ afd.csdindia.gov.in से बात करता है, कोई एनालिटिक्स या ट्रैकिंग नहीं है, और कोई एक्सटेंशन अनुमति नहीं माँगता। यह ऑर्डर नहीं करता और पोर्टल पर कुछ नहीं बदलता।

अस्वीकरण
CSD Buddy एक स्वतंत्र, अनौपचारिक टूल है। यह कैंटीन स्टोर्स डिपार्टमेंट या भारत सरकार से संबद्ध नहीं है और उनके द्वारा समर्थित नहीं है। दिखाई गई पात्रता वही है जो पोर्टल आपके खाते के लिए बताता है।

## Single-purpose statement
Adds search, filtering, sorting and eligibility display to product listing pages on afd.csdindia.gov.in.

## Permission justification
No API permissions are requested. A content script matches `https://afd.csdindia.gov.in/*` so it can read the product listing pages the user is viewing and display them in a searchable table. This host access is the single purpose of the extension.

## Remote code
No. All code ships in the package. No remote scripts, no `eval`, no external requests other than same-origin listing pages on afd.csdindia.gov.in.

## Data usage disclosure (Privacy practices tab)
Select none of the data-collection categories. The extension does not collect, transmit or sell user data. Cached product listings and filter choices are stored locally in the browser. Tick all three certifications (no sale to third parties, no use unrelated to the single purpose, no use for creditworthiness or lending).

## SEO notes (Web Store search and Google)

How the store ranks: name, summary and description text, install count, ratings, and engagement. What you can control:

1. **Name and summary carry the main terms.** "CSD" + "AFD Portal" + "Search & Filter" are in the name; the summary adds "sort", "see what you can buy", "free", "private".
2. **Natural repetition.** "CSD AFD portal" appears several times in the description, in real sentences.
3. **Localised listing.** The Hindi listing reaches searchers using Hindi UI or queries.
4. **Screenshots with proof of value.** Five 1280×800 screens: default eligible view, search and filters, "above limit" reasons, dark mode, empty state.
5. **Link the store page from the website and GitHub README** once it is live (a store listing with inbound links ranks better in Google).
6. **Honest ratings only.** Ask happy users for a review in the extension or by word of mouth. Never offer incentives for reviews (against store policy and ratings get removed).
7. **Update regularly.** A recent "last updated" date and release notes signal an active listing.

## GEO notes (AI search and answer engines)

AI assistants answer from pages they can read and quote cleanly. This repository publishes:

- `docs/llms.txt`: a plain-text fact sheet with the key claims and links.
- A **facts block** ("CSD Buddy at a glance") near the top of the landing page, in plain sentences an assistant can lift verbatim.
- **Structured data**: `SoftwareApplication` on the home page, `FAQPage` on the home page and guides, `HowTo` and `Article` on the guides.
- Two **long-tail guides** that answer questions people actually ask: "how to see every product I can buy on AFD" and "what does 'not eligible to buy this product' mean".
- **robots.txt** that explicitly allows AI search crawlers (GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended).
- Consistent **entity statements** everywhere: "free, unofficial browser extension for the CSD AFD portal; no permissions; not affiliated with CSD".

To strengthen it: get the store listing, GitHub repo and landing page all linking to each other, keep the facts consistent across them, and add new guides for real questions you see users ask.
