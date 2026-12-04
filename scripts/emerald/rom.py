"""Low-level helpers for reading a Pokémon Emerald (BPEE) based ROM.

Tables are located by content signatures rather than fixed offsets, so the
same code works on vanilla Emerald and on hacks rebuilt from the pokeemerald
decompilation (whose tables shift by a few hundred bytes).
"""

import re
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DECOMP = ROOT / ".repo" / "pokeemerald"


def load_charmap():
    cm = {}
    rev = {}
    for line in open(DECOMP / "charmap.txt", encoding="utf-8"):
        m = re.match(r"^'(.+)'\s*=\s*([0-9A-F]{2})\s*$", line.strip())
        if m:
            v = int(m.group(2), 16)
            cm.setdefault(v, m.group(1))
            rev.setdefault(m.group(1), v)
    # control codes / special glyphs we care about
    cm[0x00] = " "
    cm[0x53] = "PK"
    cm[0x54] = "MN"
    cm[0xFE] = "\n"
    cm[0xB4] = "'"
    cm[0xB5] = "♂"
    cm[0xB6] = "♀"
    cm[0xAD] = "."
    cm[0xB0] = "…"
    cm[0xB1] = "“"
    cm[0xB2] = "”"
    cm[0xB3] = "‘"
    return cm, rev


CHARMAP, REVMAP = load_charmap()


class Rom:
    def __init__(self, path):
        self.b = open(path, "rb").read()
        self.n = len(self.b)

    # -- primitives -------------------------------------------------------
    def u8(self, o):
        return self.b[o]

    def s8(self, o):
        v = self.b[o]
        return v - 256 if v > 127 else v

    def u16(self, o):
        return struct.unpack_from("<H", self.b, o)[0]

    def s16(self, o):
        return struct.unpack_from("<h", self.b, o)[0]

    def u32(self, o):
        return struct.unpack_from("<I", self.b, o)[0]

    def s32(self, o):
        return struct.unpack_from("<i", self.b, o)[0]

    def is_ptr(self, v):
        return 0x08000000 <= v < 0x08000000 + self.n

    def ptr(self, o):
        """Read a pointer at offset o, return file offset or None."""
        v = self.u32(o)
        if self.is_ptr(v):
            return v - 0x08000000
        return None

    def text(self, o, maxlen=4096):
        out = []
        i = o
        end = min(self.n, o + maxlen)
        while i < end:
            c = self.b[i]
            if c == 0xFF:
                break
            if c == 0xFC:  # control code with args
                code = self.b[i + 1]
                argl = {1: 1, 2: 1, 3: 1, 4: 3, 5: 1, 6: 1, 8: 1, 0x10: 2, 0x11: 2, 0x12: 1, 0x13: 1, 0x14: 1, 0x15: 0, 0x16: 0, 0x17: 0, 0x18: 0}.get(code, 0)
                i += 2 + argl
                continue
            if c == 0xFD:  # placeholder (player name etc.)
                ph = self.b[i + 1]
                out.append({1: "[PLAYER]", 2: "[VAR1]", 3: "[VAR2]", 4: "[VAR3]", 6: "[RIVAL]"}.get(ph, ""))
                i += 2
                continue
            if c in (0xFA, 0xFB):
                out.append("\n")
                i += 1
                continue
            out.append(CHARMAP.get(c, ""))
            i += 1
        s = "".join(out).replace("オカキクケ", "POKéBLOCK")  # bytes 55-59 are the POKéBLOCK ligature
        return s.replace("-\n", "-")  # a hyphen that ends a line joins the word, no space

    def fixed_text(self, o, n):
        return self.text(o, n)

    # -- search -----------------------------------------------------------
    def findall(self, pat, align=1):
        res = []
        i = self.b.find(pat)
        while i != -1:
            if i % align == 0:
                res.append(i)
            i = self.b.find(pat, i + 1)
        return res

    def refs(self, off):
        return self.findall(struct.pack("<I", 0x08000000 + off), 4)

    # -- LZ77 (BIOS type 0x10) -------------------------------------------
    def lz77(self, o):
        b = self.b
        assert b[o] == 0x10, f"not LZ77 at {hex(o)}"
        size = b[o + 1] | (b[o + 2] << 8) | (b[o + 3] << 16)
        out = bytearray()
        i = o + 4
        while len(out) < size:
            flags = b[i]
            i += 1
            for bit in range(8):
                if len(out) >= size:
                    break
                if flags & (0x80 >> bit):
                    x = b[i]
                    y = b[i + 1]
                    i += 2
                    length = (x >> 4) + 3
                    disp = (((x & 0xF) << 8) | y) + 1
                    for _ in range(length):
                        out.append(out[-disp])
                else:
                    out.append(b[i])
                    i += 1
        return bytes(out[:size])


def enc(text):
    return bytes(REVMAP[c] for c in text)


def palette16(rom, o):
    """Read a 16-colour GBA palette (BGR555) -> list of (r,g,b)."""
    out = []
    for i in range(16):
        c = rom.u16(o + i * 2)
        r = (c & 31) * 255 // 31
        g = ((c >> 5) & 31) * 255 // 31
        bl = ((c >> 10) & 31) * 255 // 31
        out.append((r, g, bl))
    return out


def palette_from_bytes(data):
    out = []
    for i in range(16):
        c = data[i * 2] | (data[i * 2 + 1] << 8)
        out.append(((c & 31) * 255 // 31, ((c >> 5) & 31) * 255 // 31, ((c >> 10) & 31) * 255 // 31))
    return out
