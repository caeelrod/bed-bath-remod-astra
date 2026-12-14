# Astra · A primary suite for 2027

![Warm light across olive walls, linen and a low wooden bed](public/images/bed.webp)

Start in the bedroom. Switch to **Night**, hide the details and use the arrow keys to walk through the suite. In the bath, switch from **Moss** to **Sea glass**. Keep the same lighting for a moment and see which glaze you prefer against the walnut.

| Moss | Sea glass |
| --- | --- |
| ![Green tile above a single walnut vanity](public/images/bath.webp) | ![The same vanity against pale blue-green tile](public/images/bath-light.webp) |
| ![Dark green walk-in shower](public/images/shower.webp) | ![Pale blue-green walk-in shower](public/images/shower-light.webp) |

## Open the design book

Use Node 22.12+ or 24 and npm.

```sh
npm ci
npm run dev
```

For a portable copy, run `npm run standalone` and open **dist/Astra.html** in a modern browser. The single file includes the images, fonts and 3D viewer. For a static server, `npm run build` generates the split build in `dist/`. The 3D code loads only on demand in the web version. The 2D drawings work without WebGL.

- **Room tour** covers the bedroom, bathroom, walk-in shower, closet and entry. Select a plus sign to learn about a detail. Swipe, use the arrow keys or select a thumbnail to change rooms.
- **Floor plans** compares the existing shell with four proposals. Download each drawing as SVG or orbit the cutaway model. The entry is a separate study until its openings are measured.
- **Materials** collects finishes to test against the pieces already on hand.
- **Budget** lets you replace allowances, adjust the reserve and record payments. Select a plan to see the resulting scope. Prices for shared items carry over. A blank estimate restores its allowance. A zero removes its cost.
- **Timeline** covers preconstruction and a proposed five-week period away from the suite. Confirm lead times, inspections and cure times before setting dates.
- **Saved** holds favorite ideas and decision notes. Download a Markdown snapshot of the current selection, active budget and checklist. Each browser and origin has its own storage. File storage behavior varies by browser. Export a copy before switching devices or clearing browser data. The export is for reading, with no import or cloud sync.

## What to test first

The starting proposal **A+** separates two decisions. It rebuilds the shower in its existing footprint and keeps the overhead storage. Compare bids for the shower and safe loft access before deciding whether to extend the vault.

| Study | Main trade-off | Illustrative total with 20% reserve |
| --- | --- | ---: |
| A · Refresh | Keep the shower finish if the assembly passes review | $18,480 |
| A+ · New tile, keep the loft | A new shower and walk-in closet with revised loft access | $26,340 |
| B · Open the vault | Trade the loft for ceiling volume | $27,540 |
| C · Room for a tub | Give up the walk-in closet and resolve a furniture clash | $38,520 |

Entry work adds a provisional $1,320 including reserve. These are editable scenarios. Get comparable trade quotes before committing funds. See the [field brief](FIELD-BRIEF.md) for measurements, conflicts and bid questions.

| Closet | Entry | Evening |
| --- | --- | --- |
| ![Wood closet with double hanging](public/images/closet.webp) | ![Sliding door and laundry junction](public/images/entry.webp) | ![Reading lights at night](public/images/bed-night.webp) |

## Design record

- [Geometry, scenarios, costs and schedule](src/model.js) drive both plan views and the budget. Measurements are in inches.
- [Room notes and finishes](src/rooms.js) describe the concept imagery. These original AI studies explore atmosphere. Window placement, ceiling shape, furniture proportions, hardware and sightlines can differ from the schematics. The cutaway uses symbolic heights. There is no surveyed roof model.
- Photos, names, location, survey originals and private notes are excluded. The app makes no analytics calls and has no backend. Keep personal records and any exported notes outside this public repository.
- [Third-party notices](public/NOTICES.txt) cover bundled software and fonts.

## Verification

```sh
npm test
npm run standalone
npx playwright install chromium
npm run test:browser
```

Alternatively set `CHROMIUM_PATH` to an installed Chromium executable. The browser suite covers the tour, tile variants, download contents, cost edits, checklist persistence, responsive widths and standalone rendering with the network disabled.
