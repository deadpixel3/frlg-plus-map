#!/usr/bin/env python3
"""Post-processing shared by both games.

1. Wraps the FRLG+ map data (assets/data/map_data.json) into assets/data/frlg/map.js,
   normalising species / move names to the Pokédex spelling.
2. Cuts very large layer images into 512px WebP tile pyramids (assets/tiles/<game>/<layer>/<z>/<x>_<y>.webp)
   and records the tile info on each layer, so the browser never has to decode a 100-megapixel PNG.

Usage: .venv/bin/python scripts/finalize_data.py
"""

import json
import re
import sys
from pathlib import Path

from PIL import Image

Image.MAX_IMAGE_PIXELS = None
ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "assets" / "data"
TILE = 512
TILE_THRESHOLD = 3000  # layers larger than this (either side) are tiled


def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower().replace("♀", "f").replace("♂", "m").replace("é", "e"))


def load_js(path, key):
    txt = path.read_text(encoding="utf-8")
    i = txt.index(f".{key} = ") + len(f".{key} = ")
    return json.loads(txt[i:].rstrip().rstrip(";"))


def write_js(path, game, key, obj):
    with open(path, "w", encoding="utf-8") as f:
        f.write(f'window.GAME_DATA = window.GAME_DATA || {{}}; window.GAME_DATA["{game}"] = window.GAME_DATA["{game}"] || {{}};\n')
        f.write(f'window.GAME_DATA["{game}"].{key} = ')
        json.dump(obj, f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\n")


def make_tiles(img_path, out_dir):
    im = Image.open(img_path).convert("RGB")
    w, h = im.size
    levels = []
    z = 0
    cur = im
    while True:
        cw, ch = cur.size
        zdir = out_dir / str(z)
        zdir.mkdir(parents=True, exist_ok=True)
        for ty in range((ch + TILE - 1) // TILE):
            for tx in range((cw + TILE - 1) // TILE):
                tile = cur.crop((tx * TILE, ty * TILE, min(cw, (tx + 1) * TILE), min(ch, (ty + 1) * TILE)))
                if tile.size != (TILE, TILE):
                    canvas = Image.new("RGB", (TILE, TILE), (15, 23, 42))
                    canvas.paste(tile, (0, 0))
                    tile = canvas
                tile.save(zdir / f"{tx}_{ty}.webp", "WEBP", lossless=True, quality=100, method=4)
        levels.append(z)
        if max(cw, ch) <= 1600:
            break
        cur = cur.resize((max(1, cw // 2), max(1, ch // 2)), Image.BOX)
        z -= 1
    return min(levels)


def tile_layers(game, layers):
    for L in layers:
        if max(L["width"], L["height"]) < TILE_THRESHOLD:
            L.pop("tiles", None)
            continue
        out = ROOT / "assets" / "tiles" / game / L["id"]
        img = ROOT / L["image"]
        stamp = out / ".src"
        sig = f"{img.stat().st_size}:{int(img.stat().st_mtime)}"
        if stamp.exists() and stamp.read_text() == sig:
            minz = min(int(p.name) for p in out.iterdir() if p.is_dir())
        else:
            print(f"  tiling {game}/{L['id']} ({L['width']}x{L['height']})")
            if out.exists():
                for p in sorted(out.rglob("*"), reverse=True):
                    p.unlink() if p.is_file() else p.rmdir()
            minz = make_tiles(img, out)
            stamp.write_text(sig)
        L["tiles"] = {"url": f"assets/tiles/{game}/{L['id']}/{{z}}/{{x}}_{{y}}.webp", "size": TILE, "minNativeZoom": minz,
                      "maxNativeZoom": 0}


PARTIES_H = ROOT / ".repo" / "FRLG-Plus" / "src" / "data" / "trainer_parties.h"


def _const_name(c, prefix):
    return c[len(prefix):].replace("_", " ").title()


def read_decomp_party(name):
    """Parse one sParty_<name> array from FRLG-Plus trainer_parties.h."""
    txt = PARTIES_H.read_text(encoding="utf-8", errors="replace")
    m = re.search(r"sParty_%s\[\]\s*=\s*\{(.*?)\n\};" % re.escape(name), txt, re.S)
    if not m:
        return []
    out = []
    for blk in re.findall(r"\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}", m.group(1)):
        lv = re.search(r"\.lvl\s*=\s*(\d+)", blk)
        sp = re.search(r"\.species\s*=\s*SPECIES_(\w+)", blk)
        if not (lv and sp):
            continue
        mon = {"species": _const_name("SPECIES_" + sp.group(1), "SPECIES_"), "level": int(lv.group(1))}
        it = re.search(r"\.heldItem\s*=\s*ITEM_(\w+)", blk)
        if it and it.group(1) != "NONE":
            mon["item"] = _const_name("ITEM_" + it.group(1), "ITEM_")
        mv = re.search(r"\.moves\s*=\s*\{([^}]*)\}", blk)
        if mv:
            mon["moves"] = [_const_name(x.strip(), "MOVE_") for x in mv.group(1).split(",") if x.strip().startswith("MOVE_") and x.strip() != "MOVE_NONE"]
        out.append(mon)
    return out


def inject_frlg_champion(data, fix_sp, fix_mv):
    """map_data.json has no Champion marker (the battle is a map script); add one from the decomp."""
    if any("Champion" in (m.get("title") or "") and m.get("party") for m in data["markers"]) or not PARTIES_H.exists():
        return
    zone = None
    for L in data["layers"]:
        for z in L.get("zones", []):
            if z.get("id") == "MAP_POKEMON_LEAGUE_CHAMPIONS_ROOM":
                zone = (L["id"], z)
    if not zone:
        return
    lid, z = zone

    def party(name):
        p = read_decomp_party(name)
        for mon in p:
            mon["species"] = fix_sp(mon["species"])
            mon["moves"] = [fix_mv(x) for x in mon.get("moves", [])]
        return p

    # suffix = the starter the PLAYER picked (rival has the one strong against it)
    order = [("Bulbasaur", "Charmander"), ("Squirtle", "Bulbasaur"), ("Charmander", "Squirtle")]
    variants = []
    for kind, tail, label in (("First", "", ""), ("First", "Challenge", " (Challenge Mode)"),
                              ("Rematch", "", " (Rematch)"), ("Rematch", "Challenge", " (Rematch, Challenge)")):
        for picked, rival_starter in order:
            p = party(f"Champion{kind}{rival_starter}{tail}")
            if p:
                variants.append({"label": f"You chose {picked}{label}", "party": p, "double": False})
    if not variants:
        return
    first = variants[0]
    data["markers"].append({
        "id": "kanto:PokemonLeague_ChampionsRoom:trainer:0", "layer": lid, "category": "gym",
        "title": "Champion Terry", "map": z["name"], "x": z["x"] + z["w"] // 2, "y": z["y"] + z["h"] // 2,
        "double": False, "party": first["party"], "label": first["label"], "variants": variants[1:],
        "details": "Final battle of the Pokémon League. Your rival's team depends on the starter you picked.",
    })
    print("frlg: injected Champion marker with", len(variants), "teams")


CLASS_FIXES = [  # constant-derived class name -> the name the game shows
    (r"\bSwimmer M\b", "Swimmer♂"), (r"\bSwimmer F\b", "Swimmer♀"), (r"\bSis And Bro\b", "Sis and Bro"),
    (r"\bSr And Jr\b", "Sr. and Jr."), (r"\bPokémon Prof\b(?!\.)", "Pokémon Prof."), (r"\bRs (?=[A-Z])", ""),
]
# rival's starter line -> the starter the player picked
RIVAL_PICK = {}
for _picked, _line in (("Bulbasaur", ("Charmander", "Charmeleon", "Charizard")),
                       ("Squirtle", ("Bulbasaur", "Ivysaur", "Venusaur")),
                       ("Charmander", ("Squirtle", "Wartortle", "Blastoise"))):
    for _s in _line:
        RIVAL_PICK[_s] = _picked


def _decomp_trainers():
    sys.path.insert(0, str(ROOT / "scripts"))
    import build_map_data as B
    parties = B.parse_party_file(B.REPO / "src/data/trainer_parties.h")
    return B, B.parse_trainers_file(B.REPO / "src/data/trainers.h", parties)


def fix_frlg_trainers(data, fix_sp, fix_mv, dex_tms=None):
    """Correct boss/rival markers that the map builder labels from decomp constants:
    rival placeholder name TERRY, unlabelled starter variants, the missing Oak's Lab battle,
    rematch + Challenge Mode Elite Four teams, Gym Leader rematches (Seven Island Battle House),
    constant-style class names and a junk Gym marker."""
    B, trainers = _decomp_trainers()
    markers = data["markers"]

    def clean(p):
        out = []
        for mon in p:
            mon = dict(mon)
            mon["species"] = fix_sp(mon["species"])
            if mon.get("moves"):
                mon["moves"] = [fix_mv(x) for x in mon["moves"]]
            out.append(mon)
        return out

    def rival_label(party):
        ace = party[-1]["species"] if party else ""
        return f"You chose {RIVAL_PICK.get(fix_sp(ace), '?')}"

    zone = {z["id"]: (L["id"], z) for L in data["layers"] for z in L["zones"]}

    def tile_xy(map_id, tx, ty):
        lid, z = zone[map_id]
        return lid, z["x"] + tx * 16 + 8, z["y"] + ty * 16 + 8

    # 1. junk marker
    markers[:] = [m for m in markers if not (m["category"] == "gym" and not m.get("party") and m["title"].endswith(" Gym Gym"))]

    # 2. merge the three starter variants of each rival story battle into one marker
    groups = {}
    keep = []
    for m in markers:
        t = m["title"]
        rm = re.match(r"^Rival (Early|Late) Terry", t)
        if rm:  # Route 22 has two separate rival battles (early and late)
            groups.setdefault((m["map"], m["layer"], rm.group(1)), []).append(m)
        else:
            keep.append(m)
    for (mname, lid, _stage), ms in groups.items():
        order = {"Bulbasaur": 0, "Squirtle": 1, "Charmander": 2}
        ms.sort(key=lambda x: order.get(RIVAL_PICK.get(x["party"][-1]["species"], ""), 9))
        first = ms[0]
        title = "Rival (Story Event)"
        if mname == "Route 22":  # two separate battles on the same spot
            title = "Rival: first Route 22 battle (Story Event)" if _stage == "Early" else "Rival: before Victory Road (Story Event)"
        extra = {"x": first["x"] + 16} if (mname == "Route 22" and _stage == "Late") else {}
        keep.append({**first, **extra, "title": title, "label": rival_label(first["party"]),
                     "variants": [{"label": rival_label(o["party"]), "party": o["party"], "double": o.get("double", False)} for o in ms[1:]],
                     "details": "Story battle against your rival. Their team depends on the starter you picked."})
    markers[:] = keep

    # 3. Oak's Lab rival battle (Pallet Town, lab door)
    if not any(m["id"] == "kanto:PalletTown_ProfessorOaksLab:rival" for m in markers) and "MAP_PALLET_TOWN" in zone:
        lid, x, y = tile_xy("MAP_PALLET_TOWN", 16, 13)
        teams = []
        for picked, rival in (("Bulbasaur", "CHARMANDER"), ("Squirtle", "BULBASAUR"), ("Charmander", "SQUIRTLE")):
            tr = trainers.get(f"TRAINER_RIVAL_OAKS_LAB_{rival}")
            if tr and tr["party"]:
                teams.append({"label": f"You chose {picked}", "party": clean(tr["party"]), "double": False})
        if teams:
            markers.append({"id": "kanto:PalletTown_ProfessorOaksLab:rival", "layer": lid, "category": "gym",
                            "title": "Inside Pallet Town — Professor Oak's Lab: Rival (Story Event)", "map": "Pallet Town",
                            "x": x, "y": y, "double": False, "party": teams[0]["party"], "label": teams[0]["label"],
                            "variants": teams[1:], "details": "First rival battle, right after you pick your starter. You can lose it and the story still continues."})

    # 3b. Professor Oak superboss (Oak's Lab, after all 151 Master Trainers); his levels are +5 in Challenge
    #     and -5 in Easy Mode regardless of the map (special case in src/battle_main.c)
    oak = trainers.get("TRAINER_MASTER_OAK")
    if oak and oak["party"] and not any(m["id"] == "kanto:PalletTown_ProfessorOaksLab:oak" for m in markers) and "MAP_PALLET_TOWN" in zone:
        lid, x, y = tile_xy("MAP_PALLET_TOWN", 16, 13)
        p = clean(oak["party"])
        markers.append({"id": "kanto:PalletTown_ProfessorOaksLab:oak", "layer": lid, "category": "gym",
                        "title": "Inside Pallet Town — Professor Oak's Lab: Pokémon Prof. Oak (Superboss)", "map": "Pallet Town",
                        "x": x + 16, "y": y, "double": False, "party": p, "label": "Normal",
                        "variants": [{"label": "Challenge Mode", "party": [{**mon, "level": mon["level"] + 5} for mon in p], "double": False}],
                        "badge": "FRLG+", "details": "Secret superboss. Talk to Professor Oak after earning all 151 Master Trainer titles. "
                                                       "Challenge Mode adds 5 levels (Easy Mode subtracts 5)."})

    # 4. Elite Four: *_CHALLENGE_2 is the rematch Challenge Mode team, not the first Challenge Mode team
    sig = {}
    for tid, tr in trainers.items():
        if tr["party"]:
            sig[tuple((fix_sp(p["species"]), p["level"]) for p in tr["party"])] = tid
    for m in markers:
        if m["category"] != "gym" or not m.get("party"):
            continue
        tid = sig.get(tuple((p["species"], p["level"]) for p in m["party"]), "")
        if re.search(r"_CHALLENGE_2$", tid) and m["title"].endswith("(Challenge Mode)"):
            m["title"] = m["title"].replace("(Challenge Mode)", "(Rematch, Challenge Mode)")
            m["details"] = "Post-game rematch team in Challenge Mode (FRLG+)."

    # 5. Gym Leader rematches: Seven Island Battle House basement (FAQ: invite them with a full Fame Checker entry)
    if not any(m["id"].startswith("sevii:SevenIsland_House_Room2:") for m in markers) and "MAP_SEVEN_ISLAND" in zone:
        lid, x, y = tile_xy("MAP_SEVEN_ISLAND", 12, 9)
        leaders = [("BROCK", "Brock"), ("MISTY", "Misty"), ("LT_SURGE", "Lt. Surge"), ("ERIKA", "Erika"),
                   ("KOGA", "Koga"), ("SABRINA", "Sabrina"), ("BLAINE", "Blaine")]
        teams = []
        for key, name in leaders:
            for suffix, tag in (("", ""), ("_CHALLENGE", " (Challenge)")):
                tr = trainers.get(f"TRAINER_{key}_REMATCH{suffix}")
                if tr and tr["party"]:
                    teams.append({"label": name + tag, "party": clean(tr["party"]), "double": False})
        if teams:
            markers.append({"id": "sevii:SevenIsland_House_Room2:leaders", "layer": lid, "category": "gym",
                            "title": "Inside Seven Island — Battle House: Gym Leader Rematches", "map": "Seven Island",
                            "x": x, "y": y, "double": False, "party": teams[0]["party"], "label": teams[0]["label"],
                            "variants": teams[1:], "badge": "FRLG+",
                            "details": "Post-game. Show the old woman here a full Fame Checker entry for a Gym Leader; once her "
                                       "Spearow delivers the invitation, that leader visits the basement from time to time for a "
                                       "rematch. Giovanni cannot be rematched."})

    # 7. Difficulty levels. Stored levels are Normal mode. In Challenge Mode the game adds the map's
    #    level_scaling (Easy subtracts it); +3 more for the Route 22 rival before Victory Road and +5 more
    #    for Elite Four / Champion rematches (src/battle_main.c, GetScaledLevel in src/battle_setup.c).
    #    Battle House rematches: min(base + growth, 75) + scaling, growth +1 per rematch up to +12.
    #    Master Trainers: every Pokémon is created at your lead Pokémon's level.
    if not data["meta"].get("difficultyLevelsApplied"):
        dmaps = {}
        for mj in (B.REPO / "data" / "maps").glob("*/map.json"):
            j = json.loads(mj.read_text())
            dmaps[B.pretty_map_name(j["name"])] = int(j.get("level_scaling") or 0)
        explicit = {"kanto:PalletTown_ProfessorOaksLab:rival": dmaps.get(B.pretty_map_name("PalletTown_ProfessorOaksLab"), 0),
                    "sevii:SevenIsland_House_Room2:leaders": dmaps.get(B.pretty_map_name("SevenIsland_House_Room2"), 0)}

        def extra_for(party):
            tid = sig.get(tuple((p["species"], p["level"]) for p in party), "")
            if re.match(r"TRAINER_RIVAL_ROUTE22_LATE_", tid):
                return 3
            if re.match(r"TRAINER_(ELITE_FOUR_\w+_2|ELITE_FOUR_\w+_CHALLENGE_2|CHAMPION_REMATCH_\w+)$", tid):
                return 5
            return 0

        def shift(party, n, cap=None):
            return [{**mon, "level": max(1, min(cap, mon["level"]) + n if cap else mon["level"] + n)} for mon in party]

        for m in markers:
            if m["category"] == "master_trainer":
                for mon in m.get("party") or []:
                    mon.pop("level", None)
                m["levelScales"] = True
                sp = re.match(r"^(.+?) Master", m["title"])
                sp = sp.group(1) if sp else "that Pokémon"
                ev = " Your lead must also have at least 100 total EVs." if sp in ("Ditto", "Articuno", "Zapdos", "Moltres", "Mewtwo", "Mew") else ""
                m["details"] = (f"Post-game Master Trainer. Lead with your own {sp}: only your first Pokémon battles, and theirs "
                                f"is created at your lead's level.{ev} Win to earn the {sp} Master title.")
                continue
            if not m.get("party") or m["category"] not in ("trainer", "gym"):
                continue
            if m["id"] == "kanto:PalletTown_ProfessorOaksLab:oak":
                continue
            sc = explicit.get(m["id"], dmaps.get(m["map"], 0))
            house = m["id"] == "sevii:SevenIsland_House_Room2:leaders"
            tabs = [m] + (m.get("variants") or []) + (m.get("rematches") or [])
            heads = [m["title"] + " " + (m.get("label") or "")] + [t.get("label", "") for t in tabs[1:]]
            has_ch_tab = any(re.search(r"challenge", h, re.I) for h in heads)
            # a separate "(Challenge Mode)" marker for the same boss means Challenge Mode uses another team
            base_title = re.sub(r"\s*\((Story Event|Rematch)\)$", "", m["title"])
            sibling = (m["category"] == "gym" and "(Challenge" not in m["title"] and any(
                o is not m and o["map"] == m["map"] and o["title"].startswith(base_title) and "Challenge" in o["title"] for o in markers))
            plain = set()
            for tab, head in zip(tabs, heads):
                ex = extra_for(tab["party"])
                if re.search(r"challenge", head, re.I):
                    tab["party"] = shift(tab["party"], sc + (ex if sc > 0 else 0), 75 if house else None)
                elif sc > 0:
                    plain.add(sc + ex)
            base = (m.get("details") or "").rstrip()
            if house:
                note = ("Levels shown are the first visit; every rematch adds 1 level (up to +12), capped at Lv. 75, "
                        "then Challenge Mode adds 5 (Easy Mode subtracts 5).")
            elif not plain:
                note = ""
            else:
                v = sorted(plain)
                amt = str(v[0]) if len(v) == 1 else f"{v[0]} ({v[-1]} for the rematch teams)"
                if has_ch_tab or sibling or "(Challenge" in m["title"]:
                    note = f"Levels shown are Normal mode; Easy Mode subtracts {amt}. Challenge Mode uses its own team (see the Challenge tab or marker)."
                else:
                    note = f"Levels shown are Normal mode; Challenge Mode adds {amt} (Easy Mode subtracts {amt})."
            if note:
                m["details"] = (base + " " if base else "") + note
        data["meta"]["difficultyLevelsApplied"] = True

    # FEATURES.md: tutors charge after the first lesson (the old text said "repeatable after first use")
    for m in markers:
        if m.get("sub") == "Move Tutor" and "(repeatable in FRLG+ after first use)" in (m.get("details") or ""):
            m["details"] = m["details"].replace(" (repeatable in FRLG+ after first use).", ". Free the first time; in FRLG+ it can be taught again for a fee.")

    # 8. Poké Marts: real inventories from the decomp's pokemart lists; drop wrong markers
    markers[:] = [m for m in markers if not (m.get("sub") == "Move Tutor" and m["title"].endswith("Move Tutor: Special Move"))]
    markers[:] = [m for m in markers if m["id"] not in ("kanto:PokemonLeague_LoreleisRoom:pcwarp:0", "sevii:BattleFrontier_OutsideWest:martwarp:4")]
    for m in markers:
        if m.get("sub") == "Pokémon Center":
            m["details"] = "Heal your Pokémon and use the PC."
    items_db = B.parse_items()
    tm_moves = (dex_tms or {})

    def shop_list(map_dir, labels=None, tag=""):
        txt = (B.REPO / "data" / "maps" / map_dir / "scripts.inc").read_text()
        out = []
        for lab in labels or re.findall(r"\bpokemart\s+(\w+)", txt):
            blk = re.search(rf"^{lab}::\s*\n(.*?)ITEM_NONE", txt, re.S | re.M)
            if not blk:
                continue
            for it in re.findall(r"\.2byte\s+(ITEM_\w+)", blk.group(1)):
                info = items_db.get(it, {"name": B.title_from_const(it, "ITEM_"), "price": 0})
                nm = info["name"]
                if re.match(r"^(TM|HM)\d\d$", nm) and tm_moves.get(nm):
                    nm = f"{nm} ({tm_moves[nm]})"
                out.append({"name": nm + tag, "price": info.get("price", 0),
                            "icon": f"assets/sprites/items/{re.sub(r'[^a-z0-9]', '', info['name'].lower().replace('é', 'e'))}.png"})
        return out

    by_title = {}
    for m in markers:
        if m.get("sub") in ("Poké Mart", "Pokémon Center"):
            by_title[m["title"]] = m
    for d in sorted((B.REPO / "data" / "maps").iterdir()):
        mm = re.match(r"^(\w+?)_(Mart|DepartmentStore_\dF)$", d.name)
        if not mm or not (d / "scripts.inc").exists() or "pokemart" not in (d / "scripts.inc").read_text():
            continue
        town = B.pretty_map_name(mm.group(1))
        dept = mm.group(2).startswith("Department")
        mk = by_title.get(f"{town} {'Dept. Store' if dept else 'Poké Mart'}")
        if not mk:
            continue
        floor = f" · {mm.group(2)[-2:]}" if dept else ""
        mk.setdefault("shop", [])
        mk["shop"] += shop_list(d.name, tag=floor)
    ip = by_title.get("Indigo Plateau — Exterior Pokémon Center")
    if ip:
        ip["shop"] = shop_list("IndigoPlateau_PokemonCenter_1F")
        ip["details"] = "Heal your Pokémon and use the PC. The clerk inside sells items."
    for m in markers:
        if m.get("shop"):
            seen, uniq = set(), []
            for s_ in m["shop"]:
                if s_["name"] not in seen:
                    seen.add(s_["name"])
                    uniq.append(s_)
            m["shop"] = uniq
            if m.get("sub") == "Poké Mart":
                m["details"] = f"Sells {len(uniq)} items."
    # Two Island's market grows with the story (VAR_MAP_SCENE_TWO_ISLAND)
    if "MAP_TWO_ISLAND" in zone and not any(m["id"] == "sevii:TwoIsland:shop" for m in markers):
        j = json.loads((B.REPO / "data/maps/TwoIsland/map.json").read_text())
        obj = next((o for o in j["object_events"] if "Clerk" in o["script"] or "Shop" in o["script"]), None)
        if obj:
            lid, x, y = tile_xy("MAP_TWO_ISLAND", obj["x"], obj["y"])
            stages = [("TwoIsland_Items_ShopInitial", " · at first"), ("TwoIsland_Items_ShopExpanded1", " · after rescuing Lostelle"),
                      ("TwoIsland_Items_ShopExpanded2", " · after becoming Champion"),
                      ("TwoIsland_Items_ShopExpanded3", " · after the Ruby & Sapphire quest")]
            full = []
            prev = set()
            for lab, tag in stages:
                lst = shop_list("TwoIsland", [lab])
                full += [{**x, "name": x["name"] + tag} for x in lst if x["name"] not in prev]
                prev |= {x["name"] for x in lst}
            markers.append({"id": "sevii:TwoIsland:shop", "layer": lid, "category": "npc", "sub": "Poké Mart",
                            "title": "Two Island Market", "map": "Two Island", "x": x, "y": y, "shop": full,
                            "details": "Stock grows in steps (one step per visit): after rescuing Lostelle, after becoming Champion "
                                       "and after restoring the Network Machine with the Ruby and Sapphire."})

    # 6. class names as the game shows them; rival / champion have no fixed name
    for m in markers:
        t = m["title"]
        for pat, rep in CLASS_FIXES:
            t = re.sub(pat, rep, t)
        t = t.replace("Champion Terry", "Champion (Rival)")
        m["title"] = t
    # 7. Vs Seeker rematch teams as tabs on each trainer marker
    add_vs_seeker_rematches(B, trainers, markers, clean)
    print("frlg: trainer/boss markers fixed,", len(markers), "markers")


# When each Vs Seeker rematch slot opens (TryGetRematchTrainerIdGivenGameState in src/vs_seeker.c)
VS_SEEKER_GATES = {
    1: "after getting the Vs Seeker (Vermilion City Pokémon Center)",
    2: "after reaching Celadon City",
    3: "after reaching Fuchsia City",
    4: "after entering the Hall of Fame",
    5: "after restoring the Network Machine on One Island",
}


def add_vs_seeker_rematches(B, trainers, markers, clean):
    """Attach the Vs Seeker rematch parties (sRematches in src/vs_seeker.c) to trainer markers.
    Slot k opens at VS_SEEKER_GATES[k]; a SKIP slot keeps the previous team. Idempotent."""
    src = (B.REPO / "src/vs_seeker.c").read_text()
    body = src[src.index("sRematches[] = {") + len("sRematches[] = {"):]
    body = body[:body.index("};")]
    entries = re.findall(r"\{\s*\{([^}]*)\},\s*MAP\((\w+)\)\s*\}", body)
    map_names = {}
    for mj in (B.REPO / "data" / "maps").glob("*/map.json"):
        j = json.loads(mj.read_text())
        map_names[j["id"]] = j["name"]

    def title_of(t):
        s = f"{t['class']} {t['name']}".strip()
        for pat, rep in CLASS_FIXES:
            s = re.sub(pat, rep, s)
        return s

    def plain(m):
        return re.sub(r"^Inside .*?: ", "", m["title"])

    done = 0
    for ids, mp in entries:
        ids = [x.strip() for x in ids.split(",") if x.strip()]
        base = trainers.get(ids[0])
        if not base:
            continue
        title = title_of(base)
        tm = [m for m in markers if m["category"] == "trainer" and plain(m) == title]
        # sRematches has a few wrong maps (Route 21 North vs South): fall back to the title alone
        cands = [m for m in tm if m["id"].split(":")[1] == map_names.get("MAP_" + mp)] or tm
        if not cands:
            print("vs seeker: no marker for", ids[0])
            continue
        tabs, prev = [], ids[0]
        for k, tid in enumerate(ids[1:], 1):
            if tid == "SKIP" or tid == prev or tid not in trainers:
                continue
            prev = tid
            t = trainers[tid]
            tabs.append({"label": f"Rematch {len(tabs) + 1}", "party": clean(t["party"]), "double": t["double"],
                         "note": f"Vs Seeker rematch, available {VS_SEEKER_GATES[k]}."})
        for m in cands:
            if not m.get("party"):
                m["party"] = clean(base["party"])
            m["details"] = re.sub(r"\s*Rematchable with the Vs Seeker.*$", "", m.get("details", ""))
            if tabs:
                m["label"] = "First battle"
                m["rematches"] = tabs
                m["details"] += f" Rematchable with the Vs Seeker: {len(tabs)} stronger team{'s' if len(tabs) > 1 else ''} (see the tabs)."
            else:
                m.pop("rematches", None)
                m["details"] += " Rematchable with the Vs Seeker (same team)."
            done += 1
    print("frlg: vs seeker rematches on", done, "trainer markers")


def relayout_frlg(data):
    """Place every interior / dungeon next to its entrance, with connector lines (see layout_insets.py)."""
    sys.path.insert(0, str(ROOT / "scripts"))
    from layout_insets import load_decomp_maps, relayout_layer

    maps_dir = ROOT / ".repo" / "FRLG-Plus" / "data" / "maps"
    if not maps_dir.exists():
        return
    dmaps = load_decomp_maps(maps_dir)
    for L in data["layers"]:
        src = ROOT / L["image"]
        if not src.exists():
            continue
        if L["id"] == "kanto":
            seeds = ["MAP_PALLET_TOWN"]
        else:
            seeds = [z["id"] for z in L["zones"] if dmaps.get(z["id"], {}).get("type") in ("MAP_TYPE_TOWN", "MAP_TYPE_CITY")]
        out = f"assets/maps/frlg/{L['id']}.png"
        nb, na = relayout_layer(L, data["markers"], data.get("quickJumps", []), dmaps, src, ROOT / out, seeds)
        L["image"] = out
        print(f"frlg/{L['id']}: {nb} inset blocks, {na} placed by their entrance")


def finalize_frlg():
    src = DATA / "map_data.json"
    if not src.exists():
        return
    data = json.loads(src.read_text(encoding="utf-8"))
    dex = load_js(DATA / "frlg" / "dex.js", "dex")
    sp_by_norm = {norm(p["name"]): p["name"] for p in dex["species"]}
    mv_by_norm = {norm(m): m for m in dex["moves"]}

    def fix_sp(n):
        return sp_by_norm.get(norm(n), n)

    def fix_mv(n):
        return mv_by_norm.get(norm(n), n)

    data["speciesTypes"] = {p["name"]: p["types"] for p in dex["species"]}
    for L in data["layers"]:
        for z in L.get("zones", []):
            for ver in (z.get("encounters") or {}).values():
                for slots in ver.values():
                    for s in slots:
                        s["species"] = fix_sp(s["species"])
    for m in data["markers"]:
        for mon in m.get("party") or []:
            mon["species"] = fix_sp(mon["species"])
            mon["moves"] = [fix_mv(x) for x in mon.get("moves") or []]
        for alt in (m.get("variants") or []) + (m.get("rematches") or []):
            for mon in alt.get("party") or []:
                mon["species"] = fix_sp(mon["species"])
                mon["moves"] = [fix_mv(x) for x in mon.get("moves") or []]
        if m.get("species"):
            m["species"] = fix_sp(m["species"])
    inject_frlg_champion(data, fix_sp, fix_mv)
    fix_frlg_trainers(data, fix_sp, fix_mv, dex.get("tms"))
    apply_avail_hints(data, "frlg")
    meta = data["meta"]
    meta.update({"id": "frlg", "game": "Pokémon FireRed & LeafGreen+", "short": "FRLG+", "region": "Kanto",
                 "versions": ["FR", "LG"]})
    relayout_frlg(data)
    tile_layers("frlg", data["layers"])
    write_js(DATA / "frlg" / "map.js", "frlg", "map", data)
    print("frlg: map.js written", len(data["markers"]), "markers")


GENDER_TEXT = {"100% ♂": "100% M", "100% ♀": "100% F", "87.9% ♂": "87.5% M, 12.5% F", "75.4% ♂": "75% M, 25% F",
               "50.4% ♂": "50% M, 50% F", "25.4% ♂": "25% M, 75% F", "12.1% ♂": "12.5% M, 87.5% F"}
SHEDINJA_OLD = ("Level 20 (empty slot + spare Poké Ball)", "Level 20 (extra party slot + Poké Ball)")
SHEDINJA_NEW = "Level 20 (needs an empty party slot)"


def _fix_text(o):
    """Recursively fix ROM-decoding artifacts in every string of a JSON tree."""
    if isinstance(o, str):
        s = o.replace("オカキクケ", "POKéBLOCK").replace("POKéBLOCK Case", "Pokéblock Case")
        s = re.sub(r"(?<=[A-Za-z])- (?=[a-z])", "-", s)  # "seafloor- dwelling": hyphen at a ROM line break
        return SHEDINJA_NEW if s in SHEDINJA_OLD else s
    if isinstance(o, list):
        return [_fix_text(x) for x in o]
    if isinstance(o, dict):
        return {k: _fix_text(v) for k, v in o.items()}
    return o


AVAIL_HINTS = {
    # marker id -> availability hint used by the walkthrough's "counters available by now"
    "frlg": {"kanto:CinnabarIsland_PokemonLab_Entrance:legend:0": {
        "noAvail": True,
        "details": "Emergency gift only: the scientist gives this Lv. 15 Tentacool if you are stuck on Cinnabar Island "
                   "with no Pokémon that knows Surf or can learn it from your HM03."}},
    "emerald": {
        "MAP_LITTLEROOT_TOWN_PROFESSOR_BIRCHS_LAB:gift:": {"availableFrom": "p01",
            "details": "Birch gives all three Johto starters once you complete the Hoenn Pokédex (after the Hall of Fame)."},
        "MAP_MOSSDEEP_CITY_STEVENS_HOUSE:gift:": {"availableFrom": "p01",
            "details": "Steven leaves this Beldum in his house after you enter the Hall of Fame."},
        "MAP_RUSTBORO_CITY_DEVON_CORP_2F:gift:": {"availableFrom": "e18",
            "details": "Revived from the Root Fossil (Lileep) or Claw Fossil (Anorith) you pick in Mirage Tower."},
    },
}

# Shops whose stock grows: (map, item only in the later list) -> stage wording (ROM mart scripts).
MART_STAGES = {
    "Oldale Town Mart": ("Poké Ball", "before you get the Pokédex", "after you get the Pokédex"),
    "Petalburg City Mart": ("Great Ball", "before your 4th badge", "after your 4th badge"),
    "Rustboro City Mart": ("Timer Ball", "before the Devon employee on Route 116 thanks you",
                           "after the Devon employee on Route 116 thanks you"),
    "Trainer Hill Entrance": ("Full Restore", "before the Hall of Fame", "after the Hall of Fame"),
}
# NPCs that hand out several items: one marker each (map -> title, details, items to fold in, items dropped).
GIFT_MERGES = {
    "Mauville City Bike Shop": ("Gift: Mach Bike and Acro Bike",
        "Rydel gives you both the Mach Bike and the Acro Bike (Essence change; vanilla makes you pick one)."),
    "Pacifidlog Town House 2": ("Gift: TM27 Return or TM21 Frustration",
        "Once a week. A friendly lead Pokémon gets TM27 Return, an unfriendly one gets TM21 Frustration."),
    "Slateport City Harbor": ("Gift: DeepSeaTooth or DeepSeaScale",
        "Capt. Stern trades one of them (your choice) for the Scanner from the Abandoned Ship. "
        "In Essence either one evolves Clamperl when used on it."),
    "Slateport City Pokémon Fan Club": ("Gift: Red, Blue, Pink, Green and Yellow Scarf",
        "One scarf for each contest condition (Cool, Beauty, Cute, Smart, Tough) when your lead Pokémon's "
        "condition is high enough."),
    "Mossdeep City Space Center 1F": (None, None),
    "Battle Frontier Scotts House": ("Gift: Lansat Berry and Starf Berry",
        "Scott gives a Lansat Berry once you have all 7 Silver Symbols and a Starf Berry for all 7 Gold Symbols."),
    "Sootopolis City": ("Gift: Figy Berry or Iapapa Berry", "One of the two, picked at random."),
    "Route 123 Berry Masters House": ("Gift: Spelon, Pamtre, Watmel, Durin or Belue Berry",
        "The Berry Master's wife gives one of these rare Berries for each special phrase you tell her "
        "(other phrases get a normal Berry)."),
    "Route 109 Seashore House": ("Gift: Soda Pop ×6",
        "Beat all three trainers in the Seashore House to get 6 Soda Pop. After that the owner sells Soda Pop "
        "for ¥300 a bottle."),
    "Route 110 Trick House End": ("Trick House prizes",
        "The Trick Master gives one prize per puzzle, in order: Rare Candy, Timer Ball, Hard Stone, Smoke Ball, "
        "TM12 Taunt, Magnet, PP Max. If your bag is full he keeps it for you at the entrance."),
    "Mauville City Game Corner": ("Prizes: TM32, TM29, TM35, TM24, TM13",
        "Swap Coins for TMs at the prize counter: TM32 Double Team 1,500 Coins; TM29 Psychic 3,500; "
        "TM35 Flamethrower 4,000; TM24 Thunderbolt 4,000; TM13 Ice Beam 4,000."),
    "Lilycove City Contest Lobby": ("Gift: Pokéblock Case",
        "The receptionist gives you the Pokéblock Case the first time you visit. If you win a contest with a full "
        "bag, your Luxury Ball prize waits here."),
}
DROP_GIFTS = {"Route 110 Trick House Entrance"}  # the same 7 prizes, only handed over here as a fallback


def _team_sig(party):
    return tuple((p.get("species"), p.get("level")) for p in party or [])


def merge_emerald_duplicates(ms):
    # Rival tabs: group by which character you play, then by starter
    for m in ms:
        for t in [m] + m.get("variants", []):
            lab = t.get("label") or ""
            mm = re.match(r"^(Brendan|May) · if you chose (\w+)$", lab)
            if mm:
                you = "May" if mm.group(1) == "Brendan" else "Brendan"
                t["label"] = f"You play as {you} (rival {mm.group(1)}) · You chose {mm.group(2)}"
    # Staged marts -> one marker, stage-tagged items
    for mapname, (key, early, late) in MART_STAGES.items():
        marts = [m for m in ms if m.get("map") == mapname and m.get("shop")]
        if len(marts) != 2:
            continue
        a, b = marts
        if not any(i["name"] == key for i in b["shop"]):
            a, b = b, a
        names_a = {i["name"] for i in a["shop"]}
        names_b = {i["name"] for i in b["shop"]}
        merged = [dict(i) for i in b["shop"]]
        for i in merged:
            if i["name"] not in names_a:
                i["name"] += " · " + late
        merged += [{**i, "name": i["name"] + " · " + early} for i in a["shop"] if i["name"] not in names_b]
        b["shop"] = merged
        b["details"] = f"Sells {len(names_a | names_b)} items; the stock changes {late.replace('after ', 'once ')}."
        ms.remove(a)
    # Multi-gift NPCs
    for m in [m for m in ms if m.get("map") in DROP_GIFTS and (m.get("giftNpc") or m["id"].split(":")[1] == "gift")]:
        ms.remove(m)
    for mapname, (title, details) in GIFT_MERGES.items():
        groups = {}
        for m in ms:
            if m.get("map") == mapname and ":gift:" in m["id"] and m["category"] in ("npc", "tm"):
                groups.setdefault((m["x"], m["y"]), []).append(m)
        for g in groups.values():
            if len(g) < 2:
                continue
            keep = g[0]
            for m in g[1:]:
                ms.remove(m)
            if title:
                keep["title"] = title
                keep["details"] = details
                if title.startswith("Prizes"):
                    keep.pop("giftNpc", None)
    # Trainer markers that only repeat a tab of another marker on the same map (Gabby & Ty)
    tabs = {}
    for m in ms:
        for t in m.get("variants", []) + m.get("rematches", []):
            tabs.setdefault((m.get("map"), _team_sig(t.get("party"))), m["id"])
    for m in [m for m in ms if m["category"] == "trainer" and m.get("party")]:
        owner = tabs.get((m.get("map"), _team_sig(m["party"])))
        if owner and owner != m["id"]:
            ms.remove(m)
    # A lone team of a trainer who already has a rematch list on the same map -> next rematch tab
    for m in [m for m in ms if m["category"] == "trainer" and m.get("party") and not m.get("rematches")]:
        owner = next((o for o in ms if o is not m and o.get("map") == m.get("map") and o["title"] == m["title"]
                      and o.get("rematches")), None)
        if owner:
            owner["rematches"].append({"label": f"Rematch {len(owner['rematches']) + 1}", "party": m["party"],
                                       "double": m.get("double", False)})
            ms.remove(m)
    # Same trainer, same spot, different teams over the story (Gabby & Ty) -> one marker with tabs by level
    spots = {}
    for m in ms:
        if m["category"] == "trainer" and m.get("party") and not m.get("variants") and not m.get("rematches"):
            spots.setdefault((m.get("map"), m["x"], m["y"], m["title"]), []).append(m)
    for g in spots.values():
        if len(g) < 2:
            continue
        g.sort(key=lambda m: max(p["level"] for p in m["party"]))
        base = g[0]
        base["label"] = f"Ace Lv. {max(p['level'] for p in base['party'])}"
        base["variants"] = [{"label": f"Ace Lv. {max(p['level'] for p in m['party'])}", "party": m["party"],
                             "double": m.get("double", False)} for m in g[1:]]
        for m in g[1:]:
            ms.remove(m)


def merge_frlg_mode_markers(ms):
    """Leader X + Leader X (Challenge Mode) at the same spot -> one marker with Normal / Challenge tabs."""
    spots = {}
    for m in ms:
        if m["category"] in ("gym", "trainer") and m.get("party"):
            spots.setdefault((m.get("map"), m["x"], m["y"]), []).append(m)
    for group in spots.values():
        if len(group) < 2:
            continue
        base = next((m for m in group if "(" not in m["title"]), None)
        if not base:
            continue
        others = [m for m in group if m is not base and m["title"].startswith(base["title"] + " (")]
        if not others:
            continue
        base["label"] = "Normal Mode"
        for m in others:
            lab = m["title"][len(base["title"]) + 2:-1]
            base.setdefault("variants", []).append({"label": lab, "party": m["party"], "double": m.get("double", False),
                                                    **({"note": m["details"]} if m.get("details") else {})})
            ms.remove(m)
    order = {"Challenge Mode": 0, "Rematch": 1, "Rematch, Challenge Mode": 2}
    for m in ms:
        if m.get("label") in ("Normal / Easy", "Normal Mode") and m.get("variants"):
            m["label"] = "Normal Mode"
            m["variants"].sort(key=lambda v: order.get(v["label"], 9))


def apply_avail_hints(data, game):
    ms = data["markers"]
    if game == "frlg":
        merge_frlg_mode_markers(ms)
    if game == "frlg" and not any(m["id"] == "kanto:SilphCo_7F:linkbracelet" for m in ms):
        rival = next(m for m in ms if m["id"].startswith("kanto:SilphCo_7F:story:"))
        ms.append({"id": "kanto:SilphCo_7F:linkbracelet", "layer": rival["layer"], "category": "npc", "giftNpc": True,
                   "title": "Gift: Link Bracelet", "map": rival["map"], "x": rival["x"] + 16, "y": rival["y"],
                   "details": "Your rival gives you the Link Bracelet right after your Silph Co. 7F battle "
                              "(SilphCo_7F_EventScript_RivalGivesLinkBracelet). It evolves the Pokémon that "
                              "normally evolve by trade, without trading."})
    for m in ms:
        # hidden items with ITEM_NONE are Game Corner coins (flag ..._COINS_n; data/scripts/obtain_item.inc)
        cm = re.match(r"^(.*Hidden: )\?+ ×(\d+)$", m.get("title", ""))
        if game == "frlg" and cm:
            m["title"] = f"{cm.group(1)}{cm.group(2)} Coins"
            m["details"] = f"{cm.group(2)} hidden coins on the floor. You need the Coin Case to pick them up."
        for key, hint in AVAIL_HINTS[game].items():
            if m["id"] == key or (key.endswith(":") and m["id"].startswith(key) and m.get("category") == "pokemon"):
                m.update(hint)
                if str(hint.get("availableFrom", "")).startswith("p") and not m["title"].endswith(", postgame)"):
                    m["title"] = re.sub(r"\)$", ", postgame)", m["title"])


EMERALD_GIFT_TIMING = {
    "MAP_DEWFORD_TOWN_HALL:gift:1": ("after Norman", "This man only appears in Dewford Hall after you beat Norman "
                                     "(FLAG_HIDE_DEWFORD_HALL_SLUDGE_BOMB_MAN is cleared in the Petalburg Gym)."),
    "MAP_MAUVILLE_CITY:gift:1": ("after Norman", "Wattson waits outside in Mauville and gives you this after you beat Norman."),
    "MAP_MAUVILLE_CITY:gift:2": ("after New Mauville", "Wattson's reward for switching off the New Mauville generator."),
    "MAP_FALLARBOR_TOWN_COZMOS_HOUSE:gift:1": ("for the Meteorite", "Professor Cozmo is home after Mt. Chimney and trades this for the Meteorite."),
    "MAP_RUSTBORO_CITY_DEVON_CORP_3F:gift:1": ("after the Letter", "Mr. Stone gives this once you have delivered his Letter to Steven."),
    "MAP_RUSTBORO_CITY_DEVON_CORP_3F:gift:2": ("after the Letter", "Mr. Stone gives this once you have delivered his Letter to Steven."),
    "MAP_RUSTBORO_CITY:gift:1": ("after Rusturf Tunnel", "The Devon researcher gives this when you bring back the Devon Goods."),
    "MAP_ROUTE116:gift:1": ("after the Oceanic Museum", "This Devon employee appears after you deliver the goods in Slateport."),
    "MAP_ROUTE104:gift:2": ("after the Dynamo Badge", "This florist appears once you have met the flower shop owner and have the Dynamo Badge."),
}


def fix_emerald_data():
    """ROM-verified corrections to the Emerald Essence map/dex data (idempotent)."""
    mp, dp = DATA / "emerald" / "map.js", DATA / "emerald" / "dex.js"
    data = _fix_text(load_js(mp, "map"))
    ms = data["markers"]
    # The Mystery Gift man (gfx 223) in every Pokémon Center 2F only hands out an Eon Ticket through
    # a Mystery Event, which the game cannot receive without link hardware: not a real gift.
    ms[:] = [m for m in ms if not ((m.get("sprite") or "").endswith("/ow/223.png") and m.get("giftNpc"))]
    # Battle Frontier PC 1F: Sharon (gfx 40) gives all four event items at once (ROM 0267C4D).
    bf = "MAP_BATTLE_FRONTIER_POKEMON_CENTER_1F"
    sharon = [m for m in ms if m["id"].startswith(bf + ":gift:") and (m.get("sprite") or "").endswith("/ow/40.png")]
    if sharon and not any(m["id"] == bf + ":sharon" for m in ms):
        first = sharon[0]
        ms[:] = [m for m in ms if m not in sharon]
        ms.append({**first, "id": bf + ":sharon", "title": "Gift: Eon Ticket, Old Sea Map, MysticTicket, AuroraTicket",
                   "details": "Sharon gives all four event items for free: Eon Ticket (Southern Island), Old Sea Map "
                              "(Faraway Island), MysticTicket (Navel Rock) and AuroraTicket (Birth Island)."})
    for m in ms:
        if m["id"] == bf + ":gift:1" and m.get("species") == "Jirachi":
            m["title"] = "Gift Jirachi (Lv. 70)"
            m["details"] = ("Greg gives Jirachi once you have the Hoenn Pokédex diploma "
                            "(complete the Hoenn Dex and get the diploma in Lilycove City).")
        if m["id"].startswith("MAP_LITTLEROOT_TOWN_") and m["id"].endswith("_1F:gift:1") and m.get("itemId") == 189:
            who = "Brendan" if "BRENDANS" in m["id"] else "May"
            m["title"] = f"Gift: Amulet Coin (if you play as {who})"
            m["details"] = "Mom gives this after you win Norman's Balance Badge. Doubles prize money if the holder battles."
        # Gift NPCs that are hidden or locked until a story event (vanilla decomp flags, same in Essence).
        when = EMERALD_GIFT_TIMING.get(m["id"])
        if when and not m["title"].endswith(f" ({when[0]})"):
            m["title"] = f"{m['title']} ({when[0]})"
            m["details"] = f"{when[1]} {m.get('details') or ''}".strip()
    # Desert Underpass is not drawn on the map (excluded layout); its entrance is the far end of the
    # Fossil Maniac's tunnel (tile 6,1), which the ROM walls off until FLAG_SYS_GAME_CLEAR (0x864).
    if not any(m["id"].startswith("MAP_DESERT_UNDERPASS:") for m in ms):
        tun = next(z for L in data["layers"] for z in L.get("zones", []) if z.get("id") == "MAP_ROUTE114_FOSSIL_MANIACS_TUNNEL")
        x, y = tun["x"] + 6 * 16 + 8, tun["y"] + 1 * 16 + 8
        base = {"layer": "hoenn", "map": "Desert Underpass", "y": y}
        ms.append({**base, "id": "MAP_DESERT_UNDERPASS:starters", "category": "pokemon", "x": x - 10,
                   "title": "Desert Underpass: 2 starters (Lv. 5)", "icon": "assets/sprites/items/pokeball.png",
                   "details": "After you enter the Hall of Fame, the wall at the back of the Fossil Maniac's tunnel opens into the "
                              "Desert Underpass. Two Poké Balls there hold the two Hoenn starters you did not pick, at Lv. 5."})
        ms.append({**base, "id": "MAP_DESERT_UNDERPASS:fossil", "category": "npc", "x": x + 10, "giftNpc": True,
                   "title": "Desert Underpass: the other fossil", "icon": "assets/sprites/items/clawfossil.png",
                   "details": "The fossil you left behind in Mirage Tower (Root Fossil or Claw Fossil). After the Hall of Fame only."})
    apply_avail_hints(data, "emerald")
    merge_emerald_duplicates(ms)
    data["meta"]["totalMarkers"] = len(ms)
    write_js(mp, "emerald", "map", data)
    dex = _fix_text(load_js(dp, "dex"))
    for s in dex.get("species", []):
        s["gender"] = GENDER_TEXT.get(s.get("gender"), s.get("gender"))
    write_js(dp, "emerald", "dex", dex)
    fp = DATA / "frlg" / "dex.js"
    write_js(fp, "frlg", "dex", _fix_text(load_js(fp, "dex")))
    print("emerald: data fixes applied,", len(ms), "markers")


def finalize_emerald():
    p = DATA / "emerald" / "map.js"
    if not p.exists():
        return
    data = load_js(p, "map")
    tile_layers("emerald", data["layers"])
    write_js(p, "emerald", "map", data)
    fix_emerald_data()
    print("emerald: map.js updated", len(data["markers"]), "markers")


def refix_frlg_map_js():
    """Apply fix_frlg_trainers to the existing frlg/map.js without re-cutting tiles."""
    p = DATA / "frlg" / "map.js"
    data = load_js(p, "map")
    dex = load_js(DATA / "frlg" / "dex.js", "dex")
    sp_by_norm = {norm(x["name"]): x["name"] for x in dex["species"]}
    mv_by_norm = {norm(x): x for x in dex["moves"]}
    fix_frlg_trainers(data, lambda n: sp_by_norm.get(norm(n), n), lambda n: mv_by_norm.get(norm(n), n), dex.get("tms"))
    apply_avail_hints(data, "frlg")
    data["meta"]["totalMarkers"] = len(data["markers"])
    write_js(p, "frlg", "map", data)


if __name__ == "__main__":
    if "--avail-hints-frlg" in sys.argv:
        _p = DATA / "frlg" / "map.js"
        _d = load_js(_p, "map")
        apply_avail_hints(_d, "frlg")
        write_js(_p, "frlg", "map", _d)
        sys.exit()
    if "--fix-emerald" in sys.argv:
        fix_emerald_data()
        sys.exit()
    if "--fix-frlg-trainers" in sys.argv:
        refix_frlg_map_js()
        sys.exit()
    finalize_frlg()
    finalize_emerald()
