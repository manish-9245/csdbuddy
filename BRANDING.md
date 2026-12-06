# CSD Buddy brand guide

## The idea

A buddy who already read the whole catalogue and tells you what you can buy. Helpful, quick, a little cheeky, never official. The product removes a chore (paging and hovering), so the brand should feel like relief.

**Name:** CSD Buddy ("Buddy" on second reference).
**Tagline:** Find what you can actually buy.
**Short line:** Search, filter and sort the CSD AFD portal.
**Always include where space allows:** Unofficial. Not affiliated with CSD or the Government of India.

## The mascot: Tagi

Tagi is a price tag with a tick for a smile. The tick is the point: it means "you can buy this".

| Mood | When | What Tagi does |
|---|---|---|
| Idle | Waiting | Blinks every few seconds. Eyes follow your cursor. |
| Busy | Reading the portal | Rocks side to side, eyes scan left and right. |
| Happy | Products found, or when clicked | Hops, redraws the tick, gives a tip. |
| Sad | A filter matches nothing | Tick becomes a frown, eyes look down, slumps slightly. |

Rules:

- Tagi reacts, it never nags. No pop-ups, no sounds, no unsolicited speech beyond one short line in the header.
- All motion stops under the system "reduce motion" setting.
- Speak in one short sentence, first person optional, no emoji.

Voice samples: "Reading page 6 of 20…" · "Found 229 products, 103 you can buy!" · "Nothing matches. Try loosening a filter." · "Press / to jump to search."

## Logo

`logo.svg` is the master: a rounded-square teal tile holding the white tag, two eyes, an amber tick and a small amber spark.

- **Minimum size:** 16 px (the eyes read as two dots; the tick carries the meaning).
- **Clear space:** at least a quarter of the tile width on every side.
- **Do:** use the tile on any background. Use the white-on-teal lockup `CSD Buddy` beside it for headers.
- **Don't:** recolour the tick, remove the eyes, rotate the tile, add outlines or shadows to the tag, or place the tile inside another container.
- **Do not imitate any government emblem.** No tricolour, no Ashoka chakra, no seals, no "official" wording.

## Colour

| Role | Light | Dark | Use |
|---|---|---|---|
| Ink | `#14302d` | `#e4f1ef` | Text |
| Brand teal | `#0f766e` | `#2dd4bf` | Selection, primary actions, links |
| Deep teal | `#0b4f4a` | n/a | Header bar, logo shade |
| Mint | `#14b8a6` | `#14b8a6` | Logo gradient start |
| Amber | `#f59e0b` | `#f59e0b` | The tick. Reserved. |
| Spark amber | `#fbbf24` | `#fbbf24` | Spark dot, progress bar |
| Success | `#0a6b2d` on `#e1f5e8` | `#6ee79a` on `#12301f` | "You can buy" |
| Caution | `#a8231a` on `#fcebe9` | `#ff9b92` on `#3a1a19` | "Not eligible" |

Amber is a signature, not a decoration: use it for the tick, the spark, the progress bar and search-match highlights, nowhere else. Teal carries everything interactive.

## Type

System UI stack (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`). It is fast, familiar to anyone on any device, and keeps the tool out of the way. Headings are bold with slightly tight tracking; prices use tabular numerals so columns line up.

## Voice

- **Plain.** "Can buy", "Above your limit", not "Eligible beneficiary status".
- **Specific.** Say the number: "103 of 229 products".
- **Calm and warm.** Tagi can be cheeky; error text never blames the user: "Nothing matches. Loosen a filter or clear them all."
- **Honest about limits.** If pages fail to load, say how many and how to retry.

## Where to use what

| Place | Asset |
|---|---|
| Browser toolbar / store | `icons/*.png` |
| Favicon | `docs/assets/favicon.svg`, `apple-touch-icon.png` |
| Link previews (social) | `docs/assets/og.png` (1200×630) |
| In the extension | Animated Tagi (header and floating button) |
