# PokéAtlas: FireRed, LeafGreen & Emerald

One site for playing the Gen 3 GBA games: an interactive map, a walkthrough, a Pokédex, a team builder and a type chart, with a switch between **Pokémon FireRed & LeafGreen** (Kanto + Sevii Islands) and **Pokémon Emerald** (Hoenn).

Live: https://deadpixel3.github.io/pokeatlas/

## Features

**Map**
- Pixel-accurate maps rendered from the games' own tilesets, with every overworld NPC, trainer and item sprite drawn in.
- Kanto, Sevii and all FireRed/LeafGreen dungeons. All of Hoenn with every building, cave and island, plus an underwater layer.
- Every interior and dungeon sits right next to the door you enter it from, with a dashed connector line back to the entrance (`scripts/layout_insets.py` for FRLG, the placement step in `build_emerald_data.py` for Emerald).
- Large maps are served as WebP tile pyramids, so they stay fast on phones and iPads. Pinch-zoom and touch work, and you can long-press a marker to mark it found.
- Markers cover items, TMs/HMs, hidden items, trainers, Gym Leaders and bosses, gift and static Pokémon, shops (with full inventories), tutors and entrances.
- Clicking an entrance takes you to the floor or interior behind it.
- Trainer cards show the full team (levels, moves, held items), starter-dependent rival teams and rematches.
- Every Pokémon shows **what it is weak to**: wild encounters, trainer teams, gifts and statics.
- Wild encounter tables per area, with the FR/LG version toggle.
- Progress checklist saved in your browser, with export, import and reset.

**Walkthrough**
- Chapter by chapter through the main story and the postgame.
- Each chapter has a suggested level, its boss teams, counters you can actually catch by that point, new wild Pokémon, items, gifts, shops and trainers.
- Areas link straight to the map.

**Pokédex**
- Stats, abilities, type defenses, where to find each Pokémon in this game, evolution chain, and level-up, TM/HM, tutor and egg moves.

**Team builder**
- Six slots per game, with defensive and offensive coverage.
- Teammate suggestions limited to what is available by a given chapter.
- Boss matchups with counters.

**Type chart**
- Gen 3 chart read from each game, plus a dual-type calculator.

Everything is static and works offline. Open `index.html` directly, or serve the folder.

## Running locally
```bash
python3 -m http.server 8080
```
Then open http://localhost:8080.

## Regenerating data

Setup (one time):
```bash
python3 -m venv .venv && .venv/bin/pip install numpy pillow
```

FireRed & LeafGreen comes from the [pret/pokefirered](https://github.com/pret/pokefirered) decomp, cloned into `.repo/pokefirered`:
```bash
python3 scripts/build_map_data.py      # maps, markers, encounters -> assets/data/map_data.json
python3 -I scripts/build_frlg_dex.py   # Pokédex -> assets/data/frlg/dex.js
```

Emerald is read from a clean Pokémon Emerald (USA) ROM, using the [pret/pokeemerald](https://github.com/pret/pokeemerald) decomp in `.repo/pokeemerald` for constant and map names:
```bash
.venv/bin/python scripts/emerald/build_emerald_data.py "/path/to/Pokemon - Emerald Version (USA).gba"
```

Then wrap the data and cut the map tiles:
```bash
.venv/bin/python scripts/finalize_data.py
```

The walkthroughs are hand-written in `assets/data/<game>/guide.js`.

After changing JS or CSS, bump the `?v=` number in `index.html` so browsers fetch the new files.

## Layout
```
index.html, styles.css, js/        site (Leaflet map, views, routing)
assets/data/<game>/{map,dex,guide}.js
assets/tiles/<game>/<layer>/<z>/   map tile pyramids
assets/maps/                       full map images (small layers and fallback)
assets/sprites/                    Pokémon, item, trainer and overworld sprites
scripts/                           data builders
```
