"""Move interiors / dungeons of the FRLG+ map next to the door you enter them from.

build_map_data.py renders each FRLG+ layer as one big picture with dungeons parked
wherever there was space. This pass cuts every non-overworld map out of that picture,
groups maps that are linked by warps into a block, and places each block in the
nearest free spot to its entrance (MapGenie style). It also produces connector lines
from each entrance to its block. Markers, zones, warp targets and quick jumps are
shifted along with the maps they sit on.
"""
import json
from collections import defaultdict, deque
from pathlib import Path

import numpy as np
from PIL import Image

Image.MAX_IMAGE_PIXELS = None

CELL = 16  # px per metatile
MARGIN = 110  # cells of free space added around the overworld for insets
GAP = 2  # cells kept free around every map
BG = (15, 23, 42)


def load_decomp_maps(maps_dir):
    out = {}
    for p in Path(maps_dir).glob("*/map.json"):
        try:
            d = json.loads(p.read_text(encoding="utf-8"))
        except Exception:
            continue
        if "id" not in d:
            continue
        out[d["id"]] = {
            "type": d.get("map_type", ""),
            "conn": [(c["direction"], int(c["offset"]), c["map"]) for c in (d.get("connections") or []) if isinstance(c, dict)],
            "warps": [(w["x"], w["y"], w["dest_map"]) for w in (d.get("warp_events") or [])],
        }
    return out


def shelf_pack(items, max_w, gap):
    out, x, y, row_h, W = {}, 0, 0, 0, 0
    for key, w, h in items:
        if x > 0 and x + w > max_w:
            x, y, row_h = 0, y + row_h + gap, 0
        out[key] = (x, y)
        x += w + gap
        row_h = max(row_h, h)
        W = max(W, x)
    return out, W, y + row_h


def relayout_layer(layer, markers, quick_jumps, dmaps, src_img, out_img, seeds):
    zones = {z["id"]: z for z in layer["zones"]}
    cells = {zid: (z["x"] // CELL, z["y"] // CELL, -(-z["w"] // CELL), -(-z["h"] // CELL)) for zid, z in zones.items()}

    def alias(t):
        # FRLG routes connect to MAP_SAFFRON_CITY_CONNECTION, drawn as MAP_SAFFRON_CITY
        if t not in zones and t.endswith("_CONNECTION") and t[: -len("_CONNECTION")] in zones:
            return t[: -len("_CONNECTION")]
        return t

    def cardinal(zid):
        for d, off, t in dmaps.get(zid, {}).get("conn", []):
            t = alias(t)
            if d in ("up", "down", "left", "right") and t in zones:
                yield t

    # fixed overworld: cardinal BFS from the seed towns
    fixed = set()
    q = deque([s for s in seeds if s in zones])
    fixed |= set(q)
    while q:
        k = q.popleft()
        for t in cardinal(k):
            if t not in fixed:
                fixed.add(t)
                q.append(t)
    movable = set(zones) - fixed

    # blocks = warp/cardinal-connected groups of movable maps
    adj = defaultdict(set)
    for k in movable:
        for t in cardinal(k):
            if t in movable:
                adj[k].add(t), adj[t].add(k)
        for _, _, t in dmaps.get(k, {}).get("warps", []):
            if t in movable and t != k:
                adj[k].add(t), adj[t].add(k)
    blocks, seen = [], set()
    for k in sorted(movable):
        if k in seen:
            continue
        comp, q = [], deque([k])
        seen.add(k)
        while q:
            x = q.popleft()
            comp.append(x)
            for y in sorted(adj[x]):
                if y not in seen:
                    seen.add(y)
                    q.append(y)
        # keep cardinally-joined maps (Safari Zone quadrants...) in their current arrangement
        sub_of, subs = {}, []
        for z in comp:
            if z in sub_of:
                continue
            grp, q2 = [z], deque([z])
            sub_of[z] = len(subs)
            while q2:
                a = q2.popleft()
                for b in cardinal(a):
                    if b in comp and b not in sub_of:
                        sub_of[b] = len(subs)
                        grp.append(b)
                        q2.append(b)
            x0 = min(cells[g][0] for g in grp)
            y0 = min(cells[g][1] for g in grp)
            x1 = max(cells[g][0] + cells[g][2] for g in grp)
            y1 = max(cells[g][1] + cells[g][3] for g in grp)
            subs.append({"maps": {g: (cells[g][0] - x0, cells[g][1] - y0) for g in grp}, "w": x1 - x0, "h": y1 - y0})
        area = sum(s["w"] * s["h"] for s in subs)
        maxw = max(30, int(area ** 0.5 * 1.5), max(s["w"] for s in subs))
        order = sorted(range(len(subs)), key=lambda i: -subs[i]["h"])
        pos, bw, bh = shelf_pack([(i, subs[i]["w"], subs[i]["h"]) for i in order], maxw, GAP)
        rel = {}
        for i, (px, py) in pos.items():
            for g, (gx, gy) in subs[i]["maps"].items():
                rel[g] = (px + gx, py + gy)
        blocks.append({"maps": rel, "w": bw, "h": bh})
    block_of = {g: bi for bi, b in enumerate(blocks) for g in b["maps"]}

    # canvas & occupancy
    W0 = max(c[0] + c[2] for c in cells.values())
    H0 = max(c[1] + c[3] for c in cells.values())
    CW, CH = W0 + 2 * MARGIN, H0 + 2 * MARGIN
    occ = np.zeros((CH, CW), dtype=np.int32)
    new_cell = {}

    def occupy(z, X, Y):
        _, _, w, h = cells[z]
        new_cell[z] = (X, Y)
        occ[max(Y - GAP, 0):Y + h + GAP, max(X - GAP, 0):X + w + GAP] = 1

    for z in fixed:
        x, y, _, _ = cells[z]
        occupy(z, x + MARGIN, y + MARGIN)

    def place_near(bi, ax, ay):
        b = blocks[bi]
        w, h = b["w"], b["h"]
        integ = np.pad(occ, ((1, 0), (1, 0))).cumsum(0).cumsum(1)
        for R in (20, 40, 80, 160, 100000):
            x0, x1 = max(0, int(ax - w - R)), min(CW - w, int(ax + R))
            y0, y1 = max(0, int(ay - h - R)), min(CH - h, int(ay + R))
            if x1 < x0 or y1 < y0:
                continue
            X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1))
            s = integ[Y + h, X + w] - integ[Y, X + w] - integ[Y + h, X] + integ[Y, X]
            free = s == 0
            if not free.any():
                continue
            dx = np.maximum(np.maximum(X - ax, ax - (X + w)), 0)
            dy = np.maximum(np.maximum(Y - ay, ay - (Y + h)), 0)
            cost = np.hypot(dx, dy) + 0.08 * np.hypot(X + w / 2 - ax, Y + h / 2 - ay)
            cost[~free] = np.inf
            i = np.unravel_index(np.argmin(cost), cost.shape)
            BX, BY = int(X[i]), int(Y[i])
            b["at"] = (BX, BY)
            for g, (gx, gy) in b["maps"].items():
                occupy(g, BX + gx, BY + gy)
            return True
        return False

    # entrances: warp from a placed map (tile x,y) into a map of the block
    into = defaultdict(list)  # dest map -> [(src map, x, y)]
    for srcm, d in dmaps.items():
        for wx, wy, t in d["warps"]:
            into[t].append((srcm, wx, wy))

    def entrances(bi):
        """Doors on already-placed maps that lead into the block, also through maps
        that are not drawn on this layer (entrance halls, gatehouses), up to 3 hops."""
        out = []
        frontier = set(blocks[bi]["maps"])
        visited = set(frontier)
        for _hop in range(3):
            nxt = set()
            for t in frontier:
                for srcm, wx, wy in into.get(t, []):
                    if srcm in blocks[bi]["maps"]:
                        continue
                    if srcm in new_cell:
                        X, Y = new_cell[srcm]
                        out.append((srcm, X + wx + 0.5, Y + wy + 0.5, srcm in fixed))
                    elif srcm not in zones and srcm not in visited:
                        visited.add(srcm)
                        nxt.add(srcm)
            if out:
                break
            frontier = nxt
        out.sort(key=lambda e: not e[3])  # prefer doors on the overworld
        return out

    unplaced = set(range(len(blocks)))
    anchors = {}
    while True:
        wave = [(bi, e[0]) for bi in unplaced for e in entrances(bi)[:1]]
        if not wave:
            break
        wave.sort(key=lambda t: -(blocks[t[0]]["w"] * blocks[t[0]]["h"]))
        for bi, _ in wave:
            e = entrances(bi)
            if e and place_near(bi, e[0][1], e[0][2]):
                anchors[bi] = e[0]
                unplaced.discard(bi)
    for bi in sorted(unplaced, key=lambda b: -(blocks[b]["w"] * blocks[b]["h"])):
        # no door from a placed map (ferry islands, dive spots): stay close to where it was
        x0 = min(cells[g][0] - blocks[bi]["maps"][g][0] for g in blocks[bi]["maps"]) + MARGIN
        y0 = min(cells[g][1] - blocks[bi]["maps"][g][1] for g in blocks[bi]["maps"]) + MARGIN
        place_near(bi, x0 + blocks[bi]["w"] / 2, y0 + blocks[bi]["h"] / 2)

    # crop to content
    minx = min(x for x, y in new_cell.values()) - 4
    miny = min(y for x, y in new_cell.values()) - 4
    maxx = max(new_cell[z][0] + cells[z][2] for z in new_cell) + 4
    maxy = max(new_cell[z][1] + cells[z][3] for z in new_cell) + 4
    delta = {z: ((new_cell[z][0] - minx) * CELL - zones[z]["x"], (new_cell[z][1] - miny) * CELL - zones[z]["y"]) for z in new_cell}
    fixed_delta = ((MARGIN - minx) * CELL, (MARGIN - miny) * CELL)

    # image
    src = np.asarray(Image.open(src_img).convert("RGB"))
    canvas = np.zeros(((maxy - miny) * CELL, (maxx - minx) * CELL, 3), dtype=np.uint8)
    canvas[:] = BG
    for z, (dx, dy) in delta.items():
        zz = zones[z]
        x, y, w, h = zz["x"], zz["y"], zz["w"], zz["h"]
        crop = src[y:y + h, x:x + w]
        canvas[y + dy:y + dy + crop.shape[0], x + dx:x + dx + crop.shape[1]] = crop
        if z in movable:
            c = (100, 116, 139)
            X0, Y0, X1, Y1 = x + dx - 2, y + dy - 2, x + dx + w + 1, y + dy + h + 1
            canvas[Y0:Y0 + 2, X0:X1] = c
            canvas[Y1 - 1:Y1 + 1, X0:X1] = c
            canvas[Y0:Y1, X0:X0 + 2] = c
            canvas[Y0:Y1, X1 - 1:X1 + 1] = c
    Path(out_img).parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(canvas).save(out_img, optimize=True)

    def shift(x, y):
        for z, zz in zones.items():
            if zz["x"] <= x < zz["x"] + zz["w"] and zz["y"] <= y < zz["y"] + zz["h"]:
                return x + delta[z][0], y + delta[z][1]
        return x + fixed_delta[0], y + fixed_delta[1]

    lid = layer["id"]
    for m in markers:
        if m.get("layer") == lid:
            m["x"], m["y"] = shift(m["x"], m["y"])
        tp = m.get("targetPoint")
        if tp and tp.get("layer") == lid:
            tp["x"], tp["y"] = shift(tp["x"], tp["y"])
    for qj in quick_jumps:
        if qj.get("layer") == lid:
            qj["x"], qj["y"] = shift(qj["x"], qj["y"])
    for z, zz in zones.items():
        zz["x"] += delta[z][0]
        zz["y"] += delta[z][1]
        if z in movable:
            zz["inset"] = True

    connectors = []
    for bi, (srcz, ax, ay, _) in anchors.items():
        b = blocks[bi]
        BX, BY = b["at"]
        bx0, by0 = (BX - minx) * CELL, (BY - miny) * CELL
        bx1, by1 = bx0 + b["w"] * CELL, by0 + b["h"] * CELL
        sx, sy = (ax - minx) * CELL, (ay - miny) * CELL
        tx, ty = min(max(sx, bx0), bx1), min(max(sy, by0), by1)
        first = sorted(b["maps"])[0]
        connectors.append({"from": [int(sx), int(sy)], "to": [int(tx), int(ty)], "name": zones[first]["name"],
                           "box": [bx0, by0, bx1 - bx0, by1 - by0]})
    layer["connectors"] = connectors
    layer["width"], layer["height"] = canvas.shape[1], canvas.shape[0]
    return len(blocks), len(anchors)
