#!/usr/bin/env python3
"""Build the Pokémon Emerald map + Pokédex data and sprites directly from a ROM.

Usage:
    .venv/bin/python scripts/emerald/build_emerald_data.py path/to/rom.gba

Needs numpy + Pillow (see README) and the pret/pokeemerald decomp checked out at
.repo/pokeemerald (used only for map/constant names and region-map sections).
"""

import json
import re
import sys
import time
from collections import deque, defaultdict
from pathlib import Path

import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
from rom import Rom, DECOMP, ROOT, palette_from_bytes  # noqa: E402
import names as N  # noqa: E402
import tables as T  # noqa: E402
import maps as M  # noqa: E402

GAME_ID = "emerald"
OUT_DATA = ROOT / "assets" / "data" / GAME_ID
OUT_MAPS = ROOT / "assets" / "maps" / GAME_ID
OUT_SPR = ROOT / "assets" / "sprites" / GAME_ID
OUT_SHARED = ROOT / "assets" / "sprites"
SPR = f"assets/sprites/{GAME_ID}/"


def slug(name):
    return re.sub(r"[^a-z0-9]", "", name.lower().replace("é", "e"))

MAP_TYPE_OUTDOOR = {1, 2, 3, 6}
MAP_TYPE_UNDERWATER = 5
EXCLUDE_RE = re.compile(r"^(Unused|ContestHall|SecretBase|TradeCenter|RecordCorner|BattleColosseum|UnionRoom|"
                        r"SingleBattleColosseum|LinkContest|InsideOfTruck|BattlePyramidSquare|BattleFrontier_BattleTowerMultiPartnerRoom|"
                        r"BattleFrontier_BattleTowerMultiCorridor|BattleFrontier_BattleTowerBattleRoom|BattleFrontier_BattleTowerElevator|"
                        r"BattleFrontier_BattleArenaBattleRoom|BattleFrontier_BattleDomeBattleRoom|BattleFrontier_BattleDomePreBattleRoom|"
                        r"BattleFrontier_BattleFactoryBattleRoom|BattleFrontier_BattleFactoryPreBattleRoom|BattleFrontier_BattlePalaceBattleRoom|"
                        r"BattleFrontier_BattlePalaceCorridor|BattleFrontier_BattlePikeRoom|BattleFrontier_BattlePikeCorridor|"
                        r"BattleFrontier_BattlePikeThreePathRoom|BattleFrontier_BattleTowerMultiBattleRoom|BattleFrontier_BattleArenaCorridor|"
                        r"BattleFrontier_BattleDomeCorridor|BattlePyramid|BattleFrontier_BattlePyramid(Top|Floor)|TrainerHill_(\dF|Roof|Elevator)|"
                        r"Route110_TrickHousePuzzle[2-8]|MossdeepCity_SpaceCenter_2F_Unused|NavelRock_(Down|Up)\d\d|"
                        r"NavelRock_Fork|NavelRock_Harbor_?|DesertUnderpass_?$)")

BOSS_RE = re.compile(r"^TRAINER_(ROXANNE|BRAWLY|WATTSON|FLANNERY|NORMAN|WINONA|TATE_AND_LIZA|JUAN|SIDNEY|PHOEBE|GLACIA|"
                     r"DRAKE|WALLACE|STEVEN|BRENDAN|MAY|WALLY|ARCHIE|MAXIE|MATT|SHELLY|TABITHA|COURTNEY)(_|$)")
RIVAL_RE = re.compile(r"^TRAINER_(BRENDAN|MAY)_\w*?(TREECKO|TORCHIC|MUDKIP)$")
GYM_LEADERS = ["ROXANNE", "BRAWLY", "WATTSON", "FLANNERY", "NORMAN", "WINONA", "TATE_AND_LIZA", "JUAN"]

MOVE_TUTOR_SPECIAL = "ChooseMonForMoveTutor"


def log(*a):
    print(*a, flush=True)


# ---------------------------------------------------------------------------
# Decomp constants
# ---------------------------------------------------------------------------

def load_constants():
    trainers = {}
    for line in open(DECOMP / "include" / "constants" / "opponents.h"):
        m = re.match(r"#define (TRAINER_\w+)\s+(\d+)", line)
        if m:
            trainers[int(m.group(2))] = m.group(1)
    specials = []
    for line in open(DECOMP / "data" / "specials.inc"):
        m = re.match(r"\s*def_special (\w+)", line)
        if m:
            specials.append(m.group(1))
    mapsecs = json.load(open(DECOMP / "src" / "data" / "region_map" / "region_map_sections.json"))["map_sections"]
    gfx = {}
    for line in open(DECOMP / "include" / "constants" / "event_objects.h"):
        m = re.match(r"#define (OBJ_EVENT_GFX_\w+)\s+(\d+)", line)
        if m:
            gfx[int(m.group(2))] = m.group(1)
    tutor_moves = []
    return trainers, specials, mapsecs, gfx


# ---------------------------------------------------------------------------
# Sprite extraction
# ---------------------------------------------------------------------------

def save_rgba(arr, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(arr).save(path, optimize=True)


def crop_alpha(arr):
    a = arr[..., 3]
    ys, xs = np.nonzero(a)
    if len(xs) == 0:
        return arr
    return arr[ys.min():ys.max() + 1, xs.min():xs.max() + 1]


def find_sprite_table(rom, count, size_val, near, tag_offset=0):
    """CompressedSpriteSheet tables: {ptr, u16 size, u16 tag==index}."""
    cands = []
    first = rom.findall(bytes([size_val & 0xFF, size_val >> 8, 0, 0]), 4)
    for c in first:
        o = c - 4
        if o < 0:
            continue
        ok = True
        for k in range(min(count, 40)):
            e = o + 8 * k
            if rom.ptr(e) is None or rom.u16(e + 4) != size_val or rom.u16(e + 6) != k + tag_offset:
                ok = False
                break
        if ok:
            cands.append(o)
    if not cands:
        raise RuntimeError("sprite table not found")
    return min(cands, key=lambda c: abs(c - near))


def find_pal_table(rom, count, near, tag0=0):
    cands = []
    for c in rom.findall(bytes([tag0 & 0xFF, tag0 >> 8, 0, 0, ]), 4):
        o = c - 4
        ok = True
        for k in range(min(count, 40)):
            e = o + 8 * k
            p = rom.ptr(e)
            if p is None or rom.b[p] != 0x10 or rom.u16(e + 4) != k + tag0 or rom.u16(e + 6) != 0:
                ok = False
                break
        if ok:
            cands.append(o)
    if not cands:
        raise RuntimeError("palette table not found")
    return min(cands, key=lambda c: abs(c - near))


def extract_sprites(rom, species, trainers_used_pics):
    log("Extracting sprites...")
    # Pokémon front sprites (64x64)
    front = find_sprite_table(rom, 412, 0x800, 0x30A18C)
    pals = find_pal_table(rom, 412, 0x303678)
    for p in species:
        s = p["id"]
        gp = rom.ptr(front + 8 * s)
        pp = rom.ptr(pals + 8 * s)
        data = rom.lz77(gp)
        pal = palette_from_bytes(rom.lz77(pp))
        img = M.indexed_4bpp_to_rgba(data, 64, 64, pal)
        save_rgba(img, OUT_SHARED / "pokemon" / "front" / f"{p['nat']}.png")
    # Pokémon menu icons (32x32, frame 0)
    icon_tbl = None
    for o in range(0x500000, rom.n - 2000, 4):
        # 440 pointers followed by 440 u8 palette indices (0..5)
        if rom.ptr(o) is None or rom.ptr(o + 4) is None:
            continue
        idx = rom.b[o + 1760:o + 1760 + 440]
        if len(idx) == 440 and max(idx) <= 5 and all(rom.ptr(o + 4 * k) is not None for k in range(0, 440, 37)) \
                and idx[1:4] == bytes([1, 1, 1]):
            icon_tbl = o
            break
    pidx = icon_tbl + 1760
    ptab = pidx + 440
    while rom.ptr(ptab) is None:
        ptab += 1
    icon_pals = [palette_from_bytes(rom.b[rom.ptr(ptab + 8 * k):rom.ptr(ptab + 8 * k) + 32]) for k in range(6)]
    for p in species:
        s = p["id"]
        gp = rom.ptr(icon_tbl + 4 * s)
        img = M.indexed_4bpp_to_rgba(rom.b[gp:gp + 512], 32, 32, icon_pals[rom.b[pidx + s]])
        save_rgba(img, OUT_SHARED / "pokemon" / "icons" / f"{p['nat']}.png")
    # Trainer front pics (only the ones referenced by trainers on the map)
    tfront = find_sprite_table(rom, 93, 0x800, 0x305654)
    tpals = find_pal_table(rom, 93, 0x30593C)
    for pic in sorted(trainers_used_pics):
        gp = rom.ptr(tfront + 8 * pic)
        pp = rom.ptr(tpals + 8 * pic)
        if gp is None or pp is None:
            continue
        img = M.indexed_4bpp_to_rgba(rom.lz77(gp), 64, 64, palette_from_bytes(rom.lz77(pp)))
        save_rgba(img, OUT_SPR / "trainers" / f"{pic}.png")


def extract_item_icons(rom, items):
    log("Extracting item icons...")
    tbl = None
    for o in range(0x500000, rom.n - 8 * 380, 4):
        ok = True
        for k in (1, 2, 3, 50, 120, 200, 300, 370):
            a, b = rom.ptr(o + 8 * k), rom.ptr(o + 8 * k + 4)
            if a is None or b is None or rom.b[a] != 0x10 or rom.b[b] != 0x10 or rom.u16(b + 1) != 0x20:
                ok = False
                break
        if ok:
            tbl = o
            break
    if tbl is None:
        log("  item icon table not found")
        return
    for it in items:
        a, b = rom.ptr(tbl + 8 * it["id"]), rom.ptr(tbl + 8 * it["id"] + 4)
        try:
            data = rom.lz77(a)
            pal = palette_from_bytes(rom.lz77(b))
        except Exception:
            continue
        img = M.indexed_4bpp_to_rgba(data, 24, 24, pal)
        if it["name"] and it["name"] != "????????":
            save_rgba(img, OUT_SHARED / "items" / f"{slug(it['name'])}.png")


# ---------------------------------------------------------------------------
# Layout helpers
# ---------------------------------------------------------------------------

def bfs_cardinal(start, maps, allowed):
    """Return {map_key: (x, y)} in metatile units for maps reachable via cardinal connections."""
    pos = {start: (0, 0)}
    q = deque([start])
    while q:
        k = q.popleft()
        m = maps[k]
        x, y = pos[k]
        for c in m["connections"]:
            if c["dir"] not in ("up", "down", "left", "right"):
                continue
            nk = (c["group"], c["num"])
            if nk not in maps or nk in pos or nk not in allowed:
                continue
            n = maps[nk]
            if c["dir"] == "up":
                p = (x + c["offset"], y - n["h"])
            elif c["dir"] == "down":
                p = (x + c["offset"], y + m["h"])
            elif c["dir"] == "left":
                p = (x - n["w"], y + c["offset"])
            else:
                p = (x + m["w"], y + c["offset"])
            pos[nk] = p
            q.append(nk)
    return pos


def normalize(pos, maps, pad=2):
    minx = min(x for x, y in pos.values())
    miny = min(y for x, y in pos.values())
    pos = {k: (x - minx + pad, y - miny + pad) for k, (x, y) in pos.items()}
    w = max(x + maps[k]["w"] for k, (x, y) in pos.items()) + pad
    h = max(y + maps[k]["h"] for k, (x, y) in pos.items()) + pad
    return pos, w, h


def shelf_pack(items, max_w, gap=3):
    """items: list of (key, w, h) -> {key: (x,y)}, total w, h (metatile units)."""
    out = {}
    x = y = 0
    row_h = 0
    W = 0
    for key, w, h in items:
        if x > 0 and x + w > max_w:
            x = 0
            y += row_h + gap
            row_h = 0
        out[key] = (x, y)
        x += w + gap
        row_h = max(row_h, h)
        W = max(W, x)
    return out, W, y + row_h


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    t0 = time.time()
    rom = Rom(sys.argv[1])
    trainer_consts, specials, mapsecs, gfx_consts = load_constants()
    tbl = T.locate(rom)
    log("Tables:", {k: hex(v) for k, v in tbl.items()})
    sp_names, mv_names, ab_names, class_names = T.read_names(rom, tbl)
    items = T.read_items(rom, tbl)
    moves = T.read_moves(rom, tbl, mv_names)
    species, tms = T.read_species(rom, tbl, sp_names, mv_names, ab_names, items)
    species_by_id = {p["id"]: p for p in species}
    type_chart = T.read_type_chart(rom, tbl)
    trainers = T.read_trainers(rom, tbl, sp_names, mv_names, items, class_names, species_by_id)
    wild = T.read_wild(rom, tbl, sp_names)
    tutor_moves = [mv_names[rom.u16(tbl["tutorMoves"] + 2 * i)] for i in range(30)]
    log(f"species={len(species)} moves={len(moves)} trainers={len(trainers)} wild={len(wild)}")

    # ---------------- maps -----------------
    groups = M.decomp_map_groups()
    mg = M.locate_map_groups(rom, [len(g) for g in groups])
    maps = {}
    for gi, g in enumerate(groups):
        gp = rom.ptr(mg + 4 * gi)
        for mi, name in enumerate(g):
            hp = rom.ptr(gp + 4 * mi)
            h = M.read_header(rom, hp)
            mj = json.load(open(DECOMP / "data" / "maps" / name / "map.json"))
            lay = M.read_layout(rom, h["layout"])
            maps[(gi, mi)] = {
                "key": (gi, mi), "name": name, "const": mj["id"], "pretty": N.pretty_map_name(name),
                "w": lay["w"], "h": lay["h"], "layout": lay, "header": h,
                "type": h["mapType"], "mapsec": h["mapsec"],
                "connections": M.read_connections(rom, h["connections"]),
                "events": M.read_events(rom, h["events"]),
                "scripts": M.map_script_entries(rom, h["scripts"]),
            }
    by_const = {m["const"]: m for m in maps.values()}
    log(f"maps={len(maps)}")

    # Feebas is not in gWildMonHeaders: CheckFeebas() in src/wild_encounter.c gives a 50%
    # encounter chance at Lv. 20-25 with any rod on 6 secret fishing tiles on Route 119.
    # Keep normal rod tables identical to the decomp (summing to 100%) and store Feebas separately.
    r119_key = by_const["MAP_ROUTE119"]["key"]
    if r119_key in wild:
        wild[r119_key]["special_fishing"] = [{
            "species": "Feebas", "min": 20, "max": 25, "rate": 50, "special": True,
            "note": "Feebas: only on 6 random water tiles, 50% on any rod, Lv. 20–25",
        }]

    def mapsec_name(i):
        if i < len(mapsecs):
            return N.title(mapsecs[i]["name"]).replace("Pokémon", "Pokémon")
        return "?"

    # ---- classify / place maps into layers
    excluded = {k for k, m in maps.items() if EXCLUDE_RE.match(m["name"])}
    outdoor = {k for k, m in maps.items() if m["type"] in MAP_TYPE_OUTDOOR and k not in excluded}
    underwater = {k for k, m in maps.items() if m["type"] == MAP_TYPE_UNDERWATER and k not in excluded}
    start = by_const["MAP_LITTLEROOT_TOWN"]["key"]
    allowed_cardinal = set(maps) - underwater - excluded
    main_pos = bfs_cardinal(start, maps, allowed_cardinal)
    placed = set(main_pos)
    # ---- placement units: main region, other outdoor components, interior/dungeon warp groups
    units = []  # {"maps": {key: (x, y) rel metatiles}, "w", "h", "kind"}

    def add_unit(rel, kind):
        rel, w, h = normalize(rel, maps, pad=0)
        units.append({"maps": rel, "w": w, "h": h, "kind": kind})

    add_unit(main_pos, "main")
    for k in sorted(outdoor - placed):
        if k in placed:
            continue
        comp = bfs_cardinal(k, maps, allowed_cardinal)
        comp = {kk: v for kk, v in comp.items() if kk not in placed}
        placed |= set(comp)
        add_unit(comp, "outdoor")

    remaining = set(maps) - placed - underwater - excluded
    adj = defaultdict(set)
    for k in remaining:
        m = maps[k]
        for w in m["events"]["warps"]:
            t = (w["group"], w["num"])
            if t in remaining and t != k:
                adj[k].add(t)
                adj[t].add(k)
        for c in m["connections"]:
            t = (c["group"], c["num"])
            if t in remaining and c["dir"] in ("up", "down", "left", "right"):
                adj[k].add(t)
                adj[t].add(k)
    seen = set()
    for k in sorted(remaining):
        if k in seen:
            continue
        comp = []
        q = deque([k])
        seen.add(k)
        while q:
            x = q.popleft()
            comp.append(x)
            for y in sorted(adj[x]):
                if y not in seen:
                    seen.add(y)
                    q.append(y)
        comp.sort(key=lambda kk: maps[kk]["name"])
        maxw = max(40, int((sum(maps[kk]["w"] * maps[kk]["h"] for kk in comp) ** 0.5) * 1.6))
        inner, cw, ch = shelf_pack([(kk, maps[kk]["w"], maps[kk]["h"]) for kk in comp], max_w=maxw, gap=2)
        units.append({"maps": inner, "w": cw, "h": ch, "kind": "inset"})
    unit_of = {}
    for ui, u in enumerate(units):
        for kk in u["maps"]:
            unit_of[kk] = ui

    # links between units: warps (with tile positions) and dive/emerge (map centres)
    links = defaultdict(list)  # unit -> [(other_key, (ox, oy) tile in other, my_key, (mx, my) tile in mine)]
    for k, m in maps.items():
        if k not in unit_of:
            continue
        for w in m["events"]["warps"]:
            t = (w["group"], w["num"])
            if t not in unit_of or unit_of[t] == unit_of[k]:
                continue
            tw = maps[t]["events"]["warps"]
            tp = (tw[w["warpId"]]["x"], tw[w["warpId"]]["y"]) if w["warpId"] < len(tw) else (maps[t]["w"] // 2, maps[t]["h"] // 2)
            links[unit_of[t]].append((k, (w["x"], w["y"]), t, tp))
            links[unit_of[k]].append((t, tp, k, (w["x"], w["y"])))

    # region-map transform (fallback anchor for islands reached by boat / dive)
    def sec_center(sec):
        if sec < len(mapsecs) and "x" in mapsecs[sec]:
            ms = mapsecs[sec]
            return ms["x"] + ms["width"] / 2, ms["y"] + ms["height"] / 2
        return None

    MARGIN = 140
    GAP = 2
    mw, mh = units[0]["w"], units[0]["h"]
    CW, CH = mw + 2 * MARGIN, mh + 2 * MARGIN
    occ = np.zeros((CH, CW), dtype=np.int32)
    abs_unit = {}  # unit -> (X, Y) top-left in canvas metatiles

    def mark(ui, X, Y):
        abs_unit[ui] = (X, Y)
        for kk, (x, y) in units[ui]["maps"].items():
            m = maps[kk]
            occ[max(Y + y - GAP, 0):Y + y + m["h"] + GAP, max(X + x - GAP, 0):X + x + m["w"] + GAP] = 1

    mark(0, MARGIN, MARGIN)

    def abs_tile(key, tile):
        X, Y = abs_unit[unit_of[key]]
        x, y = units[unit_of[key]]["maps"][key]
        return X + x + tile[0], Y + y + tile[1]

    def place_near(ui, ax, ay):
        u = units[ui]
        w, h = u["w"], u["h"]
        integ = np.pad(occ, ((1, 0), (1, 0))).cumsum(0).cumsum(1)
        for R in (24, 48, 96, 192, 100000):
            x0, x1 = max(0, int(ax - w - R)), min(CW - w, int(ax + R))
            y0, y1 = max(0, int(ay - h - R)), min(CH - h, int(ay + R))
            if x1 < x0 or y1 < y0:
                continue
            X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1))
            s_ = integ[Y + h, X + w] - integ[Y, X + w] - integ[Y + h, X] + integ[Y, X]
            free = s_ == 0
            if not free.any():
                continue
            dx = np.maximum(np.maximum(X - ax, ax - (X + w)), 0)
            dy = np.maximum(np.maximum(Y - ay, ay - (Y + h)), 0)
            cost = np.hypot(dx, dy) + 0.08 * np.hypot(X + w / 2 - ax, Y + h / 2 - ay)
            cost[~free] = np.inf
            i = np.unravel_index(np.argmin(cost), cost.shape)
            mark(ui, int(X[i]), int(Y[i]))
            return True
        return False

    # place units in waves outward from the main region, biggest first within a wave
    unplaced = set(range(1, len(units)))
    anchor_of = {}
    while True:
        wave = []
        for ui in unplaced:
            cand = [(ok, ot, mk_, mt) for ok, ot, mk_, mt in links[ui] if unit_of[ok] in abs_unit]
            if cand:
                # prefer a link from the overworld (main / outdoor) over one from another inset
                cand.sort(key=lambda c: units[unit_of[c[0]]]["kind"] == "inset")
                wave.append((ui, cand[0]))
        if not wave:
            break
        wave.sort(key=lambda t: -(units[t[0]]["w"] * units[t[0]]["h"]))
        for ui, (ok, ot, mk_, mt) in wave:
            ax, ay = abs_tile(ok, ot)
            if place_near(ui, ax, ay):
                anchor_of[ui] = (ok, ot, mk_, mt)
                unplaced.discard(ui)
    # leftovers: anchor by region-map position (Sootopolis, event islands, ...)
    pts = []
    for kk, (x, y) in units[0]["maps"].items():
        c = sec_center(maps[kk]["mapsec"])
        if c:
            pts.append((c[0], c[1], MARGIN + x + maps[kk]["w"] / 2, MARGIN + y + maps[kk]["h"] / 2))
    P = np.array(pts)
    ax_fit = np.polyfit(P[:, 0], P[:, 2], 1)
    ay_fit = np.polyfit(P[:, 1], P[:, 3], 1)
    while unplaced:
        progressed = False
        for ui in sorted(unplaced, key=lambda u: -(units[u]["w"] * units[u]["h"])):
            secs = [sec_center(maps[kk]["mapsec"]) for kk in units[ui]["maps"]]
            secs = [c for c in secs if c]
            if secs:
                ax, ay = np.polyval(ax_fit, secs[0][0]), np.polyval(ay_fit, secs[0][1])
            else:
                ax, ay = MARGIN + mw, MARGIN + mh  # nothing known: bottom-right corner
            if place_near(ui, ax, ay):
                unplaced.discard(ui)
                progressed = True
        # newly placed units may anchor others again
        for ui in list(unplaced):
            cand = [(ok, ot, mk_, mt) for ok, ot, mk_, mt in links[ui] if unit_of[ok] in abs_unit]
            if cand and place_near(ui, *abs_tile(cand[0][0], cand[0][1])):
                anchor_of[ui] = cand[0]
                unplaced.discard(ui)
                progressed = True
        if not progressed:
            log("could not place units:", [list(units[u]["maps"])[:2] for u in unplaced])
            break

    # absolute positions, cropped to the used area
    overworld_pos = {}
    for ui, (X, Y) in abs_unit.items():
        for kk, (x, y) in units[ui]["maps"].items():
            overworld_pos[kk] = (X + x, Y + y)
    minx = min(x for x, y in overworld_pos.values()) - 4
    miny = min(y for x, y in overworld_pos.values()) - 4
    overworld_pos = {k: (x - minx, y - miny) for k, (x, y) in overworld_pos.items()}
    ow_w = max(x + maps[k]["w"] for k, (x, y) in overworld_pos.items()) + 4
    ow_h = max(y + maps[k]["h"] for k, (x, y) in overworld_pos.items()) + 4
    inset_keys = {k for k in overworld_pos if units[unit_of[k]]["kind"] != "main"}

    # connector lines (pixels): entrance in the parent area -> nearest point of the inset's box
    connectors = []
    for ui, (ok, ot, mk_, mt) in anchor_of.items():
        X, Y = abs_unit[ui]
        bx0, by0 = (X - minx) * 16, (Y - miny) * 16
        bx1, by1 = bx0 + units[ui]["w"] * 16, by0 + units[ui]["h"] * 16
        ox, oy = overworld_pos[ok]
        sx, sy = (ox + ot[0]) * 16 + 8, (oy + ot[1]) * 16 + 8
        tx, ty = min(max(sx, bx0), bx1), min(max(sy, by0), by1)
        dxm, dym = overworld_pos[mk_]
        connectors.append({"from": [sx, sy], "to": [tx, ty], "door": [(dxm + mt[0]) * 16 + 8, (dym + mt[1]) * 16 + 8],
                           "name": maps[mk_]["pretty"], "box": [bx0, by0, bx1 - bx0, by1 - by0]})
    log(f"placed {len(abs_unit)}/{len(units)} units, canvas {ow_w}x{ow_h} metatiles, {len(connectors)} connectors")

    # Underwater layer: align to surface positions via emerge connections
    uw_pos = {}
    for k in underwater:
        for c in maps[k]["connections"]:
            if c["dir"] == "emerge" and (c["group"], c["num"]) in overworld_pos:
                uw_pos[k] = overworld_pos[(c["group"], c["num"])]
                break
    # no emerge link: use the map that dives into it, or the map its warps lead to
    for k, m in maps.items():
        if k in overworld_pos:
            for c in m["connections"]:
                t = (c["group"], c["num"])
                if c["dir"] == "dive" and t in underwater and t not in uw_pos:
                    uw_pos[t] = overworld_pos[k]
    by_name = {m["name"]: k for k, m in maps.items()}
    for k in underwater:
        twin = by_name.get(maps[k]["name"].replace("Underwater_", "", 1))
        if k not in uw_pos and twin in overworld_pos:
            uw_pos[k] = overworld_pos[twin]
    for _ in range(3):  # underwater caves reached from other underwater maps: put them alongside
        for k in underwater:
            if k in uw_pos:
                continue
            for w in maps[k]["events"]["warps"]:
                t = (w["group"], w["num"])
                if t in uw_pos:
                    x, y = uw_pos[t]
                    uw_pos[k] = (min(x + maps[t]["w"] + 3, ow_w - maps[k]["w"]), max(0, min(y, ow_h - maps[k]["h"])))
                    break
    for k in underwater:
        if k in uw_pos:
            continue
        for w in maps[k]["events"]["warps"]:
            t = (w["group"], w["num"])
            if t in overworld_pos:
                x, y = overworld_pos[t]
                uw_pos[k] = (max(0, min(x, ow_w - maps[k]["w"])), max(0, min(y, ow_h - maps[k]["h"])))
                break
    changed = True
    while changed:
        changed = False
        for k in list(uw_pos):
            sub = bfs_cardinal(k, maps, underwater)
            bx, by = uw_pos[k]
            for kk, (x, y) in sub.items():
                if kk not in uw_pos:
                    uw_pos[kk] = (bx + x, by + y)
                    changed = True
    area_groups = {}

    # ---------------- rendering + layers -----------------
    cache = M.TilesetCache(rom)
    OUT_MAPS.mkdir(parents=True, exist_ok=True)

    # Object sprites
    gfx_tbl, gfx_count = M.locate_obj_gfx(rom)
    obj_pals = M.locate_obj_palettes(rom)
    obj_sprites = {}
    for gid in range(gfx_count):
        ip = rom.ptr(gfx_tbl + 4 * gid)
        try:
            spr = M.object_sprite(rom, ip, obj_pals)
        except Exception:
            spr = None
        if spr is not None:
            obj_sprites[gid] = spr
            save_rgba(crop_alpha(spr), OUT_SPR / "ow" / f"{gid}.png")
    log(f"object sprites: {len(obj_sprites)} of {gfx_count}")

    # pre-walk all scripts for every map (so we know what objects do)
    script_cache = {}

    def walk(p):
        if p is None:
            return None
        if p not in script_cache:
            script_cache[p] = M.walk_script(rom, p)
        return script_cache[p]

    layers = []
    markers = []
    quick_jumps = []
    map_location = {}  # map key -> (layer id, px x, px y)
    used_trainer_pics = set()
    trainer_marker_ids = {}

    def compose(layer_id, positions, w_mt, h_mt, bg=(15, 23, 42), frames=()):
        canvas = np.zeros((h_mt * 16, w_mt * 16, 3), dtype=np.uint8)
        canvas[:] = bg
        for k, (x, y) in positions.items():
            m = maps[k]
            img = M.render_layout(cache, m["layout"])
            canvas[y * 16:y * 16 + img.shape[0], x * 16:x * 16 + img.shape[1]] = img
            # bake visible object sprites (not hidden by default flags we can't know; draw all)
            for o in m["events"]["objects"]:
                spr = obj_sprites.get(o["gfx"])
                if spr is None or o["x"] < 0 or o["y"] < 0 or o["x"] >= m["w"] or o["y"] >= m["h"]:
                    continue
                sh, sw = spr.shape[:2]
                px = (x + o["x"]) * 16 + 8 - sw // 2
                py = (y + o["y"]) * 16 + 16 - sh
                x0, y0 = max(px, 0), max(py, 0)
                x1, y1 = min(px + sw, canvas.shape[1]), min(py + sh, canvas.shape[0])
                if x1 <= x0 or y1 <= y0:
                    continue
                sub = spr[y0 - py:y1 - py, x0 - px:x1 - px]
                mask = sub[..., 3] > 0
                canvas[y0:y1, x0:x1][mask] = sub[..., :3][mask]
            if k in frames:
                c = (100, 116, 139)
                X0, Y0, X1, Y1 = x * 16 - 2, y * 16 - 2, (x + m["w"]) * 16 + 1, (y + m["h"]) * 16 + 1
                X0, Y0 = max(X0, 0), max(Y0, 0)
                canvas[Y0:Y0 + 2, X0:X1] = c
                canvas[Y1 - 1:Y1 + 1, X0:X1] = c
                canvas[Y0:Y1, X0:X0 + 2] = c
                canvas[Y0:Y1, X1 - 1:X1 + 1] = c
            map_location[k] = (layer_id, x * 16, y * 16)
        path = OUT_MAPS / f"{layer_id}.png"
        Image.fromarray(canvas).save(path, optimize=True)
        return canvas.shape[1], canvas.shape[0]

    def zones_for(positions):
        zs = []
        for k, (x, y) in positions.items():
            m = maps[k]
            enc = wild.get(k)
            zs.append({"id": m["const"], "name": m["pretty"], "x": x * 16, "y": y * 16, "w": m["w"] * 16, "h": m["h"] * 16,
                       "hasEncounters": bool(enc), "encounters": {"E": enc} if enc else None})
        return zs

    log("Rendering overworld...")
    W, H = compose("hoenn", overworld_pos, ow_w, ow_h, frames=inset_keys)
    zs = zones_for(overworld_pos)
    for z in zs:
        if units[unit_of[by_const[z["id"]]["key"]]]["kind"] == "inset":
            z["inset"] = True
    layers.append({"id": "hoenn", "name": "Hoenn (everything)", "group": "Overworld", "image": f"assets/maps/{GAME_ID}/hoenn.png",
                   "width": W, "height": H, "zones": zs, "connectors": connectors})
    if uw_pos:
        log("Rendering underwater...")
        W2, H2 = compose("underwater", uw_pos, ow_w, ow_h, bg=(10, 18, 40))
        layers.append({"id": "underwater", "name": "Underwater (Dive)", "group": "Overworld",
                       "image": f"assets/maps/{GAME_ID}/underwater.png", "width": W2, "height": H2, "zones": zones_for(uw_pos)})

    # areas
    log(f"Rendering {len(area_groups)} interior/dungeon areas...")
    area_layer_meta = []
    for sec, comps_ in sorted(area_groups.items(), key=lambda kv: kv[0]):
        sname = mapsec_name(sec)
        # pack each component as a row of floors
        comp_boxes = []
        comp_inner = {}
        for ci, comp in enumerate(comps_):
            inner, cw, ch = shelf_pack([(kk, maps[kk]["w"], maps[kk]["h"]) for kk in comp], max_w=90, gap=3)
            comp_inner[ci] = inner
            comp_boxes.append((ci, cw, ch))
        comp_boxes.sort(key=lambda b: -b[2])
        outer, ow2, oh2 = shelf_pack(comp_boxes, max_w=max(110, max(b[1] for b in comp_boxes)), gap=5)
        positions = {}
        for ci, (bx, by) in outer.items():
            for kk, (x, y) in comp_inner[ci].items():
                positions[kk] = (x + bx + 3, y + by + 3)
        lw = ow2 + 6
        lh = oh2 + 6
        is_town = any(maps[kk]["type"] == 8 for kk in positions) and mapsecs[sec]["id"].endswith(("_TOWN", "_CITY")) if sec < len(mapsecs) else False
        lid = "area_" + (mapsecs[sec]["id"].replace("MAPSEC_", "").lower() if sec < len(mapsecs) else f"sec{sec}")
        Wl, Hl = compose(lid, positions, lw, lh, frames=True)
        group = "Town & City Interiors" if is_town else "Dungeons & Special Areas"
        layers.append({"id": lid, "name": sname + (" (Buildings)" if is_town else ""), "group": group,
                       "image": f"assets/maps/{GAME_ID}/{lid}.png", "width": Wl, "height": Hl, "zones": zones_for(positions),
                       "labels": True})

    # ---------------- markers -----------------
    log("Extracting markers...")
    found_items_seen = set()

    def item_cat(item_id):
        nm = items[item_id]["name"]
        return "tm" if re.match(r"^(TM|HM)\d\d$", nm) else "item"

    def item_title(item_id, qty=1):
        nm = items[item_id]["name"]
        if re.match(r"^(TM|HM)\d\d$", nm):
            nm = f"{nm} {tms.get(nm, '')}".strip()
        return nm + (f" ×{qty}" if qty and qty > 1 else "")

    def trainer_party_info(tid):
        tr = trainers[tid]
        const = trainer_consts.get(tid, "")
        used_trainer_pics.add(tr["pic"])
        info = {"trainerId": tid, "const": const, "party": tr["party"], "double": tr["double"], "pic": tr["pic"],
                "items": tr["items"]}
        # rematches: TRAINER_X_2.._5
        m = re.match(r"^(TRAINER_\w+?)_1$", const)
        if m:
            rem = []
            inv = {v: k for k, v in trainer_consts.items()}
            for n in range(2, 6):
                rid = inv.get(f"{m.group(1)}_{n}")
                if rid is not None and trainers[rid]["party"]:
                    rem.append({"label": f"Rematch {n - 1}", "party": trainers[rid]["party"], "double": trainers[rid]["double"]})
            if rem:
                info["rematches"] = rem
        return info

    def add_marker(mk):
        markers.append(mk)

    def trainer_label(tid):
        tr = trainers[tid]
        const = trainer_consts.get(tid, "")
        rm = RIVAL_RE.match(const)
        if rm:
            return f"{tr['name'].title()} · if you chose {rm.group(2).title()}"
        return f"{tr['class']} {tr['name']}".strip()

    def trainer_marker(tids, marker_id, lid, mname, px, py, sprite, details=None):
        tids = [t for t in dict.fromkeys(tids) if t < len(trainers)]
        tid = tids[0]
        tr = trainers[tid]
        const = trainer_consts.get(tid, "")
        info = trainer_party_info(tid)
        rival = bool(RIVAL_RE.match(const))
        title = f"Rival {tr['name'].title()}" if rival else f"{tr['class']} {tr['name']}".strip()
        if rival and any(trainers[t]["name"] != tr["name"] for t in tids):
            title = "Rival Brendan / May"
        mk = {"id": marker_id, "layer": lid, "category": "gym" if BOSS_RE.match(const) else "trainer", "title": title,
              "map": mname, "x": px, "y": py, "sprite": sprite, "trainerPic": f"{SPR}trainers/{tr['pic']}.png", **info}
        if details:
            mk["details"] = details
        if len(tids) > 1:
            mk["label"] = trainer_label(tid)
            mk["variants"] = [{"label": trainer_label(t), "party": trainers[t]["party"], "double": trainers[t]["double"],
                               "trainerPic": f"{SPR}trainers/{trainers[t]['pic']}.png"} for t in tids[1:]]
        for t in tids:
            trainer_marker_ids.setdefault(t, marker_id)
        return mk

    marker_counter = defaultdict(int)

    for k, m in maps.items():
        if k not in map_location:
            continue
        lid, bx, by = map_location[k]
        mname = m["pretty"]

        def mid(kind):
            marker_counter[(m["const"], kind)] += 1
            return f"{m['const']}:{kind}:{marker_counter[(m['const'], kind)]}"

        def pos(x, y):
            return bx + x * 16 + 8, by + y * 16 + 8

        for o in m["events"]["objects"]:
            res = walk(o["script"])
            px, py = pos(o["x"], o["y"])
            sprite = f"{SPR}ow/{o['gfx']}.png" if o["gfx"] in obj_sprites else None
            gname = gfx_consts.get(o["gfx"], "")
            if res is None:
                continue
            done = False
            for item_id, qty in res["find"]:
                if item_id >= len(items):
                    continue
                add_marker({"id": mid("item"), "layer": lid, "category": item_cat(item_id), "title": item_title(item_id, qty),
                            "map": mname, "x": px, "y": py, "icon": f"assets/sprites/items/{slug(items[item_id]['name'])}.png", "itemId": item_id,
                            "details": items[item_id]["desc"]})
                done = True
            if done:
                continue
            for tid, typ in res["trainers"][:1]:
                if tid >= len(trainers):
                    continue
                if tid in trainer_marker_ids:
                    done = True
                    continue
                mk = trainer_marker([t for t, _ in res["trainers"]], mid("trainer"), lid, mname, px, py, sprite)
                add_marker(mk)
                done = True
            if done:
                continue
            for spc, lvl, item in res["wild"]:
                add_marker({"id": mid("static"), "layer": lid, "category": "pokemon", "title": f"{sp_names[spc]} (Lv. {lvl})",
                            "map": mname, "x": px, "y": py, "species": sp_names[spc], "level": lvl, "icon": f"assets/sprites/pokemon/icons/{species_by_id[spc]['nat']}.png" if spc in species_by_id else None,
                            "details": "Static encounter. Save before battling!"})
                done = True
            for spc, lvl, item in res["givemon"]:
                if spc not in species_by_id:
                    continue
                add_marker({"id": mid("gift"), "layer": lid, "category": "pokemon", "title": f"Gift {sp_names[spc]} (Lv. {lvl})",
                            "map": mname, "x": px, "y": py, "species": sp_names[spc], "level": lvl, "sprite": sprite,
                            "icon": f"assets/sprites/pokemon/icons/{species_by_id[spc]['nat']}.png", "details": "Gift Pokémon received from this NPC."})
                done = True
            for spc in res["egg"]:
                if spc in species_by_id:
                    add_marker({"id": mid("egg"), "layer": lid, "category": "pokemon", "title": f"{sp_names[spc]} Egg",
                                "map": mname, "x": px, "y": py, "species": sp_names[spc], "icon": f"assets/sprites/pokemon/icons/{species_by_id[spc]['nat']}.png",
                                "details": "Gift Egg."})
                    done = True
            for mart in res["marts"]:
                lst = [{"name": items[i]["name"] + (f" ({tms.get(items[i]['name'], '')})" if items[i]["name"] in tms else ""),
                        "price": items[i]["price"], "icon": f"assets/sprites/items/{slug(items[i]['name'])}.png"} for i in mart if i < len(items)]
                add_marker({"id": mid("mart"), "layer": lid, "category": "npc", "title": "Poké Mart" if "Mart" in mname or "Department" in mname else "Shop",
                            "map": mname, "x": px, "y": py, "sprite": sprite, "shop": lst, "details": f"Sells {len(lst)} items."})
                done = True
            gifts = [(i, q) for i, q in res["give"] if 0 < i < len(items)]
            if gifts:
                for item_id, qty in gifts:
                    cat = "tm" if item_cat(item_id) == "tm" else "npc"
                    add_marker({"id": mid("gift"), "layer": lid, "category": cat, "title": f"Gift: {item_title(item_id, qty)}",
                                "map": mname, "x": px, "y": py, "sprite": sprite, "icon": f"assets/sprites/items/{slug(items[item_id]['name'])}.png", "itemId": item_id,
                                "details": items[item_id]["desc"], "giftNpc": True})
                done = True
            if not done and gname == "OBJ_EVENT_GFX_NURSE":
                add_marker({"id": mid("center"), "layer": lid, "category": "npc", "title": "Pokémon Center Nurse",
                            "map": mname, "x": px, "y": py, "sprite": sprite, "details": "Heals your party."})

        for b in m["events"]["bgs"]:
            if b["kind"] == 7 and 0 < b.get("item", 0) < len(items):
                px, py = pos(b["x"], b["y"])
                add_marker({"id": mid("hidden"), "layer": lid, "category": "hidden_item", "title": item_title(b["item"]),
                            "map": mname, "x": px, "y": py, "icon": f"assets/sprites/items/{slug(items[b['item']]['name'])}.png", "itemId": b["item"],
                            "details": "Hidden item. Use the Itemfinder or press A on this tile."})

        for c in m["events"]["coords"]:
            res = walk(c["script"])
            if not res:
                continue
            for tid, typ in res["trainers"][:1]:
                if tid >= len(trainers) or tid in trainer_marker_ids:
                    continue
                px, py = pos(c["x"], c["y"])
                mk = trainer_marker([t for t, _ in res["trainers"]], mid("trainer"), lid, mname, px, py, None,
                                    "Story battle triggered by stepping here.")
                add_marker(mk)

        # map scripts (rivals in Rustboro etc. sometimes only via frame scripts) – static mons / gifts
        for sp in m["scripts"]:
            res = walk(sp)
            if not res:
                continue
            tids = [t for t, _ in res["trainers"] if t < len(trainers) and t not in trainer_marker_ids]
            if tids:
                px, py = bx + m["w"] * 8, by + m["h"] * 8
                add_marker(trainer_marker(tids, mid("trainer"), lid, mname, px, py, None, "Story battle (scripted event in this room)."))
            for spc, lvl, item in res["wild"]:
                if spc in species_by_id:
                    px, py = bx + m["w"] * 8, by + m["h"] * 8
                    add_marker({"id": mid("static"), "layer": lid, "category": "pokemon", "title": f"{sp_names[spc]} (Lv. {lvl})",
                                "map": mname, "x": px, "y": py, "species": sp_names[spc], "level": lvl,
                                "icon": f"assets/sprites/pokemon/icons/{species_by_id[spc]['nat']}.png", "details": "Static encounter (map event)."})

        # entrances / exits to other layers
        seen_targets = set()
        for w in m["events"]["warps"]:
            t = (w["group"], w["num"])
            if t not in map_location or t == k:
                continue
            tl, tx, ty = map_location[t]
            if tl == lid and unit_of.get(t) == unit_of.get(k):
                continue
            tm = maps[t]
            key = (t, w["x"] // 3, w["y"] // 3)
            if key in seen_targets:
                continue
            seen_targets.add(key)
            tw = tm["events"]["warps"][w["warpId"]] if w["warpId"] < len(tm["events"]["warps"]) else {"x": tm["w"] // 2, "y": tm["h"] // 2}
            px, py = pos(w["x"], w["y"])
            add_marker({"id": mid("warp"), "layer": lid, "category": "location", "title": tm["pretty"], "map": mname,
                        "x": px, "y": py, "target": {"layer": tl, "x": tx + tw["x"] * 16 + 8, "y": ty + tw["y"] * 16 + 8},
                        "details": f"Entrance to {tm['pretty']}."})

    # Quick jumps: gyms + key places
    for k, m in maps.items():
        if k in map_location and (m["name"].endswith("_Gym") or m["name"] in ("EverGrandeCity_ChampionsRoom",)):
            lid, x, y = map_location[k]
            quick_jumps.append({"id": m["const"], "name": m["pretty"], "group": "Gyms", "layer": lid,
                                "x": x + m["w"] * 8, "y": y + m["h"] * 8})

    log(f"markers={len(markers)} layers={len(layers)}")

    # ---------------- sprites -----------------
    extract_sprites(rom, species, used_trainer_pics | {t["pic"] for t in trainers})
    extract_item_icons(rom, items)

    # ---------------- gym leader summary (for walkthrough/team planner) -------------
    gyms = []
    inv = {v: k for k, v in trainer_consts.items()}
    order = GYM_LEADERS + ["SIDNEY", "PHOEBE", "GLACIA", "DRAKE", "WALLACE"]
    for i, nm in enumerate(order):
        tid = inv.get(f"TRAINER_{nm}_1") or inv.get(f"TRAINER_{nm}")
        if tid is None:
            continue
        tr = trainers[tid]
        gyms.append({"key": nm, "name": tr["name"], "class": tr["class"], "trainerId": tid, "pic": tr["pic"],
                     "party": tr["party"], "double": tr["double"], "markerId": trainer_marker_ids.get(tid),
                     "badge": i + 1 if i < 8 else None})

    species_types = {p["name"]: p["types"] for p in species}
    meta = {"id": GAME_ID, "game": "Pokémon Emerald", "short": "Emerald", "region": "Hoenn",
            "source": "Pokémon Emerald (USA) ROM", "generatedAt": time.strftime("%Y-%m-%d %H:%M:%S"),
            "versions": ["E"], "totalLayers": len(layers), "totalMarkers": len(markers), "spriteBase": f"assets/sprites/{GAME_ID}/"}
    map_data = {"meta": meta, "speciesTypes": species_types, "quickJumps": quick_jumps, "layers": layers, "markers": markers}
    dex = {"species": sorted(species, key=lambda p: p["nat"]), "moves": moves, "tms": tms, "tutorMoves": tutor_moves,
           "typeChart": type_chart, "types": [t for t in N.TYPE_NAMES if t != "???"], "gyms": gyms,
           "items": [{"id": i["id"], "name": i["name"], "price": i["price"], "desc": i["desc"]} for i in items if i["name"] and i["name"] != "????????"]}
    OUT_DATA.mkdir(parents=True, exist_ok=True)
    for name, obj, key in (("map", map_data, "map"), ("dex", dex, "dex")):
        with open(OUT_DATA / f"{name}.js", "w", encoding="utf-8") as f:
            f.write(f'window.GAME_DATA = window.GAME_DATA || {{}}; window.GAME_DATA["{GAME_ID}"] = window.GAME_DATA["{GAME_ID}"] || {{}};\n')
            f.write(f'window.GAME_DATA["{GAME_ID}"].{key} = ')
            json.dump(obj, f, ensure_ascii=False, separators=(",", ":"))
            f.write(";\n")
    log(f"Done in {time.time() - t0:.1f}s")


if __name__ == "__main__":
    main()
