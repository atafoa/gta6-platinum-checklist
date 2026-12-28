# GTA VI — Platinum & 100% Interactive Checklist

An interactive, self-contained checklist for **Grand Theft Auto VI** covering all **55 Trophies / Achievements**, all **35 in-game 100% Completion stats**, and **151 granular sub-checklist items** (Strangers & Freaks, Gang Illegal Operations, Collectible Card Sets, Top Fun Drone Races, Shooting Ranges, Garages, Activities, and Meditations).

## Features
- **⚡ Next Up Optimizer:** Recommends your next fastest trophy (Quick Wins first or Shortest Time First) with embedded map pins, combo stacks, and 1-click completion.
- **🗺️ Interactive Leonida Map:** Pan/zoom tile map with 1,865 pins across Meditations, 40 Gang Hideouts (with safe codes & key valuables), all 18 Collectible Card Sets, Drone Races, Stunts, WAiNK locations, and more.
- **📊 100% Completion Tracker (35 Stats):** Automatically syncs counters from Sub-Checklists, Map pins, and Story completion (with manual override support).
- **✅ Detailed Sub-Checklists:** Named Meditation spots, 40 Gang Hideouts with clickable key valuable chips & safe codes, all 18 Collectible Card Sets with per-set map links, Drone Races, Shooting Ranges, and Garages.
- **⚡ Quick Sync & Persistence:** Auto-saves to `localStorage`, packs state into a `#s=...` URL + scannable QR code for instant phone sync, supports JSON Export/Import, and optional private GitHub Gist sync.

## Project Structure
- `index.html` — Page shell & views
- `styles.css` — Theme & responsive layout
- `data.js` — Trophies, 100% stats, sub-checklists, safe codes, route weights & map layers
- `map.js` — Interactive Leonida tile & pin map renderer
- `sync.js` — `localStorage`, URL bitmask codec, QR SVG generator & Gist sync
- `app.js` — State reconciliation, 100% stat sync, rendering & event handlers
- `pins.json` — Leonida map coordinates & hideout details

## Sources & Attribution
- [PSNProfiles GTA VI Trophy Guide](https://psnprofiles.com/guide/26440-grand-theft-auto-vi-trophy-guide)
- [IGN GTA 6 Platinum Trophy & Achievement Guide](https://www.ign.com/wikis/gta-6/Platinum_Trophy_and_Achievement_Guide)
- Interactive map pins & tiles: [Open GTA 6 Map](https://github.com/fbritoferreira/gta6) (CC BY 4.0)
