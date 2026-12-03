"""Map headers, events, scripts and tile rendering for Emerald-based ROMs."""

import json
import struct

import numpy as np

from rom import DECOMP, palette_from_bytes

# ---------------------------------------------------------------------------
# Map groups / headers
# ---------------------------------------------------------------------------


def decomp_map_groups():
    mg = json.load(open(DECOMP / "data" / "maps" / "map_groups.json"))
    return [mg[g] for g in mg["group_order"]]


def locate_map_groups(rom, group_sizes):
    """Find gMapGroups: len(group_sizes) pointers, each to an array of map header pointers."""
    n = len(group_sizes)
    for o in range(0x300000, rom.n - n * 4, 4):
        p0 = rom.ptr(o)
        if p0 is None:
            continue
        ok = True
        for gi in range(n):
            gp = rom.ptr(o + gi * 4)
            if gp is None:
                ok = False
                break
            # each group entry must be a map header pointer whose layout ptr is valid
            for k in (0, group_sizes[gi] - 1):
                hp = rom.ptr(gp + 4 * k)
                if hp is None or rom.ptr(hp) is None or rom.ptr(hp + 4) is None:
                    ok = False
                    break
            if not ok:
                break
        if ok:
            return o
    raise RuntimeError("map groups not found")


def read_header(rom, hp):
    return {
        "layout": rom.ptr(hp), "events": rom.ptr(hp + 4), "scripts": rom.ptr(hp + 8),
        "connections": rom.ptr(hp + 12), "music": rom.u16(hp + 16), "layoutId": rom.u16(hp + 18),
        "mapsec": rom.u8(hp + 20), "cave": rom.u8(hp + 21), "weather": rom.u8(hp + 22), "mapType": rom.u8(hp + 23),
    }


def read_layout(rom, lp):
    w, h = rom.s32(lp), rom.s32(lp + 4)
    mp = rom.ptr(lp + 12)
    blocks = np.frombuffer(rom.b, dtype="<u2", count=w * h, offset=mp).reshape(h, w).copy()
    return {"w": w, "h": h, "blocks": blocks, "primary": rom.ptr(lp + 16), "secondary": rom.ptr(lp + 20)}


DIRS = {1: "down", 2: "up", 3: "left", 4: "right", 5: "dive", 6: "emerge"}


def read_connections(rom, cp):
    if cp is None:
        return []
    cnt = rom.s32(cp)
    arr = rom.ptr(cp + 4)
    out = []
    if arr is None or cnt > 16:
        return out
    for i in range(cnt):
        o = arr + 12 * i
        out.append({"dir": DIRS.get(rom.u8(o), "?"), "offset": rom.s32(o + 4), "group": rom.u8(o + 8), "num": rom.u8(o + 9)})
    return out


def read_events(rom, ep):
    if ep is None:
        return {"objects": [], "warps": [], "coords": [], "bgs": []}
    no, nw, nc, nb = rom.b[ep:ep + 4]
    po, pw, pc, pb = (rom.ptr(ep + 4 + 4 * k) for k in range(4))
    objs, warps, coords, bgs = [], [], [], []
    for i in range(no):
        o = po + 24 * i
        objs.append({"idx": i, "localId": rom.u8(o), "gfx": rom.u8(o + 1), "x": rom.s16(o + 4), "y": rom.s16(o + 6),
                     "elev": rom.u8(o + 8), "movement": rom.u8(o + 9), "trainerType": rom.u16(o + 12),
                     "sight": rom.u16(o + 14), "script": rom.ptr(o + 16), "flag": rom.u16(o + 20)})
    for i in range(nw):
        o = pw + 8 * i
        warps.append({"idx": i, "x": rom.s16(o), "y": rom.s16(o + 2), "warpId": rom.u8(o + 5), "num": rom.u8(o + 6), "group": rom.u8(o + 7)})
    for i in range(nc):
        o = pc + 16 * i
        coords.append({"x": rom.u16(o), "y": rom.u16(o + 2), "var": rom.u16(o + 6), "script": rom.ptr(o + 12)})
    for i in range(nb):
        o = pb + 12 * i
        kind = rom.u8(o + 5)
        e = {"x": rom.u16(o), "y": rom.u16(o + 2), "kind": kind}
        if kind == 7:
            e["item"] = rom.u16(o + 8)
            e["hiddenId"] = rom.u16(o + 10)
        elif kind < 5:
            e["script"] = rom.ptr(o + 8)
        bgs.append(e)
    return {"objects": objs, "warps": warps, "coords": coords, "bgs": bgs}


def map_script_entries(rom, sp):
    """Map scripts table: (type u8, ptr) list terminated by 0. Types 2/4 point to tables of (var,val,ptr)."""
    out = []
    if sp is None:
        return out
    o = sp
    for _ in range(16):
        typ = rom.u8(o)
        if typ == 0:
            break
        p = rom.ptr(o + 1) if True else None
        v = struct.unpack_from("<I", rom.b, o + 1)[0]
        p = v - 0x08000000 if rom.is_ptr(v) else None
        o += 5
        if p is None:
            continue
        if typ in (2, 4):
            q = p
            for _ in range(32):
                var = rom.u16(q)
                if var == 0:
                    break
                sp2 = rom.ptr(q + 4)
                if sp2 is not None:
                    out.append(sp2)
                q += 8
        else:
            out.append(p)
    return out


# ---------------------------------------------------------------------------
# Script walker (Emerald script bytecode)
# ---------------------------------------------------------------------------

# Argument byte-lengths for script opcodes 0x00-0xE2 (pokeemerald).
ARGLEN = {
    0x00: 0, 0x01: 0, 0x02: 0, 0x03: 0, 0x04: 4, 0x05: 4, 0x06: 5, 0x07: 5, 0x08: 1, 0x09: 1, 0x0A: 2, 0x0B: 2,
    0x0C: 0, 0x0D: 0, 0x0E: 1, 0x0F: 5, 0x10: 2, 0x11: 5, 0x12: 5, 0x13: 5, 0x14: 2, 0x15: 8, 0x16: 4, 0x17: 4,
    0x18: 4, 0x19: 4, 0x1A: 4, 0x1B: 2, 0x1C: 2, 0x1D: 5, 0x1E: 5, 0x1F: 5, 0x20: 8, 0x21: 4, 0x22: 4, 0x23: 4,
    0x24: 4, 0x25: 2, 0x26: 4, 0x27: 0, 0x28: 2, 0x29: 2, 0x2A: 2, 0x2B: 2, 0x2C: 4, 0x2D: 0, 0x2E: 0, 0x2F: 2,
    0x30: 0, 0x31: 2, 0x32: 0, 0x33: 3, 0x34: 2, 0x35: 0, 0x36: 2, 0x37: 1, 0x38: 1, 0x39: 7, 0x3A: 7, 0x3B: 7,
    0x3C: 2, 0x3D: 7, 0x3E: 7, 0x3F: 7, 0x40: 7, 0x41: 7, 0x42: 4, 0x43: 0, 0x44: 4, 0x45: 4, 0x46: 4, 0x47: 4,
    0x48: 2, 0x49: 4, 0x4A: 4, 0x4B: 2, 0x4C: 2, 0x4D: 2, 0x4E: 2, 0x4F: 6, 0x50: 8, 0x51: 2, 0x52: 4, 0x53: 2,
    0x54: 4, 0x55: 2, 0x56: 4, 0x57: 6, 0x58: 4, 0x59: 4, 0x5A: 0, 0x5B: 3, 0x5D: 0, 0x5E: 0, 0x5F: 0,
    0x60: 2, 0x61: 2, 0x62: 2, 0x63: 6, 0x64: 2, 0x65: 3, 0x66: 0, 0x67: 4, 0x68: 0, 0x69: 0, 0x6A: 0, 0x6B: 0,
    0x6C: 0, 0x6D: 0, 0x6E: 2, 0x6F: 4, 0x70: 5, 0x71: 5, 0x72: 0, 0x73: 4, 0x74: 4, 0x75: 4, 0x76: 0, 0x77: 1,
    0x78: 4, 0x79: 14, 0x7A: 2, 0x7B: 4, 0x7C: 2, 0x7D: 3, 0x7E: 1, 0x7F: 3, 0x80: 3, 0x81: 3, 0x82: 3, 0x83: 3,
    0x84: 3, 0x85: 5, 0x86: 4, 0x87: 4, 0x88: 4, 0x89: 2, 0x8A: 3, 0x8B: 0, 0x8C: 0, 0x8D: 0, 0x8E: 0, 0x8F: 2,
    0x90: 5, 0x91: 5, 0x92: 5, 0x93: 3, 0x94: 2, 0x95: 3, 0x96: 2, 0x97: 1, 0x98: 2, 0x99: 2, 0x9A: 1, 0x9B: 4,
    0x9C: 2, 0x9D: 3, 0x9E: 2, 0x9F: 2, 0xA0: 0, 0xA1: 4, 0xA2: 8, 0xA3: 0, 0xA4: 2, 0xA5: 0, 0xA6: 1, 0xA7: 2,
    0xA8: 5, 0xA9: 4, 0xAA: 8, 0xAB: 2, 0xAC: 4, 0xAD: 4, 0xAE: 0, 0xAF: 4, 0xB0: 4, 0xB1: 7, 0xB2: 0, 0xB3: 2,
    0xB4: 2, 0xB5: 2, 0xB6: 5, 0xB7: 0, 0xB8: 4, 0xB9: 4, 0xBA: 4, 0xBB: 5, 0xBC: 5, 0xBD: 4, 0xBE: 4, 0xBF: 5,
    0xC0: 2, 0xC1: 2, 0xC2: 2, 0xC3: 1, 0xC4: 7, 0xC5: 0, 0xC6: 3, 0xC7: 1, 0xC8: 4, 0xC9: 0, 0xCA: 0, 0xCB: 0,
    0xCC: 5, 0xCD: 2, 0xCE: 2, 0xCF: 0, 0xD0: 2, 0xD1: 7, 0xD2: 3, 0xD3: 2, 0xD4: 0, 0xD5: 2, 0xD6: 0, 0xD7: 7,
    0xD8: 0, 0xD9: 0, 0xDA: 0, 0xDB: 4, 0xDC: 1, 0xDD: 3, 0xDE: 3, 0xDF: 4, 0xE0: 7, 0xE1: 3, 0xE2: 5,
}
TRAINERBATTLE_PTRS = {0: 2, 1: 3, 2: 3, 3: 1, 4: 3, 5: 2, 6: 4, 7: 3, 8: 4, 9: 2, 10: 2, 11: 2, 12: 2}
TERMINAL = {0x02, 0x03, 0x05, 0x08, 0x0C, 0x0D, 0xB9}


def walk_script(rom, start, max_nodes=4000):
    """Follow a script (incl. calls/gotos) and collect interesting commands.

    Returns dict with: trainers [ids], items_found/items_given [(item, qty)], mons [(species, level)],
    wild [(species, level)], marts [[items]], trades, flags set.
    """
    res = {"trainers": [], "find": [], "give": [], "givemon": [], "wild": [], "marts": [], "egg": [], "decor": []}
    seen = set()
    stack = [start]
    visited = 0
    while stack and visited < max_nodes:
        pc = stack.pop()
        if pc is None or pc in seen or not (0 <= pc < rom.n):
            continue
        seen.add(pc)
        vars_ = {}
        while visited < max_nodes:
            visited += 1
            op = rom.b[pc]
            if op == 0x5C:  # trainerbattle
                typ = rom.u8(pc + 1)
                trainer = rom.u16(pc + 2)
                res["trainers"].append((trainer, typ))
                nptr = TRAINERBATTLE_PTRS.get(typ, 2)
                ptrs = [rom.ptr(pc + 6 + 4 * k) for k in range(nptr)]
                # the event script pointer (continue-script variants) is the last pointer
                if typ in (1, 2, 6, 8):
                    stack.append(ptrs[-1])
                pc += 6 + 4 * nptr
                continue
            if op not in ARGLEN:
                break
            al = ARGLEN[op]
            a = pc + 1
            if op == 0x1A or op == 0x16:  # setorcopyvar / setvar
                vars_[rom.u16(a)] = rom.u16(a + 2)
            elif op == 0x09 or op == 0x08:  # callstd / gotostd
                std = rom.u8(a)
                item, qty = vars_.get(0x8000), vars_.get(0x8001, 1)
                if std == 0 and item:
                    res["give"].append((item, qty))
                elif std == 1 and item:
                    res["find"].append((item, qty))
                elif std == 7 and item:
                    res["decor"].append(item)
            elif op == 0x0A or op == 0x0B:
                std = rom.u8(a + 1)
            elif op == 0x44:  # additem
                res["give"].append((rom.u16(a), rom.u16(a + 2)))
            elif op == 0x79:  # givemon
                res["givemon"].append((rom.u16(a), rom.u8(a + 2), rom.u16(a + 3)))
            elif op == 0x7A:
                res["egg"].append(rom.u16(a))
            elif op == 0xB6:  # setwildbattle
                res["wild"].append((rom.u16(a), rom.u8(a + 2), rom.u16(a + 3)))
            elif op == 0x86:  # pokemart
                lp = rom.ptr(a)
                if lp is not None:
                    lst = []
                    q = lp
                    while rom.u16(q) != 0 and len(lst) < 64:
                        lst.append(rom.u16(q))
                        q += 2
                    res["marts"].append(lst)
            if op in (0x04, 0x05):
                stack.append(rom.ptr(a))
            elif op in (0x06, 0x07):
                stack.append(rom.ptr(a + 1))
            if op in TERMINAL:
                break
            pc += 1 + al
    return res


# ---------------------------------------------------------------------------
# Tilesets / rendering
# ---------------------------------------------------------------------------

NUM_TILES_PRIMARY = 512
NUM_METATILES_PRIMARY = 512
NUM_PALS_PRIMARY = 6


class TilesetCache:
    def __init__(self, rom):
        self.rom = rom
        self.tiles = {}
        self.pals = {}
        self.mt_cache = {}

    def _tiles(self, tp):
        if tp in self.tiles:
            return self.tiles[tp]
        rom = self.rom
        comp = rom.u8(tp)
        gp = rom.ptr(tp + 4)
        if comp:
            data = rom.lz77(gp)
        else:
            data = rom.b[gp:gp + 0x4000 * 2]
        n = len(data) // 32
        arr = np.frombuffer(data[:n * 32], dtype=np.uint8).reshape(n, 8, 4)
        px = np.empty((n, 8, 8), dtype=np.uint8)
        px[:, :, 0::2] = arr & 0xF
        px[:, :, 1::2] = arr >> 4
        self.tiles[tp] = px
        return px

    def _pals(self, tp):
        if tp in self.pals:
            return self.pals[tp]
        pp = self.rom.ptr(tp + 8)
        pals = np.array([palette_from_bytes(self.rom.b[pp + 32 * i:pp + 32 * i + 32]) for i in range(16)], dtype=np.uint8)
        self.pals[tp] = pals
        return pals

    def metatiles(self, primary, secondary):
        """Return (N,16,16,3) RGB uint8 array of all metatiles for this tileset pair."""
        key = (primary, secondary)
        if key in self.mt_cache:
            return self.mt_cache[key]
        rom = self.rom
        t1 = self._tiles(primary)
        t2 = self._tiles(secondary) if secondary else np.zeros((1, 8, 8), np.uint8)
        tiles = np.zeros((1024, 8, 8), dtype=np.uint8)
        tiles[:min(512, len(t1))] = t1[:512]
        n2 = min(512, len(t2))
        tiles[512:512 + n2] = t2[:n2]
        pals = np.zeros((16, 16, 3), dtype=np.uint8)
        pals[:NUM_PALS_PRIMARY] = self._pals(primary)[:NUM_PALS_PRIMARY]
        if secondary:
            pals[NUM_PALS_PRIMARY:13] = self._pals(secondary)[NUM_PALS_PRIMARY:13]
        backdrop = pals[0, 0]
        mt_p = rom.ptr(primary + 12)
        mt_s = rom.ptr(secondary + 12) if secondary else None
        out = np.zeros((1024, 16, 16, 3), dtype=np.uint8)
        for mid in range(1024):
            if mid < 512:
                base = mt_p + mid * 16
            else:
                if mt_s is None:
                    break
                base = mt_s + (mid - 512) * 16
            if base + 16 > rom.n:
                continue
            ents = struct.unpack_from("<8H", rom.b, base)
            img = np.empty((16, 16, 3), dtype=np.uint8)
            img[:] = backdrop
            for layer in range(2):
                for k in range(4):
                    e = ents[layer * 4 + k]
                    ti = e & 0x3FF
                    pal = (e >> 12) & 0xF
                    t = tiles[ti]
                    if e & 0x400:
                        t = t[:, ::-1]
                    if e & 0x800:
                        t = t[::-1, :]
                    ox, oy = (k & 1) * 8, (k >> 1) * 8
                    region = img[oy:oy + 8, ox:ox + 8]
                    mask = t != 0
                    region[mask] = pals[pal][t[mask]]
            out[mid] = img
        self.mt_cache[key] = out
        return out


def render_layout(cache, layout):
    mts = cache.metatiles(layout["primary"], layout["secondary"])
    ids = layout["blocks"] & 0x3FF
    h, w = ids.shape
    img = mts[ids]  # (h, w, 16, 16, 3)
    return img.transpose(0, 2, 1, 3, 4).reshape(h * 16, w * 16, 3)


# ---------------------------------------------------------------------------
# Overworld object sprites
# ---------------------------------------------------------------------------


def locate_obj_gfx(rom):
    """Find gObjectEventGraphicsInfoPointers by structure: long run of pointers to GraphicsInfo."""
    def is_info(p):
        if p is None or p + 36 > rom.n:
            return False
        tile_tag, pal_tag = rom.u16(p), rom.u16(p + 2)
        w, h = rom.s16(p + 8), rom.s16(p + 10)
        return tile_tag == 0xFFFF and 0x1100 <= pal_tag <= 0x11FF and w % 8 == 0 and h % 8 == 0 and 8 <= w <= 64 and 8 <= h <= 64 \
            and rom.ptr(p + 28) is not None
    # The table has ~239 entries; entry 0 (Brendan) uses palette tag 0x1100. Score candidates.
    best = (0, None)
    for o in range(0x400000, rom.n - 239 * 4, 4):
        p0 = rom.ptr(o)
        if p0 is None or not is_info(p0) or rom.u16(p0 + 2) != 0x1100:
            continue
        p1 = rom.ptr(o + 4)
        if not is_info(p1):
            continue
        score = sum(1 for k in range(239) if is_info(rom.ptr(o + 4 * k)))
        if score > best[0]:
            best = (score, o)
        if score >= 230:
            break
    o = best[1]
    n = 0
    return o, 239


def locate_obj_palettes(rom):
    """sObjectEventSpritePalettes: {ptr, tag(0x11xx), pad} ... terminated by {NULL, 0x11FF}"""
    for o in range(0x400000, rom.n - 16, 4):
        if rom.u16(o + 4) == 0x1103 and rom.u16(o + 12) == 0x1104 and rom.ptr(o) and rom.ptr(o + 8):
            pals = {}
            q = o
            while True:
                tag = rom.u16(q + 4)
                p = rom.ptr(q)
                if p is None or tag == 0x11FF:
                    break
                pals[tag] = palette_from_bytes(rom.b[p:p + 32])
                q += 8
            if len(pals) > 10:
                return pals
    raise RuntimeError("object palettes not found")


def object_sprite(rom, info_p, pals):
    """Return RGBA numpy image of frame 0 (facing down) of an object graphics info."""
    pal_tag = rom.u16(info_p + 2)
    w, h = rom.s16(info_p + 8), rom.s16(info_p + 10)
    images = rom.ptr(info_p + 28)
    if images is None or not (0 < w <= 64 and 0 < h <= 64):
        return None
    data_p = rom.ptr(images)
    if data_p is None:
        return None
    pal = pals.get(pal_tag)
    if pal is None:
        return None
    nbytes = w * h // 2
    raw = np.frombuffer(rom.b, dtype=np.uint8, count=nbytes, offset=data_p)
    tw, th = w // 8, h // 8
    tiles = raw.reshape(th * tw, 8, 4)
    px = np.empty((th * tw, 8, 8), dtype=np.uint8)
    px[:, :, 0::2] = tiles & 0xF
    px[:, :, 1::2] = tiles >> 4
    img_idx = px.reshape(th, tw, 8, 8).transpose(0, 2, 1, 3).reshape(h, w)
    pal_arr = np.array(pal, dtype=np.uint8)
    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[..., :3] = pal_arr[img_idx]
    rgba[..., 3] = np.where(img_idx == 0, 0, 255)
    return rgba


def indexed_4bpp_to_rgba(data, w, h, pal, transparent0=True):
    tw, th = w // 8, h // 8
    raw = np.frombuffer(data[:w * h // 2], dtype=np.uint8)
    tiles = raw.reshape(th * tw, 8, 4)
    px = np.empty((th * tw, 8, 8), dtype=np.uint8)
    px[:, :, 0::2] = tiles & 0xF
    px[:, :, 1::2] = tiles >> 4
    idx = px.reshape(th, tw, 8, 8).transpose(0, 2, 1, 3).reshape(h, w)
    pal_arr = np.array(pal, dtype=np.uint8)
    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[..., :3] = pal_arr[idx]
    rgba[..., 3] = np.where((idx == 0) & transparent0, 0, 255)
    return rgba
