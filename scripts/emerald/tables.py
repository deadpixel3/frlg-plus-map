"""Locate and decode the main data tables of an Emerald-based ROM."""

import struct

from rom import enc
import names as N

NUM_SPECIES = 412
NUM_MOVES = 355


def _one(lst, what):
    if not lst:
        raise RuntimeError(f"could not locate {what}")
    return lst[0]


def locate(rom):
    t = {}
    # Species names: "??????????" (11) then BULBASAUR
    for o in rom.findall(enc("BULBASAUR") + b"\xff"):
        if rom.text(o + 11, 11) == "IVYSAUR":
            t["speciesNames"] = o - 11
    for o in rom.findall(enc("POUND") + b"\xff"):
        if rom.text(o + 13, 13) == "KARATE CHOP":
            t["moveNames"] = o - 13
    for o in rom.findall(enc("STENCH") + b"\xff"):
        if rom.text(o + 13, 13) == "DRIZZLE":
            t["abilityNames"] = o - 13
    for o in rom.findall(enc("HIKER") + b"\xff"):
        if rom.text(o + 13, 13) == "TEAM AQUA":
            t["trainerClassNames"] = o - 13 * 2
    # Base stats: Bulbasaur 45/49/49/45/65/65, Ivysaur 60/62/63/60/80/80
    for o in rom.findall(bytes([45, 49, 49, 45, 65, 65])):
        if rom.b[o + 28:o + 34] == bytes([60, 62, 63, 60, 80, 80]):
            t["speciesInfo"] = o - 28
    # Evolutions: entry 1 = {EVO_LEVEL(4), 16, SPECIES_IVYSAUR}
    for o in rom.findall(bytes([4, 0, 16, 0, 2, 0, 0, 0]), 4):
        if rom.b[o - 40:o] == bytes(40) and rom.b[o + 40:o + 46] == bytes([4, 0, 32, 0, 3, 0]):
            t["evolutions"] = o - 40
    # Battle moves: entry 0 zeros, entry 1 Pound (effect 0, power 40, normal, acc 100, pp 35)
    for o in rom.findall(bytes([0, 40, 0, 100, 35]), 4):
        if rom.b[o - 12:o] == bytes(12) and rom.b[o + 12 + 1] == 50:  # karate chop power 50
            t["battleMoves"] = o - 12
    t["typeEffectiveness"] = _one(rom.findall(bytes([0, 5, 5, 0, 8, 5, 10, 10, 5, 10, 11, 5]), 1), "type chart")
    # Trainers: trainer 1 = SAWYER
    for o in rom.findall(enc("SAWYER") + b"\xff"):
        base = o - 4 - 40
        if base % 4 == 0 and rom.ptr(base + 40 + 36) is not None and 1 <= rom.u8(base + 40 + 32) <= 6 \
                and rom.text(base + 80 + 4, 12) == "GRUNT":
            t["trainers"] = base
    # Items: entry 1 = MASTER BALL (44 bytes per item)
    for o in rom.findall(enc("MASTER BALL") + b"\xff"):
        if rom.text(o + 44, 14) == "ULTRA BALL":
            t["items"] = o - 44
    # TM/HM move table: TM01 Focus Punch(264), TM02 Dragon Claw(337), TM03 Water Pulse(352)
    # Egg moves: flat u16 list, 20000 + species starts a block; Bulbasaur's first is Light Screen (113)
    t["eggMoves"] = _one(rom.findall(struct.pack("<HH", 20001, 113), 2), "egg moves")
    t["tmMoves"] = _one(rom.findall(struct.pack("<HHH", 264, 337, 352), 2), "TM table")
    # TM/HM learnsets: species 0 zero, Bulbasaur known bitfield (unchanged in vanilla)
    cand = rom.findall(bytes.fromhex("20073584081ee400"), 4)
    t["tmhmLearnsets"] = _one([c - 8 for c in cand if rom.b[c - 8:c] == bytes(8)], "tmhm learnsets")
    # Tutor moves (30 u16) + per-species u32 bitfield follows
    t["tutorMoves"] = _one(rom.findall(struct.pack("<HHHH", 5, 14, 25, 34), 2), "tutor moves")
    t["tutorLearnsets"] = t["tutorMoves"] + 30 * 2 if (t["tutorMoves"] + 60) % 4 == 0 else t["tutorMoves"] + 64
    # Level-up learnset pointer table: find a run of NUM_SPECIES pointers right after learnsets
    t["levelUpPtrs"] = _find_levelup_ptrs(rom)
    t["wildHeaders"] = _find_wild_headers(rom)
    # Species -> national dex number (u16 for species 1..): 1,2,3,...
    seq = b"".join(struct.pack("<H", i) for i in range(1, 252))
    t["speciesToNational"] = _one(rom.findall(seq, 2), "species->national")
    # Pokedex entries: categoryName[12] "UNKNOWN" then "SEED"
    for o in rom.findall(enc("SEED") + b"\xff"):
        if rom.text(o - 32, 12) == "UNKNOWN":
            t["pokedexEntries"] = o - 32
    return t


def _find_levelup_ptrs(rom):
    # A pointer table whose entries point to u16 lists terminated with 0xFFFF and
    # whose first two targets are adjacent (dummy learnset then Bulbasaur)
    for o in range(0, rom.n - NUM_SPECIES * 4, 4):
        p0 = rom.u32(o)
        if not rom.is_ptr(p0):
            continue
        ok = True
        prev = None
        for i in range(1, 20):
            v = rom.u32(o + i * 4)
            if not rom.is_ptr(v) or (prev is not None and v <= prev):
                ok = False
                break
            prev = v
        if not ok:
            continue
        # entry 1 should be Bulbasaur: Tackle (33) at L1
        b1 = rom.u32(o + 4) - 0x08000000
        first = rom.u16(b1)
        if first == (1 << 9) | 33 and rom.u16(b1 + 2) == (4 << 9) | 45 and \
                all(rom.is_ptr(rom.u32(o + 4 * k)) for k in range(NUM_SPECIES)):
            return o
    raise RuntimeError("level up pointer table not found")


def _find_wild_headers(rom):
    for start in range(0x400000, rom.n - 40, 4):
        o = start
        n = 0
        while True:
            g, m = rom.b[o], rom.b[o + 1]
            if g == 0xFF and m == 0xFF:
                break
            if rom.b[o + 2] | rom.b[o + 3] or g > 40:
                n = -1
                break
            ps = [rom.u32(o + 4 + 4 * k) for k in range(4)]
            if not all(p == 0 or rom.is_ptr(p) for p in ps) or not any(ps):
                n = -1
                break
            n += 1
            o += 20
            if n > 400:
                break
        if n > 30:
            return start
    raise RuntimeError("wild headers not found")


# ---------------------------------------------------------------------------

def read_names(rom, t):
    sp = [N.species_name(rom.text(t["speciesNames"] + 11 * i, 11)) for i in range(NUM_SPECIES)]
    mv = [N.move_name(rom.text(t["moveNames"] + 13 * i, 13)) for i in range(NUM_MOVES)]
    ab = [N.ability_name(rom.text(t["abilityNames"] + 13 * i, 13)) for i in range(78)]
    tc = [N.class_name(rom.text(t["trainerClassNames"] + 13 * i, 13)) for i in range(66)]
    return sp, mv, ab, tc


def read_items(rom, t, count=377):
    items = []
    for i in range(count):
        o = t["items"] + 44 * i
        raw = rom.text(o, 14)
        desc_p = rom.ptr(o + 20)
        items.append({
            "id": i,
            "raw": raw,
            "name": N.item_name(raw),
            "price": rom.u16(o + 16),
            "holdEffect": rom.u8(o + 18),
            "desc": rom.text(desc_p, 200).replace("\n", " ") if desc_p else "",
            "pocket": rom.u8(o + 26),
        })
    return items


def read_moves(rom, t, move_names):
    moves = {}
    for i in range(1, NUM_MOVES):
        o = t["battleMoves"] + 12 * i
        effect, power, typ, acc, pp, chance, target, prio = (
            rom.u8(o), rom.u8(o + 1), rom.u8(o + 2), rom.u8(o + 3), rom.u8(o + 4), rom.u8(o + 5), rom.u8(o + 6), rom.s8(o + 7))
        tname = N.TYPE_NAMES[typ] if typ < len(N.TYPE_NAMES) else "???"
        cat = "Status" if power == 0 else ("Physical" if tname in N.PHYSICAL_TYPES else "Special")
        moves[move_names[i]] = {"id": i, "type": tname, "power": power, "acc": acc, "pp": pp,
                                "cat": cat, "prio": prio, "effect": effect, "chance": chance}
    return moves


def read_type_chart(rom, t):
    chart = {}
    o = t["typeEffectiveness"]
    while True:
        a, d, m = rom.b[o], rom.b[o + 1], rom.b[o + 2]
        o += 3
        if a == 0xFF:
            break
        if a == 0xFE:
            continue
        an, dn = N.TYPE_NAMES[a], N.TYPE_NAMES[d]
        chart.setdefault(an, {})[dn] = {0: 0, 5: 0.5, 10: 1, 20: 2}.get(m, m / 10)
    return chart


EVO_METHODS = {
    1: "Friendship", 2: "Friendship (Day)", 3: "Friendship (Night)", 4: "Level {p}", 5: "Trade",
    6: "Trade holding {item}", 7: "Use {item}", 8: "Level {p} (Atk > Def)", 9: "Level {p} (Atk = Def)",
    10: "Level {p} (Atk < Def)", 11: "Level {p} (personality A)", 12: "Level {p} (personality B)",
    13: "Level {p}", 14: "Level {p} (needs an empty party slot)", 15: "Beauty {p}+",
}


def read_species(rom, t, sp_names, mv_names, ab_names, items):
    tm_moves = [rom.u16(t["tmMoves"] + 2 * i) for i in range(58)]
    tm_codes = [f"TM{i + 1:02d}" for i in range(50)] + [f"HM{i + 1:02d}" for i in range(8)]
    tutor_moves = [rom.u16(t["tutorMoves"] + 2 * i) for i in range(30)]
    eggm, o, cur = {}, t["eggMoves"], None
    while rom.u16(o) != 0xFFFF:
        v = rom.u16(o)
        if v > 20000:
            cur = eggm.setdefault(v - 20000, [])
        elif cur is not None:
            cur.append(mv_names[v])
        o += 2
    out = []
    for s in range(1, NUM_SPECIES):
        if 252 <= s <= 276:  # unused "?" placeholders between Celebi and Treecko
            continue
        o = t["speciesInfo"] + 28 * s
        hp, atk, df, spe, spa, spd = rom.b[o:o + 6]
        t1, t2 = rom.u8(o + 6), rom.u8(o + 7)
        types = [N.TYPE_NAMES[t1]] + ([N.TYPE_NAMES[t2]] if t2 != t1 else [])
        gender = rom.u8(o + 16)
        f8 = round(gender * 8 / 256)  # official ratios are multiples of 1/8 (12.5%)
        gtxt = ("Genderless" if gender == 255 else "100% F" if gender == 254 else "100% M" if gender == 0
                else f"{(8 - f8) * 12.5:g}% M, {f8 * 12.5:g}% F")
        held = [items[i]["name"] for i in (rom.u16(o + 12), rom.u16(o + 14)) if i]
        abil = []
        for a in (rom.u8(o + 22), rom.u8(o + 23)):
            if a and ab_names[a] not in abil:
                abil.append(ab_names[a])
        egg = []
        for e in (rom.u8(o + 20), rom.u8(o + 21)):
            if N.EGG_GROUPS[e] not in egg:
                egg.append(N.EGG_GROUPS[e])
        # evolutions
        evos = []
        for k in range(5):
            eo = t["evolutions"] + 40 * s + 8 * k
            meth, param, target = rom.u16(eo), rom.u16(eo + 2), rom.u16(eo + 4)
            if meth == 0 or target == 0:
                continue
            txt = EVO_METHODS.get(meth, f"Method {meth}").format(p=param, item=items[param]["name"] if param < len(items) else param)
            evos.append({"into": sp_names[target], "text": txt, "method": meth, "param": param})
        # learnset
        lp = rom.u32(t["levelUpPtrs"] + 4 * s) - 0x08000000
        learn = []
        while True:
            v = rom.u16(lp)
            if v == 0xFFFF:
                break
            learn.append([v >> 9, mv_names[v & 0x1FF]])
            lp += 2
        # tm/hm
        bits = rom.u32(t["tmhmLearnsets"] + 8 * s) | (rom.u32(t["tmhmLearnsets"] + 8 * s + 4) << 32)
        tmhm = [tm_codes[i] for i in range(58) if bits >> i & 1]
        tb = rom.u32(t["tutorLearnsets"] + 4 * s)
        tutor = [mv_names[tutor_moves[i]] for i in range(30) if tb >> i & 1]
        nat = rom.u16(t["speciesToNational"] + 2 * (s - 1))
        out.append({
            "id": s, "name": sp_names[s], "nat": nat, "types": types,
            "stats": [hp, atk, df, spa, spd, spe], "abilities": abil,
            "catchRate": rom.u8(o + 8), "exp": rom.u8(o + 9),
            "growth": N.GROWTH[rom.u8(o + 19)] if rom.u8(o + 19) < 6 else "?",
            "eggGroups": egg, "gender": gtxt, "heldItems": held,
            "evolutions": evos, "learnset": learn, "tmhm": tmhm, "tutor": tutor,
            "eggMoves": eggm.get(s, []),
        })
    # prevos
    by_name = {p["name"]: p for p in out}
    for p in out:
        for e in p["evolutions"]:
            if e["into"] in by_name:
                by_name[e["into"]].setdefault("prevo", p["name"])
    for p in out:
        p.setdefault("prevo", None)
    # pokedex entries (indexed by national number)
    if "pokedexEntries" in t:
        for p in out:
            o = t["pokedexEntries"] + 32 * p["nat"]
            p["category"] = N.title(rom.text(o, 12))
            p["height"] = rom.u16(o + 12)
            p["weight"] = rom.u16(o + 14)
            dp = rom.ptr(o + 16)
            p["flavor"] = rom.text(dp, 400).replace("\n", " ") if dp else ""
    tms = {tm_codes[i]: mv_names[tm_moves[i]] for i in range(58)}
    return out, tms


def read_trainers(rom, t, sp_names, mv_names, items, class_names, species_by_id, count=855):
    learn_by_id = {p["id"]: p["learnset"] for p in species_by_id.values()}
    trainers = []
    for i in range(count):
        o = t["trainers"] + 40 * i
        flags = rom.u8(o)
        cls = rom.u8(o + 1)
        name = N.trainer_name(rom.text(o + 4, 12))
        bag = [items[rom.u16(o + 16 + 2 * k)]["name"] for k in range(4) if rom.u16(o + 16 + 2 * k)]
        double = rom.u32(o + 24) != 0
        size = rom.u8(o + 32)
        pp = rom.ptr(o + 36)
        party = []
        if pp is not None and size <= 6:
            stride = 16 if flags & 1 else 8
            for k in range(size):
                mo = pp + stride * k
                lvl = rom.u8(mo + 2)
                spc = rom.u16(mo + 4)
                held = rom.u16(mo + 6) if flags & 2 else 0
                if flags & 1:
                    mvs = [mv_names[rom.u16(mo + 8 + 2 * j)] for j in range(4) if rom.u16(mo + 8 + 2 * j)]
                else:
                    known = []
                    for lv, mvn in learn_by_id.get(spc, []):
                        if lv > lvl:
                            break
                        if mvn in known:
                            continue
                        known.append(mvn)
                    mvs = known[-4:]
                mon = {"species": sp_names[spc] if spc < len(sp_names) else "?", "level": lvl, "moves": mvs}
                if held:
                    mon["item"] = items[held]["name"]
                party.append(mon)
        trainers.append({
            "id": i, "name": name, "class": class_names[cls] if cls < len(class_names) else "?",
            "classId": cls, "pic": rom.u8(o + 3), "double": double, "items": bag, "party": party,
        })
    return trainers


ENC_TYPES = [("land", 12), ("water", 5), ("rock_smash", 5), ("fishing", 10)]
LAND_RATES = [20, 20, 10, 10, 10, 10, 5, 5, 4, 4, 1, 1]
WATER_RATES = [60, 30, 5, 4, 1]
ROCK_RATES = [60, 30, 5, 4, 1]
FISH_SLOTS = {"old_rod": ([0, 1], [70, 30]), "good_rod": ([2, 3, 4], [60, 20, 20]),
              "super_rod": ([5, 6, 7, 8, 9], [40, 40, 15, 4, 1])}


def _merge(slots, rates):
    agg = {}
    order = []
    for (mn, mx, sp), r in zip(slots, rates):
        if sp not in agg:
            agg[sp] = [mn, mx, 0]
            order.append(sp)
        a = agg[sp]
        a[0] = min(a[0], mn)
        a[1] = max(a[1], mx)
        a[2] += r
    return [{"species": sp, "min": agg[sp][0], "max": agg[sp][1], "rate": agg[sp][2]} for sp in order]


def read_wild(rom, t, sp_names):
    res = {}
    o = t["wildHeaders"]
    while rom.b[o] != 0xFF:
        g, m = rom.b[o], rom.b[o + 1]
        enc_tables = {}
        for k, (kind, cnt) in enumerate(ENC_TYPES):
            p = rom.ptr(o + 4 + 4 * k)
            if p is None:
                continue
            mons = rom.ptr(p + 4)
            slots = [(rom.u8(mons + 4 * i), rom.u8(mons + 4 * i + 1), sp_names[rom.u16(mons + 4 * i + 2)]) for i in range(cnt)]
            if kind == "land":
                enc_tables["land"] = _merge(slots, LAND_RATES)
            elif kind == "water":
                enc_tables["water"] = _merge(slots, WATER_RATES)
            elif kind == "rock_smash":
                enc_tables["rock_smash"] = _merge(slots, ROCK_RATES)
            else:
                for rod, (idx, rates) in FISH_SLOTS.items():
                    enc_tables[rod] = _merge([slots[i] for i in idx], rates)
        key = (g, m)
        if key in res:  # some maps (e.g. Altering Cave) have several headers: keep first
            pass
        else:
            res[key] = enc_tables
        o += 20
    return res
