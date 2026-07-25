# TheGrove.com — Demo Build

Interactive tent-finder for tailgating in the Grove at Oxford. Mobile-first, dependency-free
static site (plain HTML/CSS/JS + Leaflet from CDN) — no Node or build step required.

## Run it

From the parent folder ("Derrick Ole MIss project"):

```bash
/usr/bin/python3 -m http.server 8347 --directory thegrove
```

Then open http://localhost:8347

(Any static file server works. Opening index.html directly from Finder mostly works too,
but geolocation and clipboard features need http.)

## What's in the demo

| Page | What it does |
|---|---|
| `index.html` | Monetized landing: hero search, game countdown, featured (Prime/Featured) tents, how-it-works, scholarship banner, sponsor slots |
| `map.html` | The core experience — full-screen Leaflet map of the Grove with 30 seeded tents, search filter, game selector, tap-a-pin tent card, and "Take me there" live walking guidance (straight-line + distance/bearing, Google Maps fallback) |
| `tents.html` | Searchable directory with tier filter (Prime listings sort first) |
| `tent.html?t=slug` | Public tent page: mini-map, QR code, shareable link |
| `claim.html` | Owner self-registration: form + tap-the-map pin drop; also handles editing via `?edit=slug` |
| `dashboard.html` | "My Tent" — manage/edit/remove tents you've claimed |
| `scholarship.html` | The scholarship fund story + goal meter |
| `about.html` | The vision/pitch page (Neshoba County Fair analogy, stats) |

## How data works in the demo

- 30 seed tents live in `assets/app.js` (`SEED_TENTS`).
- Tents claimed through the site are stored in the visitor's browser `localStorage` —
  perfect for demoing the full flow, but each browser only sees its own claimed tents.
- The production build replaces this with a real backend (see roadmap).

## Overhead / drone view

- The map defaults to a real overhead aerial view (Esri World Imagery satellite tiles),
  with a toggle to the street map (bottom-left control).
- Each tent renders a white canopy footprint (edged gold/red/navy by tier) so the Grove
  reads like a drone shot of tent city; tapping a canopy or pin shows the tent's name.
- **Drop-in drone shot:** when a licensed, university-approved drone photo exists, save it
  as `assets/grove-aerial.jpg` and it is automatically overlaid on the Grove outline as
  the overhead view — no code changes needed. (It should be a straight-down shot cropped
  to the Grove's bounds; we'll georeference precisely when we have it.)

## Sample data disclaimers

- The game schedule in `assets/app.js` (`GAMES`) is the real 2026 home slate (7 games,
  per the official Dec 2025 announcement); kickoff times are TBA and use an 11am CT placeholder.
- Tent names/hosts are fictional except The Hotty Toddy Tent (Derrick's, used with his knowledge).
- Grove coordinates are anchored to OpenStreetMap's Grove location (~34.3653, -89.5339);
  plot-level accuracy comes later with real layout data.

## Roadmap (per the project plan)

1. Real backend (accounts, tent database, per-game pins) — the Next.js/Prisma spec is in
   `../website-build-prompt.md`.
2. Stripe payments for Featured/Prime tiers (currently "coming soon" interest tiers).
3. PWA wrapper (installable app), then GPS turn-by-turn.
4. Aerial imagery pending university drone-restriction approvals.
5. Sister sites: walkofchampions.com, the Circle.

## Legal note

Footer carries a "not affiliated with the University of Mississippi" disclaimer, and the
branding avoids university trademarks. Recommend a licensing review before public launch.
