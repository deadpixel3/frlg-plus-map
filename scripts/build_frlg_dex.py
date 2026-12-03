#!/usr/bin/env python3
"""Build assets/data/frlg/dex.js (Pokedex data) from the FRLG-Plus decompilation.

Standard library only. Run from anywhere:
    python3 -I scripts/build_frlg_dex.py

Reads everything from .repo/FRLG-Plus (never from hardcoded vanilla data):
species stats/types/abilities, evolutions, level-up/TM/HM/tutor/egg moves,
Pokedex entries (FireRed text), move data, TM/HM table and the type chart.
"""

import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPO = ROOT / ".repo" / "FRLG-Plus"
OUT = ROOT / "assets" / "data" / "frlg" / "dex.js"
MAP_DATA = ROOT / "assets" / "data" / "map_data.json"

# Preprocessor symbols assumed for the build (FireRed).
DEFINED = {"FIRERED": True, "LEAFGREEN": False, "ENGLISH": True}

WARNINGS = []


def warn(msg):
    WARNINGS.append(msg)
    print("WARN:", msg, file=sys.stderr)


# --------------------------------------------------------------------------
# Generic C source helpers
# --------------------------------------------------------------------------

def strip_comments(txt):
    """Remove // and /* */ comments while leaving string/char literals intact."""
    out = []
    i, n = 0, len(txt)
    while i < n:
        c = txt[i]
        if c == '"' or c == "'":
            q = c
            j = i + 1
            while j < n and txt[j] != q:
                if txt[j] == "\\":
                    j += 1
                elif txt[j] == "\n":
                    break
                j += 1
            out.append(txt[i:j + 1])
            i = j + 1
        elif txt.startswith("//", i):
            j = txt.find("\n", i)
            i = n if j < 0 else j
        elif txt.startswith("/*", i):
            j = txt.find("*/", i + 2)
            seg = txt[i:(n if j < 0 else j + 2)]
            out.append("\n" * seg.count("\n"))
            i = n if j < 0 else j + 2
        else:
            out.append(c)
            i += 1
    return "".join(out)


def eval_pp_condition(expr):
    expr = expr.strip()

    def repl_defined(m):
        return "True" if DEFINED.get(m.group(1), False) else "False"

    e = re.sub(r"defined\s*\(\s*(\w+)\s*\)", repl_defined, expr)
    e = re.sub(r"defined\s+(\w+)", repl_defined, e)
    e = re.sub(r"\bGAME_VERSION\s*==\s*VERSION_FIRERED\b", "True", e)
    e = re.sub(r"\bGAME_VERSION\s*==\s*VERSION_LEAFGREEN\b", "False", e)
    e = re.sub(r"\bGAME_VERSION\s*!=\s*VERSION_FIRERED\b", "False", e)
    e = re.sub(r"\bGAME_VERSION\s*!=\s*VERSION_LEAFGREEN\b", "True", e)
    e = e.replace("&&", " and ").replace("||", " or ")
    e = re.sub(r"!(?!=)", " not ", e)
    for k, v in DEFINED.items():
        e = re.sub(r"\b%s\b" % k, "True" if v else "False", e)
    try:
        return bool(eval(e, {"__builtins__": {}}, {"True": True, "False": False}))
    except Exception:
        warn("could not evaluate #if %r, assuming true" % expr)
        return True


def preprocess(txt):
    """Resolve #if/#ifdef/#ifndef/#elif/#else/#endif blocks (FIRERED defined)."""
    if "#if" not in txt:
        return txt
    out = []
    stack = []  # each: [parent_active, this_branch_active, any_branch_taken]
    active = True
    for line in txt.split("\n"):
        s = line.strip()
        m = re.match(r"#\s*(ifdef|ifndef|if|elif|else|endif)\b(.*)", s)
        if not m:
            out.append(line if active else "")
            continue
        kw, rest = m.group(1), m.group(2).strip()
        if kw in ("ifdef", "ifndef", "if"):
            if kw == "ifdef":
                cond = DEFINED.get(rest.split()[0], False) if rest else False
            elif kw == "ifndef":
                name = rest.split()[0] if rest else ""
                # include guards: treat as true
                cond = True if name.startswith("GUARD_") else not DEFINED.get(name, False)
            else:
                cond = eval_pp_condition(rest)
            stack.append([active, active and cond, cond])
            active = active and cond
        elif kw == "elif":
            parent, _, taken = stack[-1]
            cond = (not taken) and eval_pp_condition(rest)
            stack[-1] = [parent, parent and cond, taken or cond]
            active = parent and cond
        elif kw == "else":
            parent, _, taken = stack[-1]
            stack[-1] = [parent, parent and not taken, True]
            active = parent and not taken
        elif kw == "endif":
            if stack:
                parent = stack.pop()[0]
                active = parent
        out.append("")
    return "\n".join(out)


def read_c(rel):
    path = REPO / rel
    return preprocess(strip_comments(path.read_text(encoding="utf-8", errors="replace")))


def parse_defines(*rels):
    """Collect simple integer #defines (with references to other defines)."""
    raw = {}
    for rel in rels:
        txt = read_c(rel)
        for m in re.finditer(r"^\s*#\s*define\s+(\w+)\s+(.+?)\s*$", txt, re.M):
            raw[m.group(1)] = m.group(2)
    vals = {}

    def resolve(name, depth=0):
        if name in vals:
            return vals[name]
        if depth > 20 or name not in raw:
            return None
        expr = raw[name]
        e = re.sub(r"\b([A-Za-z_]\w*)\b",
                   lambda m: str(resolve(m.group(1), depth + 1)) if resolve(m.group(1), depth + 1) is not None else m.group(1),
                   expr)
        e = re.sub(r"(?<=\d)[uUlL]+\b", "", e)
        if re.fullmatch(r"[\d\s+\-*/()xXa-fA-F<>|&]+", e):
            try:
                v = int(eval(e.replace("/", "//"), {"__builtins__": {}}))
                vals[name] = v
                return v
            except Exception:
                return None
        return None

    for k in raw:
        resolve(k)
    return vals


def parse_enum_after(txt, marker):
    """Parse a C enum (simple, sequential with optional = N) that contains marker."""
    for m in re.finditer(r"enum\s*\w*\s*\{(.*?)\}", txt, re.S):
        body = m.group(1)
        if marker not in body:
            continue
        vals = {}
        cur = -1
        for item in body.split(","):
            item = item.strip()
            if not item:
                continue
            if "=" in item:
                nm, v = item.split("=", 1)
                nm = nm.strip()
                v = v.strip()
                cur = int(v, 0) if re.fullmatch(r"-?(0x)?[0-9a-fA-F]+", v) else vals.get(v, cur + 1)
            else:
                nm = item
                cur += 1
            vals[nm] = cur
        return vals
    return {}


def c_string(literal_body):
    """Concatenate adjacent "..." pieces of a _(...) string and decode escapes."""
    parts = re.findall(r'"((?:[^"\\]|\\.)*)"', literal_body)
    s = "".join(parts)
    s = s.replace("\\n", "\n").replace("\\l", "\n").replace("\\p", "\n").replace('\\"', '"').replace("\\'", "'")
    return s


def designated_blocks(txt, array_name):
    """Yield (key, body) for `[KEY] = { ... }` entries inside the named array."""
    m = re.search(r"\b%s\s*\[[^\]]*\]\s*(?:\[[^\]]*\]\s*)?=\s*\{" % re.escape(array_name), txt)
    if not m:
        raise RuntimeError("array %s not found" % array_name)
    i = m.end()
    depth = 1
    start = i
    while depth and i < len(txt):
        if txt[i] == "{":
            depth += 1
        elif txt[i] == "}":
            depth -= 1
        i += 1
    arr = txt[start:i - 1]
    # Walk top-level entries
    entries = []
    pos = 0
    for em in re.finditer(r"\[\s*(\w+)\s*\]\s*=\s*", arr):
        entries.append((em.group(1), em.end(), em.start()))
    for idx, (key, vstart, _) in enumerate(entries):
        vend = entries[idx + 1][2] if idx + 1 < len(entries) else len(arr)
        yield key, arr[vstart:vend].strip().rstrip(",").strip()


def array_body(txt, array_name):
    m = re.search(r"\b%s\s*\[[^\]]*\]\s*=\s*\{" % re.escape(array_name), txt)
    if not m:
        raise RuntimeError("array %s not found" % array_name)
    i = m.end()
    depth = 1
    start = i
    while depth and i < len(txt):
        if txt[i] == "{":
            depth += 1
        elif txt[i] == "}":
            depth -= 1
        i += 1
    return txt[start:i - 1]


# --------------------------------------------------------------------------
# Name formatting
# --------------------------------------------------------------------------

def cap_word(w):
    """Capitalize a ROM word, keeping hyphen/apostrophe/period parts sensible."""
    w = w.replace("POKé", "POKÉ").replace("Poké", "POKÉ")
    pieces = re.split(r"(-)", w)
    out = []
    for p in pieces:
        if p == "-":
            out.append(p)
        elif p:
            out.append(p[0].upper() + p[1:].lower())
    return "".join(out)


def rom_title(s):
    return " ".join(cap_word(w) for w in s.split())


def const_words(const, prefix):
    return const[len(prefix):].split("_") if const.startswith(prefix) else const.split("_")


def title_const(const, prefix):
    return " ".join(w.capitalize() for w in const_words(const, prefix))


def gen3_name(const, prefix, rom):
    """Gen 3 style name: words the ROM jams together become CamelCase
    (THUNDERPUNCH + MOVE_THUNDER_PUNCH -> ThunderPunch); spaced words stay spaced."""
    words = const_words(const, prefix)
    rom_tokens = re.findall(r"[A-Za-z0-9éÉ.'♀♂]+|[ \-]", rom)
    # Simple path: rom token boundaries already match
    rom_core = re.sub(r"[^A-Z0-9]", "", rom.upper())
    if rom_core != "".join(words).upper():
        return rom_title(rom)
    out = []
    wi = 0
    for tok in rom_tokens:
        if tok in (" ", "-"):
            out.append(tok)
            continue
        core = re.sub(r"[^A-Z0-9]", "", tok.upper())
        # consume const words covering this token
        acc = ""
        parts = []
        while wi < len(words) and len(acc) < len(core):
            acc += words[wi].upper()
            parts.append(words[wi])
            wi += 1
        if acc != core:
            return rom_title(rom)
        out.append("".join(p.capitalize() for p in parts))
    return "".join(out)


MOVE_NAME_OVERRIDES = {
    "MOVE_VICE_GRIP": "Vice Grip",
    "MOVE_SELF_DESTRUCT": "Selfdestruct",
    "MOVE_SOFT_BOILED": "Softboiled",
    "MOVE_SMOKESCREEN": "SmokeScreen",
    "MOVE_HI_JUMP_KICK": "Hi Jump Kick",
    "MOVE_FAINT_ATTACK": "Faint Attack",
}

ABILITY_NAME_OVERRIDES = {
    "ABILITY_COMPOUND_EYES": "Compoundeyes",
    "ABILITY_LIGHTNING_ROD": "Lightningrod",
}

ITEM_NAME_OVERRIDES = {
    "ITEM_TINY_MUSHROOM": "TinyMushroom",
    "ITEM_SILVER_POWDER": "SilverPowder",
    "ITEM_DEEP_SEA_TOOTH": "DeepSeaTooth",
    "ITEM_DEEP_SEA_SCALE": "DeepSeaScale",
    "ITEM_NEVER_MELT_ICE": "NeverMeltIce",
    "ITEM_TWISTED_SPOON": "TwistedSpoon",
    "ITEM_BLACK_GLASSES": "BlackGlasses",
    "ITEM_BRIGHT_POWDER": "BrightPowder",
    "ITEM_THUNDER_STONE": "Thunderstone",
    "ITEM_LINK_BRACELET": "Link Bracelet",
    "ITEM_KINGS_ROCK": "King's Rock",
    "ITEM_UP_GRADE": "Up-Grade",
    "ITEM_POKE_BALL": "Poké Ball",
}

TYPE_DISPLAY = {"MYSTERY": "???"}

GROWTH_NAMES = {
    "GROWTH_MEDIUM_FAST": "Medium Fast", "GROWTH_ERRATIC": "Erratic",
    "GROWTH_FLUCTUATING": "Fluctuating", "GROWTH_MEDIUM_SLOW": "Medium Slow",
    "GROWTH_FAST": "Fast", "GROWTH_SLOW": "Slow",
}

EGG_GROUP_NAMES = {
    "EGG_GROUP_NONE": None, "EGG_GROUP_MONSTER": "Monster", "EGG_GROUP_WATER_1": "Water 1",
    "EGG_GROUP_BUG": "Bug", "EGG_GROUP_FLYING": "Flying", "EGG_GROUP_FIELD": "Field",
    "EGG_GROUP_FAIRY": "Fairy", "EGG_GROUP_GRASS": "Grass", "EGG_GROUP_HUMAN_LIKE": "Human-Like",
    "EGG_GROUP_WATER_3": "Water 3", "EGG_GROUP_MINERAL": "Mineral", "EGG_GROUP_AMORPHOUS": "Amorphous",
    "EGG_GROUP_WATER_2": "Water 2", "EGG_GROUP_DITTO": "Ditto", "EGG_GROUP_DRAGON": "Dragon",
    "EGG_GROUP_UNDISCOVERED": "Undiscovered",
}

PHYSICAL_TYPES = {"Normal", "Fighting", "Flying", "Poison", "Ground", "Rock", "Bug", "Ghost", "Steel"}

STAT_ABBR = {"ATTACK": "Atk", "DEFENSE": "Def", "SPEED": "Spe", "SPECIAL_ATTACK": "SpA",
             "SPECIAL_DEFENSE": "SpD", "ACCURACY": "Acc", "EVASION": "Eva"}

EFFECT_TEXT = {
    "HIT": "Hit", "SLEEP": "Sleep", "POISON_HIT": "Poison", "ABSORB": "Drain 50%",
    "BURN_HIT": "Burn", "FREEZE_HIT": "Freeze", "PARALYZE_HIT": "Paralyze",
    "EXPLOSION": "User faints", "DREAM_EATER": "Drain 50% (sleeping target)",
    "MIRROR_MOVE": "Copy target's last move", "ALWAYS_HIT": "Never misses",
    "HAZE": "Reset all stat changes", "BIDE": "Store and return damage x2",
    "RAMPAGE": "Rampage 2-3 turns, then confused", "ROAR": "Force switch / end wild battle",
    "MULTI_HIT": "Hits 2-5 times", "CONVERSION": "Change type to one of its moves",
    "FLINCH_HIT": "Flinch", "RESTORE_HP": "Heal 50%", "TOXIC": "Badly poison",
    "PAY_DAY": "Scatter money", "LIGHT_SCREEN": "Halve special damage 5 turns",
    "TRI_ATTACK": "Burn/Freeze/Paralyze", "REST": "Sleep 2 turns, full heal",
    "OHKO": "One-hit KO", "RAZOR_WIND": "Charge turn, high crit", "SUPER_FANG": "Halve target HP",
    "DRAGON_RAGE": "Fixed 40 damage", "TRAP": "Trap 2-5 turns", "HIGH_CRITICAL": "High crit",
    "DOUBLE_HIT": "Hits twice", "RECOIL_IF_MISS": "Crash damage on miss",
    "MIST": "Prevent stat drops 5 turns", "FOCUS_ENERGY": "Raise crit rate",
    "RECOIL": "Recoil 1/4", "CONFUSE": "Confuse", "TRANSFORM": "Transform into target",
    "REFLECT": "Halve physical damage 5 turns", "POISON": "Poison", "PARALYZE": "Paralyze",
    "SKY_ATTACK": "Charge turn, flinch", "CONFUSE_HIT": "Confuse",
    "TWINEEDLE": "Hits twice, poison", "VITAL_THROW": "Never misses, moves last",
    "SUBSTITUTE": "Substitute (1/4 HP)", "RECHARGE": "Must recharge next turn",
    "RAGE": "Atk rises when hit", "MIMIC": "Copy target's last move",
    "METRONOME": "Random move", "LEECH_SEED": "Drain 1/8 HP each turn", "SPLASH": "No effect",
    "DISABLE": "Disable target's last move", "LEVEL_DAMAGE": "Damage = user level",
    "PSYWAVE": "Random damage (0.5-1.5x level)", "COUNTER": "Return physical damage x2",
    "ENCORE": "Force repeat 2-6 turns", "PAIN_SPLIT": "Average HP with target",
    "SNORE": "Only while asleep, flinch", "CONVERSION_2": "Resist target's last move type",
    "LOCK_ON": "Next move never misses", "SKETCH": "Permanently copy last move",
    "SLEEP_TALK": "Random own move while asleep", "DESTINY_BOND": "Take KO'ing foe down too",
    "FLAIL": "Stronger at low HP", "SPITE": "Cut target's PP", "FALSE_SWIPE": "Leaves 1 HP",
    "HEAL_BELL": "Cure party status", "QUICK_ATTACK": "Priority",
    "TRIPLE_KICK": "Hits 3 times, power rises", "THIEF": "Steal held item",
    "MEAN_LOOK": "Prevent escape", "NIGHTMARE": "Sleeping target loses 1/4 HP each turn",
    "MINIMIZE": "Eva +1", "CURSE": "Ghost: cut own HP to curse; else Spe -1, Atk/Def +1",
    "PROTECT": "Protect", "SPIKES": "Set Spikes", "FORESIGHT": "Identify (hit Ghosts, ignore evasion)",
    "PERISH_SONG": "All faint in 3 turns", "SANDSTORM": "Sandstorm 5 turns", "ENDURE": "Survive with 1 HP",
    "ROLLOUT": "5 turns, power doubles", "SWAGGER": "Confuse, target Atk +2",
    "FURY_CUTTER": "Power doubles each hit", "ATTRACT": "Infatuate",
    "RETURN": "Power from friendship", "PRESENT": "Random damage or heal",
    "FRUSTRATION": "Power from low friendship", "SAFEGUARD": "Prevent status 5 turns",
    "THAW_HIT": "Thaws user, burn", "MAGNITUDE": "Random power",
    "BATON_PASS": "Switch, pass stat changes", "PURSUIT": "x2 on switching target",
    "RAPID_SPIN": "Remove Spikes/binding", "SONICBOOM": "Fixed 20 damage",
    "MORNING_SUN": "Heal (weather-dependent)", "SYNTHESIS": "Heal (weather-dependent)",
    "MOONLIGHT": "Heal (weather-dependent)", "HIDDEN_POWER": "Type/power from IVs",
    "RAIN_DANCE": "Rain 5 turns", "SUNNY_DAY": "Sun 5 turns",
    "DEFENSE_UP_HIT": "User Def +1", "ATTACK_UP_HIT": "User Atk +1",
    "ALL_STATS_UP_HIT": "User all stats +1", "BELLY_DRUM": "Half HP for max Atk",
    "PSYCH_UP": "Copy target's stat changes", "MIRROR_COAT": "Return special damage x2",
    "SKULL_BASH": "Charge turn, Def +1", "TWISTER": "Flinch, x2 vs flying target",
    "EARTHQUAKE": "x2 vs digging target", "FUTURE_SIGHT": "Hits 2 turns later",
    "GUST": "x2 vs flying target", "FLINCH_MINIMIZE_HIT": "Flinch, x2 vs Minimize",
    "SOLAR_BEAM": "Charge turn (none in sun)", "THUNDER": "Paralyze, hits flying target",
    "TELEPORT": "Flee wild battle", "BEAT_UP": "Party members attack",
    "SEMI_INVULNERABLE": "Two-turn, semi-invulnerable", "DEFENSE_CURL": "Def +1",
    "SOFTBOILED": "Heal 50%", "FAKE_OUT": "First turn only, flinch",
    "UPROAR": "Uproar 2-5 turns, no sleep", "STOCKPILE": "Stockpile (max 3)",
    "SPIT_UP": "Release stockpile", "SWALLOW": "Heal from stockpile", "HAIL": "Hail 5 turns",
    "TORMENT": "No repeated moves", "FLATTER": "Confuse, target SpA +1", "WILL_O_WISP": "Burn",
    "MEMENTO": "User faints, target Atk/SpA -2", "FACADE": "x2 when user statused",
    "FOCUS_PUNCH": "Fails if hit first", "SMELLINGSALT": "x2 vs paralyzed, cures it",
    "FOLLOW_ME": "Draw attacks", "NATURE_POWER": "Move by terrain",
    "CHARGE": "Next Electric move x2", "TAUNT": "Damaging moves only",
    "HELPING_HAND": "Ally power x1.5", "TRICK": "Swap held items",
    "ROLE_PLAY": "Copy target's ability", "WISH": "Heal 50% next turn",
    "ASSIST": "Random party member move", "INGRAIN": "Heal 1/16 each turn, no switch",
    "SUPERPOWER": "User Atk/Def -1", "MAGIC_COAT": "Reflect status moves",
    "RECYCLE": "Restore used item", "REVENGE": "x2 if hit first", "BRICK_BREAK": "Breaks screens",
    "YAWN": "Sleep next turn", "KNOCK_OFF": "Remove held item",
    "ENDEAVOR": "Target HP = user HP", "ERUPTION": "Stronger at high HP",
    "SKILL_SWAP": "Swap abilities", "IMPRISON": "Seal shared moves",
    "REFRESH": "Cure own status", "GRUDGE": "KO'ing move loses all PP",
    "SNATCH": "Steal status move", "LOW_KICK": "Power by target weight",
    "SECRET_POWER": "Effect by terrain", "DOUBLE_EDGE": "Recoil 1/3",
    "TEETER_DANCE": "Confuse all", "BLAZE_KICK": "High crit, burn", "MUD_SPORT": "Weaken Electric",
    "POISON_FANG": "Badly poison", "WEATHER_BALL": "Type/power by weather",
    "OVERHEAT": "User SpA -2", "TICKLE": "Target Atk/Def -1", "COSMIC_POWER": "Def/SpD +1",
    "SKY_UPPERCUT": "Hits flying target", "BULK_UP": "Atk/Def +1", "POISON_TAIL": "High crit, poison",
    "WATER_SPORT": "Weaken Fire", "CALM_MIND": "SpA/SpD +1", "DRAGON_DANCE": "Atk/Spe +1",
    "CAMOUFLAGE": "Type by terrain",
}


def effect_text(effect_const):
    e = effect_const[len("EFFECT_"):] if effect_const.startswith("EFFECT_") else effect_const
    if e in EFFECT_TEXT:
        return EFFECT_TEXT[e]
    m = re.fullmatch(r"(\w+?)_(UP|DOWN)(_2)?(_HIT)?", e)
    if m and m.group(1) in STAT_ABBR:
        n = 2 if m.group(3) else 1
        sign = "+" if m.group(2) == "UP" else "-"
        return "%s %s%d" % (STAT_ABBR[m.group(1)], sign, n)
    if e.startswith("UNUSED"):
        return "-"
    warn("no readable text for %s" % effect_const)
    return title_const(effect_const, "EFFECT_")


# --------------------------------------------------------------------------
# Parsers
# --------------------------------------------------------------------------

def parse_named_strings(rel, array, prefix):
    txt = read_c(rel)
    out = {}
    for key, body in designated_blocks(txt, array):
        m = re.match(r"_\((.*)\)\s*$", body, re.S)
        if m:
            out[key] = c_string(m.group(1))
    return out


def parse_items():
    data = json.loads((REPO / "src/data/items.json").read_text(encoding="utf-8"))
    items = {}
    for it in data.get("items", []):
        iid = it["itemId"]
        if iid in ITEM_NAME_OVERRIDES:
            items[iid] = ITEM_NAME_OVERRIDES[iid]
        else:
            items[iid] = rom_title(it.get("english", "")) or title_const(iid, "ITEM_")
    return items


def parse_species_info(defines):
    txt = read_c("src/data/pokemon/species_info.h")
    out = {}
    for key, body in designated_blocks(txt, "gSpeciesInfo"):
        if not key.startswith("SPECIES_") or body.strip() in ("{0}", "{ 0 }"):
            continue
        if "OLD_UNOWN_SPECIES_INFO" in body:
            continue
        f = {}
        for m in re.finditer(r"\.(\w+)\s*=\s*(\{[^}]*\}|[^,\n]+)", body):
            f[m.group(1)] = m.group(2).strip()
        out[key] = f
    return out


def parse_gender(expr, defines):
    expr = expr.strip()
    if expr == "MON_GENDERLESS":
        return "Genderless"
    if expr == "MON_FEMALE":
        return "100% F"
    if expr == "MON_MALE":
        return "100% M"
    m = re.fullmatch(r"PERCENT_FEMALE\(\s*([\d.]+)\s*\)", expr)
    if m:
        f = float(m.group(1))
        if f <= 0:
            return "100% M"
        if f >= 100:
            return "100% F"
        fmt = lambda x: ("%g" % x)
        return "%s%% M, %s%% F" % (fmt(100 - f), fmt(f))
    v = defines.get(expr)
    if v is None:
        try:
            v = int(expr, 0)
        except ValueError:
            warn("unknown gender ratio %s" % expr)
            return expr
    if v == 255:
        return "Genderless"
    if v == 254:
        return "100% F"
    if v == 0:
        return "100% M"
    f = round(v * 100 / 255, 1)
    return "%g%% M, %g%% F" % (round(100 - f, 1), f)


def parse_evolutions():
    txt = read_c("src/data/pokemon/evolution.h")
    out = {}
    for key, body in designated_blocks(txt, "gEvolutionTable"):
        evos = []
        for m in re.finditer(r"\{\s*(EVO_\w+)\s*,\s*(\w+)\s*,\s*(SPECIES_\w+)\s*(?:,\s*(\w+)\s*)?\}", body):
            evos.append((m.group(1), m.group(2), m.group(3), m.group(4) or "0"))
        out[key] = evos
    return out


def evo_text(method, param, param2, items):
    def item(x):
        return items.get(x, title_const(x, "ITEM_"))
    if method == "EVO_LEVEL":
        return "Level %s" % param
    if method == "EVO_FRIENDSHIP":
        return "Friendship"
    if method == "EVO_FRIENDSHIP_DAY":
        return "Friendship (Day)"
    if method == "EVO_FRIENDSHIP_NIGHT":
        return "Friendship (Night)"
    if method == "EVO_TRADE":
        return "Trade"
    if method == "EVO_TRADE_ITEM":
        return "Trade holding %s" % item(param)
    if method == "EVO_ITEM":
        return "Use %s" % item(param)
    if method == "EVO_LEVEL_ATK_GT_DEF":
        return "Level %s (Atk > Def)" % param
    if method == "EVO_LEVEL_ATK_EQ_DEF":
        return "Level %s (Atk = Def)" % param
    if method == "EVO_LEVEL_ATK_LT_DEF":
        return "Level %s (Atk < Def)" % param
    if method == "EVO_LEVEL_SILCOON":
        return "Level %s (random, Silcoon/Cascoon)" % param
    if method == "EVO_LEVEL_CASCOON":
        return "Level %s (random, Silcoon/Cascoon)" % param
    if method == "EVO_LEVEL_NINJASK":
        return "Level %s" % param
    if method == "EVO_LEVEL_SHEDINJA":
        return "Level %s (extra party slot + Poké Ball)" % param
    if method == "EVO_BEAUTY":
        return "Beauty %s" % param
    if method == "EVO_STONE_HELD":
        return "Use %s while holding %s" % (item(param), item(param2))
    warn("unknown evolution method %s" % method)
    return title_const(method, "EVO_") + " " + param


def parse_level_up(move_names):
    txt = read_c("src/data/pokemon/level_up_learnsets.h")
    arrays = {}
    for m in re.finditer(r"\b(\w+)\s*\[\s*\]\s*=\s*\{(.*?)\};", txt, re.S):
        moves = [(int(lv), mv) for lv, mv in re.findall(r"LEVEL_UP_MOVE\(\s*(\d+)\s*,\s*(MOVE_\w+)\s*\)", m.group(2))]
        arrays[m.group(1)] = moves
    ptxt = read_c("src/data/pokemon/level_up_learnset_pointers.h")
    out = {}
    for key, body in designated_blocks(ptxt, "gLevelUpLearnsets"):
        sym = body.strip()
        if sym not in arrays:
            warn("level-up learnset %s for %s not found" % (sym, key))
            continue
        out[key] = [[lv, move_names[mv]] for lv, mv in arrays[sym]]
    return out


def parse_tmhm():
    txt = read_c("src/data/pokemon/tmhm_learnsets.h")
    arrays = {}
    for m in re.finditer(r"\b(\w+)\s*\[\s*\]\s*=\s*\{(.*?)\};", txt, re.S):
        codes = re.findall(r"TMHM\(\s*((?:TM|HM)\d+)\w*\s*\)", m.group(2))
        arrays[m.group(1)] = codes
    out = {}
    for key, body in designated_blocks(txt, "gTMHMLearnsets"):
        sym = body.strip()
        if sym not in arrays:
            warn("TM/HM learnset %s for %s not found" % (sym, key))
            continue
        codes = sorted(set(arrays[sym]), key=lambda c: (0 if c.startswith("TM") else 1, int(c[2:])))
        out[key] = codes
    return out


def parse_tm_table(move_names):
    txt = read_c("src/data/party_menu.h")
    body = array_body(txt, "sTMHMMoves")
    moves = re.findall(r"MOVE_\w+", body)
    out = {}
    tm_count = 50
    for i, mv in enumerate(moves):
        code = "TM%02d" % (i + 1) if i < tm_count else "HM%02d" % (i - tm_count + 1)
        out[code] = move_names[mv]
    return out


def parse_tutor(move_names):
    txt = read_c("src/data/pokemon/tutor_learnsets.h")
    tutor_moves = {}
    for key, body in designated_blocks(txt, "sTutorMoves"):
        tutor_moves[key] = body.strip()
    out = {}
    for key, body in designated_blocks(txt, "sTutorLearnsets"):
        names = []
        for mv in re.findall(r"TUTOR\(\s*(MOVE_\w+)\s*\)", body):
            names.append(move_names[mv])
        out[key] = names
    # Ultimate (starter) tutors handled in CanLearnTutorMove() in party_menu.c
    pm = read_c("src/party_menu.c")
    fm = re.search(r"CanLearnTutorMove\s*\([^)]*\)\s*\{(.*?)\n\}", pm, re.S)
    gm = re.search(r"GetTutorMove\s*\([^)]*\)\s*\{(.*?)\n\}", pm, re.S)
    tutor_to_move = {}
    if gm:
        for t, mv in re.findall(r"case\s+(TUTOR_MOVE_\w+)\s*:\s*return\s+(MOVE_\w+)", gm.group(1)):
            tutor_to_move[t] = mv
    if fm:
        for t, sp in re.findall(r"case\s+(TUTOR_MOVE_\w+)\s*:\s*if\s*\(\s*species\s*==\s*(SPECIES_\w+)\s*\)", fm.group(1)):
            mv = tutor_to_move.get(t, "MOVE_" + t[len("TUTOR_MOVE_"):])
            if mv in move_names:
                out.setdefault(sp, []).append(move_names[mv])
    else:
        warn("CanLearnTutorMove not found; ultimate tutor moves skipped")
    return out


def parse_egg_moves(move_names):
    txt = read_c("src/data/pokemon/egg_moves.h")
    body = array_body(txt, "gEggMoves")
    out = {}
    for m in re.finditer(r"egg_moves\(\s*(\w+)\s*,(.*?)\)", body, re.S):
        out["SPECIES_" + m.group(1)] = [move_names[mv] for mv in re.findall(r"MOVE_\w+", m.group(2))]
    return out


def parse_moves(move_names, type_names):
    txt = read_c("src/data/battle_moves.h")
    out = {}
    for key, body in designated_blocks(txt, "gBattleMoves"):
        if key == "MOVE_NONE":
            continue
        f = {}
        for m in re.finditer(r"\.(\w+)\s*=\s*([^,\n]+)", body):
            f[m.group(1)] = m.group(2).strip()
        name = move_names.get(key)
        if not name:
            warn("no name for %s" % key)
            continue
        tconst = f.get("type", "TYPE_NORMAL")
        tname = type_names.get(tconst, title_const(tconst, "TYPE_"))
        power = int(f.get("power", "0"), 0)
        chance = int(f.get("secondaryEffectChance", "0"), 0)
        if power == 0:
            cat = "Status"
        elif tname in PHYSICAL_TYPES:
            cat = "Physical"
        else:
            cat = "Special"
        eff = effect_text(f.get("effect", "EFFECT_HIT"))
        if f.get("effect") == "EFFECT_SEMI_INVULNERABLE" and chance:
            eff += ", paralyze"  # Bounce
        if 0 < chance < 100 and eff not in ("Hit", "-"):
            eff = "%s %d%%" % (eff, chance)
        out[name] = {
            "type": tname,
            "power": power,
            "acc": int(f.get("accuracy", "0"), 0),
            "pp": int(f.get("pp", "0"), 0),
            "cat": cat,
            "prio": int(f.get("priority", "0"), 0),
            "effect": eff,
            "chance": chance,
        }
    return out


def parse_type_chart(type_names, defines):
    txt = read_c("src/battle_main.c")
    body = array_body(txt, "gTypeEffectiveness")
    mul_consts = parse_defines("include/battle_main.h")
    tokens = [t.strip() for t in body.split(",") if t.strip()]
    chart = {}
    for i in range(0, len(tokens) - 2, 3):
        a, d, mul = tokens[i:i + 3]
        if a == "TYPE_ENDTABLE":
            break
        if a == "TYPE_FORESIGHT":
            continue  # separator: following Ghost immunities are treated as normal
        mv = mul_consts.get(mul)
        if mv is None:
            mv = int(mul, 0)
        x = mv / 10
        if x == int(x):
            x = int(x)
        if a not in type_names or d not in type_names:
            warn("type chart entry with unknown type %s/%s" % (a, d))
            continue
        chart.setdefault(type_names[a], {})[type_names[d]] = x
    return chart


def parse_dex_entries():
    txt = read_c("src/data/pokemon/pokedex_entries.h")
    out = {}
    for key, body in designated_blocks(txt, "gPokedexEntries"):
        f = {}
        cm = re.search(r"\.categoryName\s*=\s*_\((.*?)\)\s*,", body, re.S)
        f["category"] = c_string(cm.group(1)) if cm else ""
        for fld in ("height", "weight", "description_FR"):
            m = re.search(r"\.%s\s*=\s*([^,\n]+)" % fld, body)
            f[fld] = m.group(1).strip() if m else None
        out[key] = f
    return out


def parse_dex_text():
    txt = read_c("src/data/pokemon/pokedex_text_fr.h")
    out = {}
    for m in re.finditer(r"\b(\w+)\s*\[\s*\]\s*=\s*_\((.*?)\);", txt, re.S):
        out[m.group(1)] = c_string(m.group(2))
    return out


# --------------------------------------------------------------------------
# Main
# --------------------------------------------------------------------------

def main():
    if not REPO.exists():
        sys.exit("decomp not found at %s" % REPO)

    defines = parse_defines(
        "include/constants/species.h", "include/constants/pokemon.h",
        "include/constants/items.h", "include/constants/moves.h",
        "include/constants/abilities.h",
    )

    # Types (Gen 3 order by numeric id, excluding Mystery)
    type_consts = sorted(((v, k) for k, v in defines.items()
                          if k.startswith("TYPE_") and k not in ("TYPE_NONE",) and 0 <= v < 32),
                         key=lambda x: x[0])
    type_names = {}
    for v, k in type_consts:
        type_names[k] = TYPE_DISPLAY.get(k[5:], title_const(k, "TYPE_"))
    real_types = [type_names[k] for v, k in type_consts if k != "TYPE_MYSTERY"]

    # National dex enum
    dex_txt = read_c("include/constants/pokedex.h")
    nat_enum = parse_enum_after(dex_txt, "NATIONAL_DEX_BULBASAUR")
    # species -> national mapping (from pokemon.c)
    pk = read_c("src/pokemon.c")
    sp2nat = {}
    for name in re.findall(r"SPECIES_TO_NATIONAL\(\s*(\w+)\s*\)", array_body(pk, "sSpeciesToNationalPokedexNum")):
        if "NATIONAL_DEX_" + name in nat_enum:
            sp2nat["SPECIES_" + name] = nat_enum["NATIONAL_DEX_" + name]
        else:
            warn("no national dex constant for %s" % name)

    species_rom = parse_named_strings("src/data/text/species_names.h", "gSpeciesNames", "SPECIES_")
    move_rom = parse_named_strings("src/data/text/move_names.h", "gMoveNames", "MOVE_")
    ability_rom = parse_named_strings("src/data/text/abilities.h", "gAbilityNames", "ABILITY_")

    species_names = {k: rom_title(v) for k, v in species_rom.items()}
    move_names = {}
    for k, v in move_rom.items():
        if k == "MOVE_NONE":
            continue
        move_names[k] = MOVE_NAME_OVERRIDES.get(k) or gen3_name(k, "MOVE_", v)
    ability_names = {}
    for k, v in ability_rom.items():
        ability_names[k] = ABILITY_NAME_OVERRIDES.get(k) or rom_title(v)
    items = parse_items()

    info = parse_species_info(defines)
    evos = parse_evolutions()
    levelup = parse_level_up(move_names)
    tmhm = parse_tmhm()
    tutor = parse_tutor(move_names)
    egg = parse_egg_moves(move_names)
    dex_entries = parse_dex_entries()
    dex_text = parse_dex_text()
    moves = parse_moves(move_names, type_names)
    tms = parse_tm_table(move_names)
    chart = parse_type_chart(type_names, defines)

    # prevo map
    prevo = {}
    for src, lst in evos.items():
        for _, _, tgt, _ in lst:
            prevo.setdefault(tgt, src)

    # Words in dex text that are species names in ROM caps -> display case
    caps_species = {v.upper(): species_names[k] for k, v in species_rom.items() if k != "SPECIES_NONE"}

    # ROM-caps move names (longest first so "HYPER BEAM" wins over "BEAM")
    caps_moves = sorted(((v.upper(), move_names[k]) for k, v in move_rom.items() if k in move_names),
                        key=lambda x: -len(x[0]))
    caps_words = {"TRAINER": "Trainer", "TRAINERS": "Trainers", "BERRY": "Berry", "BERRIES": "Berries",
                  "POKéDEX": "Pokédex", "ITEM": "item", "ITEMS": "items", "TACKLES": "tackles"}

    def clean_flavor(s):
        s = re.sub(r"\s*\n\s*", " ", s).strip()
        s = s.replace("POKéMON", "Pokémon").replace("POKé BALL", "Poké Ball").replace("POKéDEX", "Pokédex")
        s = s.replace("POKé", "Poké")
        for rom, disp in caps_moves:
            if len(rom) >= 4:
                s = re.sub(r"(?<![A-Za-z])%s(?![A-Za-z])" % re.escape(rom), disp, s)
        s = re.sub(r"\b[A-Z]{3,}\b", lambda m: caps_words.get(m.group(0), m.group(0)), s)

        def fix(m):
            w = m.group(0)
            return caps_species.get(w, w)
        s = re.sub(r"[A-Z][A-Z.'\-♀♂2]*[A-Z2♀♂]", fix, s)
        return s

    num_species = defines.get("NUM_SPECIES")
    species_out = []
    for key, f in info.items():
        sid = defines.get(key)
        if sid is None or key == "SPECIES_NONE" or "OLD_UNOWN" in key or key == "SPECIES_EGG":
            continue
        if num_species is not None and sid >= num_species:
            continue
        name = species_names.get(key) or title_const(key, "SPECIES_")
        nat = sp2nat.get(key)
        if nat is None:
            warn("no national dex number for %s" % key)
            nat = 0

        types = []
        tm = re.findall(r"TYPE_\w+", f.get("types", ""))
        for t in tm:
            tn = type_names.get(t, title_const(t, "TYPE_"))
            if tn not in types:
                types.append(tn)

        stats = [int(f.get(k, "0"), 0) for k in ("baseHP", "baseAttack", "baseDefense",
                                                  "baseSpAttack", "baseSpDefense", "baseSpeed")]
        abilities = []
        for a in re.findall(r"ABILITY_\w+", f.get("abilities", "")):
            if a == "ABILITY_NONE":
                continue
            an = ability_names.get(a, title_const(a, "ABILITY_"))
            if an not in abilities:
                abilities.append(an)
        eggs = []
        for g in re.findall(r"EGG_GROUP_\w+", f.get("eggGroups", "")):
            gn = EGG_GROUP_NAMES.get(g, title_const(g, "EGG_GROUP_"))
            if gn and gn not in eggs:
                eggs.append(gn)
        held = []
        for slot in ("itemCommon", "itemRare"):
            it = f.get(slot, "ITEM_NONE")
            if it and it != "ITEM_NONE":
                nm = items.get(it, title_const(it, "ITEM_"))
                if nm not in held:
                    held.append(nm)
        evolutions = []
        for method, p1, tgt, p2 in evos.get(key, []):
            evolutions.append({"into": species_names.get(tgt, title_const(tgt, "SPECIES_")),
                               "text": evo_text(method, p1, p2, items)})
        pv = prevo.get(key)

        entry = dex_entries.get("NATIONAL_DEX_" + key[len("SPECIES_"):], {})
        flavor = ""
        if entry.get("description_FR"):
            flavor = clean_flavor(dex_text.get(entry["description_FR"], ""))
            if not flavor:
                warn("no FR dex text for %s (%s)" % (key, entry["description_FR"]))
        else:
            warn("no dex entry for %s" % key)

        species_out.append({
            "id": sid,
            "key": key,
            "name": name,
            "nat": nat,
            "types": types,
            "stats": stats,
            "abilities": abilities,
            "catchRate": int(f.get("catchRate", "0"), 0),
            "exp": int(f.get("expYield", "0"), 0),
            "growth": GROWTH_NAMES.get(f.get("growthRate", ""), title_const(f.get("growthRate", ""), "GROWTH_")),
            "eggGroups": eggs,
            "gender": parse_gender(f.get("genderRatio", "MON_GENDERLESS"), defines),
            "heldItems": held,
            "evolutions": evolutions,
            "prevo": species_names.get(pv) if pv else None,
            "learnset": levelup.get(key, []),
            "tmhm": tmhm.get(key, []),
            "tutor": tutor.get(key, []),
            "eggMoves": egg.get(key, []),
            "category": rom_title(entry.get("category", "")),
            "height": int(entry["height"], 0) if entry.get("height") else 0,
            "weight": int(entry["weight"], 0) if entry.get("weight") else 0,
            "flavor": flavor,
        })

    species_out.sort(key=lambda s: (s["nat"], s["id"]))

    dex = {
        "species": species_out,
        "moves": moves,
        "tms": tms,
        "typeChart": chart,
        "types": real_types,
    }

    # Sanity: every referenced move name exists in moves
    for s in species_out:
        for mv in [m for _, m in s["learnset"]] + s["tutor"] + s["eggMoves"]:
            if mv not in moves:
                warn("%s references unknown move %s" % (s["name"], mv))
    for code, mv in tms.items():
        if mv not in moves:
            warn("%s references unknown move %s" % (code, mv))

    OUT.parent.mkdir(parents=True, exist_ok=True)
    payload = json.dumps(dex, ensure_ascii=False, separators=(",", ":"))
    OUT.write_text(
        'window.GAME_DATA = window.GAME_DATA || {}; window.GAME_DATA["frlg"] = window.GAME_DATA["frlg"] || {}; '
        'window.GAME_DATA["frlg"].dex = ' + payload + ";\n",
        encoding="utf-8",
    )

    # ---------------- Report ----------------
    print("Wrote %s (%.1f KB)" % (OUT.relative_to(ROOT), OUT.stat().st_size / 1024))
    print("species: %d  moves: %d  TM/HM: %d  types: %d" % (len(species_out), len(moves), len(tms), len(real_types)))

    by_name = {s["name"]: s for s in species_out}
    for nm in ("Bulbasaur", "Eevee", "Wurmple", "Nincada", "Tyrogue", "Feebas", "Venusaur"):
        s = by_name.get(nm)
        if not s:
            print("spot-check: %s MISSING" % nm)
            continue
        print("--- %s #%d id=%d %s stats=%s abil=%s gender=%s eggs=%s held=%s" % (
            nm, s["nat"], s["id"], "/".join(s["types"]), s["stats"], s["abilities"], s["gender"],
            s["eggGroups"], s["heldItems"]))
        print("    evos=%s prevo=%s" % (s["evolutions"], s["prevo"]))
        print("    learnset=%s" % s["learnset"][:6], "... (%d)" % len(s["learnset"]))
        print("    tmhm=%d tutor=%s egg=%s" % (len(s["tmhm"]), s["tutor"], s["eggMoves"]))
        print("    %s, %d dm, %d hg: %s" % (s["category"], s["height"], s["weight"], s["flavor"][:90]))
    for mv in ("ThunderPunch", "Vice Grip", "Double-Edge", "Hi Jump Kick", "SmokeScreen", "Will-O-Wisp",
               "Selfdestruct", "Softboiled", "Tri Attack", "Icy Wind"):
        print("move %-13s %s" % (mv, moves.get(mv, "MISSING")))

    # Compare with names used in map_data.json
    if MAP_DATA.exists():
        md = json.loads(MAP_DATA.read_text(encoding="utf-8"))
        names = set(md.get("speciesTypes", {}).keys())
        for mk in md.get("markers", []):
            for p in mk.get("party", []) or []:
                if isinstance(p, dict) and p.get("species"):
                    names.add(p["species"])
        missing = sorted(n for n in names if n not in by_name)
        print("map_data.json species names not matching dex: %d %s" % (len(missing), missing))
        unseen = sorted(n for n in by_name if n not in md.get("speciesTypes", {}))
        print("dex species absent from map_data speciesTypes: %d %s" % (len(unseen), unseen[:20]))

    if WARNINGS:
        print("%d warnings (see stderr)" % len(WARNINGS))

    # Parse check
    node = shutil.which("node")
    if node:
        r = subprocess.run([node, "-e",
                            "global.window={};require(%s);const d=window.GAME_DATA.frlg.dex;"
                            "console.log('node parse OK:',d.species.length,'species,',Object.keys(d.moves).length,'moves')"
                            % json.dumps(str(OUT))], capture_output=True, text=True)
        print(r.stdout.strip() or r.stderr.strip())
    else:
        t = OUT.read_text(encoding="utf-8")
        json.loads(t[t.index(".dex = ") + 7:].rstrip().rstrip(";"))
        print("python JSON parse OK")


if __name__ == "__main__":
    main()
