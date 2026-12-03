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
    meta = data["meta"]
    meta.update({"id": "frlg", "game": "Pokémon FireRed & LeafGreen+", "short": "FRLG+", "region": "Kanto",
                 "versions": ["FR", "LG"]})
    relayout_frlg(data)
    tile_layers("frlg", data["layers"])
    write_js(DATA / "frlg" / "map.js", "frlg", "map", data)
    print("frlg: map.js written", len(data["markers"]), "markers")


def finalize_emerald():
    p = DATA / "emerald" / "map.js"
    if not p.exists():
        return
    data = load_js(p, "map")
    tile_layers("emerald", data["layers"])
    write_js(p, "emerald", "map", data)
    print("emerald: map.js updated", len(data["markers"]), "markers")


if __name__ == "__main__":
    finalize_frlg()
    finalize_emerald()
