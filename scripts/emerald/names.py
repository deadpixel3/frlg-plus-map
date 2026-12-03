"""Display-name helpers: turn ROM ALL-CAPS strings into Bulbapedia-style names."""

import re

TYPE_NAMES = [
    "Normal", "Fighting", "Flying", "Poison", "Ground", "Rock", "Bug", "Ghost", "Steel",
    "???", "Fire", "Water", "Grass", "Electric", "Psychic", "Ice", "Dragon", "Dark",
]
PHYSICAL_TYPES = {"Normal", "Fighting", "Flying", "Poison", "Ground", "Rock", "Bug", "Ghost", "Steel", "???"}

GROWTH = ["Medium Fast", "Erratic", "Fluctuating", "Medium Slow", "Fast", "Slow"]
EGG_GROUPS = ["None", "Monster", "Water 1", "Bug", "Flying", "Field", "Fairy", "Grass",
              "Human-Like", "Water 3", "Mineral", "Amorphous", "Water 2", "Ditto", "Dragon", "Undiscovered"]

MOVE_EXCEPTIONS = {
    "THUNDERPUNCH": "ThunderPunch", "THUNDERSHOCK": "ThunderShock", "DOUBLESLAP": "DoubleSlap",
    "SOLARBEAM": "SolarBeam", "POISONPOWDER": "PoisonPowder", "SONICBOOM": "SonicBoom",
    "BUBBLEBEAM": "BubbleBeam", "DYNAMICPUNCH": "DynamicPunch", "EXTREMESPEED": "ExtremeSpeed",
    "ANCIENTPOWER": "AncientPower", "DRAGONBREATH": "DragonBreath", "SMOKESCREEN": "SmokeScreen",
    "SMELLINGSALT": "SmellingSalt", "FEATHERDANCE": "FeatherDance", "GRASSWHISTLE": "GrassWhistle",
    "VICEGRIP": "ViceGrip", "OCTAZOOKA": "Octazooka", "SELFDESTRUCT": "Selfdestruct",
    "SOFTBOILED": "Softboiled", "DRAGONBREATH": "DragonBreath", "PSYCHUP": "Psych Up",
    "HI JUMP KICK": "Hi Jump Kick", "FAINT ATTACK": "Faint Attack", "SLACKOFF": "Slack Off",
}

ITEM_EXCEPTIONS = {
    "BLACKGLASSES": "BlackGlasses", "SILVERPOWDER": "SilverPowder", "NEVERMELTICE": "NeverMeltIce",
    "TWISTEDSPOON": "TwistedSpoon", "DEEPSEATOOTH": "DeepSeaTooth", "DEEPSEASCALE": "DeepSeaScale",
    "BRIGHTPOWDER": "BrightPowder", "ENERGYPOWDER": "EnergyPowder", "HP UP": "HP Up", "PP UP": "PP Up",
    "PP MAX": "PP Max", "TM CASE": "TM Case", "S.S. TICKET": "S.S. Ticket", "SECRETPOTION": "SecretPotion",
    "DEVON GOODS": "Devon Goods", "DEVON SCOPE": "Devon Scope", "GO-GOGGLES": "Go-Goggles",
    "POKéBLOCK CASE": "Pokéblock Case", "POKé BALL": "Poké Ball", "POKé DOLL": "Poké Doll",
    "POKé FLUTE": "Poké Flute", "MACH BIKE": "Mach Bike", "ACRO BIKE": "Acro Bike", "UP-GRADE": "Up-Grade",
    "KING'S ROCK": "King's Rock", "DRAGON FANG": "Dragon Fang", "DRAGON SCALE": "Dragon Scale",
    "X ATTACK": "X Attack", "X DEFEND": "X Defend", "X SPEED": "X Speed", "X ACCURACY": "X Accuracy",
    "X SPECIAL": "X Special", "EXP. SHARE": "Exp. Share", "LAVA COOKIE": "Lava Cookie",
    "MOOMOO MILK": "Moomoo Milk", "PARLYZ HEAL": "Parlyz Heal", "POKéNAV": "PokéNav",
}

SPECIAL_WORDS = {"PKMN": "Pokémon", "TV": "TV", "HP": "HP", "PP": "PP", "SS": "SS", "PC": "PC", "II": "II",
                 "AND": "&", "JR.": "Jr.", "SR.": "Sr."}


def _cap_word(w):
    if not w:
        return w
    if w in SPECIAL_WORDS:
        return SPECIAL_WORDS[w]
    # capitalise after hyphens, keep text after apostrophes lowercase
    parts = w.split("-")
    out = []
    for p in parts:
        if not p:
            out.append(p)
            continue
        out.append(p[0].upper() + p[1:].lower())
    return "-".join(out)


def title(s):
    s = s.strip()
    words = re.split(r"(\s+)", s)
    return "".join(w if w.isspace() else _cap_word(w) for w in words)


def species_name(raw):
    if raw in ("NIDORAN♀", "NIDORAN♂"):
        return "Nidoran" + raw[-1]
    if raw == "MR. MIME":
        return "Mr. Mime"
    if raw == "FARFETCH'D":
        return "Farfetch'd"
    if raw == "HO-OH":
        return "Ho-Oh"
    return title(raw)


def move_name(raw):
    if raw in MOVE_EXCEPTIONS:
        return MOVE_EXCEPTIONS[raw]
    return title(raw)


def item_name(raw):
    if raw in ITEM_EXCEPTIONS:
        return ITEM_EXCEPTIONS[raw]
    if re.match(r"^(TM|HM)\d\d$", raw):
        return raw
    return title(raw).replace("Poké ", "Poké ").replace("PokéBlock", "Pokéblock")


def ability_name(raw):
    return title(raw)


def trainer_name(raw):
    raw = raw.replace("&", " & ")
    return title(re.sub(r"\s+", " ", raw))


def class_name(raw):
    t = title(raw)
    t = t.replace("Pokémon Trainer", "Pokémon Trainer")
    return t


def pretty_map_name(name):
    """Route101 -> Route 101, PetalburgCity_Gym -> Petalburg City Gym, GraniteCave_B1F -> Granite Cave B1F"""
    n = name.replace("_", " ")
    n = re.sub(r"(?<=[a-z])(?=[A-Z])", " ", n)
    n = re.sub(r"(?<=[A-Za-z])(?=\d)", " ", n)
    n = re.sub(r"(?<=\d)(?=[A-Za-z]{2,})", " ", n)
    n = re.sub(r"\bB (\d)F\b", r"B\1F", n)
    n = re.sub(r"\b(\d) F\b", r"\1F", n)
    n = re.sub(r"\b(\d)F\b", r"\1F", n)
    n = n.replace("Pokemon", "Pokémon").replace("Poke Mart", "Poké Mart").replace("Mt ", "Mt. ")
    n = n.replace("Ss Tidal", "S.S. Tidal").replace("Sootopolis City Mystery Events House", "Sootopolis Mystery Events House")
    n = re.sub(r"\s+", " ", n).strip()
    n = re.sub(r"(\d) (R)\b", r"\1\2", n)
    return n


def mapsec_name(raw):
    return title(raw.replace("POKéMON", "POKéMON")).replace("Pokémon", "Pokémon")
