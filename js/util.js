/* Shared state + helpers for PokéAtlas */
(() => {
  "use strict";

  const PX = (window.PX = window.PX || {});
  PX.BUILD = ((document.currentScript && document.currentScript.src.match(/[?&]v=([^&]+)/)) || [])[1] || "0";

  PX.GAMES = {
    frlg: { id: "frlg", label: "FireRed & LeafGreen", short: "FRLG", files: ["map", "dex", "guide"], accent: "#f97316" },
    emerald: { id: "emerald", label: "Emerald", short: "Emerald", files: ["map", "dex", "guide"], accent: "#10b981" },
  };

  PX.state = {
    game: null,
    view: "map",
    ver: "BOTH",
    data: null, // GAME_DATA[game]
    progress: {}, // game -> Set of ids
    hiddenCats: {}, // game -> Set
    hideFound: false,
    showLabels: true,
    showZones: true,
    sidebarCollapsed: false,
  };

  PX.CATEGORIES = {
    item: { label: "Items", icon: "🔴", color: "#ef4444", count: true },
    tm: { label: "TMs & HMs", icon: "💿", color: "#a855f7", count: true },
    hidden_item: { label: "Hidden Items", icon: "✨", color: "#f59e0b", count: true },
    trainer: { label: "Trainers", icon: "⚔️", color: "#3b82f6", count: true },
    gym: { label: "Gyms & Bosses", icon: "🏆", color: "#f97316", count: true },
    pokemon: { label: "Gift & Static Pokémon", icon: "⭐", color: "#10b981", count: true },
    npc: { label: "NPCs, Shops & Tutors", icon: "💬", color: "#06b6d4", count: false },
    location: { label: "Entrances", icon: "🚪", color: "#64748b", count: false },
  };

  PX.ENC_LABELS = {
    land: "🌿 Grass / Cave",
    water: "🌊 Surfing",
    rock_smash: "🪨 Rock Smash",
    old_rod: "🎣 Old Rod",
    good_rod: "🎣 Good Rod",
    super_rod: "🎣 Super Rod",
    special_fishing: "🎣 Special Fishing (6 tiles)",
  };

  PX.TYPE_COLORS = {
    Normal: "#a8a77a", Fire: "#ee8130", Water: "#6390f0", Electric: "#f7d02c", Grass: "#7ac74c", Ice: "#96d9d6",
    Fighting: "#c22e28", Poison: "#a33ea1", Ground: "#e2bf65", Flying: "#a98ff3", Psychic: "#f95587", Bug: "#a6b91a",
    Rock: "#b6a136", Ghost: "#735797", Dragon: "#6f35fc", Dark: "#705746", Steel: "#b7b7ce", "???": "#68a090",
  };
  PX.TYPES = ["Normal", "Fire", "Water", "Electric", "Grass", "Ice", "Fighting", "Poison", "Ground", "Flying",
    "Psychic", "Bug", "Rock", "Ghost", "Dragon", "Dark", "Steel"];

  // ---------- DOM ----------
  PX.$ = (id) => document.getElementById(id);
  PX.esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  PX.md = (s) => PX.esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
  PX.norm = (s) =>
    String(s || "").toLowerCase().replace(/♀/g, "f").replace(/♂/g, "m").replace(/é/g, "e").replace(/[^a-z0-9]/g, "");
  PX.slug = (s) => String(s || "").toLowerCase().replace(/é/g, "e").replace(/[^a-z0-9]/g, "");

  PX.toast = (msg) => {
    const t = PX.$("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(PX._toastT);
    PX._toastT = setTimeout(() => t.classList.add("hidden"), 2200);
  };

  // ---------- Dex lookups ----------
  PX.buildIndexes = () => {
    const d = PX.state.data;
    const dex = d.dex || { species: [], moves: {} };
    d.speciesByNorm = {};
    for (const p of dex.species) {
      p.bst = p.stats.reduce((a, b) => a + b, 0);
      d.speciesByNorm[PX.norm(p.name)] = p;
    }
    d.movesByNorm = {};
    for (const [name, mv] of Object.entries(dex.moves || {})) {
      mv.name = name;
      d.movesByNorm[PX.norm(name)] = mv;
    }
    d.markersById = {};
    for (const m of d.map.markers) d.markersById[m.id] = m;
    d.zonesById = {};
    for (const L of d.map.layers) for (const z of L.zones || []) if (!d.zonesById[z.id]) d.zonesById[z.id] = { ...z, layer: L.id };
    // availability: species -> [{zoneId, zoneName, method, min, max, rate, ver}]
    d.avail = {};
    for (const L of d.map.layers) {
      for (const z of L.zones || []) {
        if (!z.encounters) continue;
        for (const [ver, tbl] of Object.entries(z.encounters)) {
          for (const [method, slots] of Object.entries(tbl || {})) {
            for (const s of slots) {
              const k = PX.norm(s.species);
              (d.avail[k] = d.avail[k] || []).push({ zoneId: z.id, zoneName: z.name, layer: L.id, method, ver, min: s.min, max: s.max, rate: s.rate });
            }
          }
        }
      }
    }
    // gift/static markers
    d.giftAvail = {};
    for (const m of d.map.markers) {
      if (m.category !== "pokemon") continue;
      const sp = m.species || PX.speciesFromTitle(m.title);
      if (!sp) continue;
      const k = PX.norm(sp);
      (d.giftAvail[k] = d.giftAvail[k] || []).push(m);
    }
  };

  PX.speciesFromTitle = (title) => {
    const d = PX.state.data;
    if (!d || !d.speciesByNorm) return null;
    const words = String(title || "").replace(/\(.*?\)/g, "").replace(/^(Gift|Static|Wild)\s+/i, "").split(/\s+/);
    for (let n = Math.min(3, words.length); n >= 1; n--) {
      for (let i = 0; i + n <= words.length; i++) {
        const cand = words.slice(i, i + n).join(" ");
        const p = d.speciesByNorm[PX.norm(cand)];
        if (p) return p.name;
      }
    }
    return null;
  };

  PX.species = (name) => {
    const d = PX.state.data;
    return d && d.speciesByNorm ? d.speciesByNorm[PX.norm(name)] : null;
  };
  PX.move = (name) => {
    const d = PX.state.data;
    return d && d.movesByNorm ? d.movesByNorm[PX.norm(name)] : null;
  };

  PX.iconUrl = (name) => {
    const p = PX.species(name);
    return p ? `assets/sprites/pokemon/icons/${p.nat}.png` : "";
  };
  PX.frontUrl = (name) => {
    const p = PX.species(name);
    return p ? `assets/sprites/pokemon/front/${p.nat}.png` : "";
  };
  // "Poké Ball · after you get the Pokédex" -> name + small stage tag
  PX.shopName = (name) => {
    const m = /^(.+?) · (.+)$/.exec(String(name || ""));
    return m ? `${PX.esc(m[1])} <small class="shop-tag">${PX.esc(m[2])}</small>` : PX.esc(name);
  };
  PX.itemIconUrl = (name) => {
    let n = String(name || "")
      .replace(/^Inside [^:]*:\s*/i, "") // strip the "Inside <building>:" prefix of interior markers
      .replace(/^(?:NPC\s+)?Gift:\s*/i, "")
      .replace(/^Hidden:\s*/i, "")
      .replace(/\s*[×x]\s*\d+\s*$/i, "")
      .replace(/^\d+ Coins$/, "Coin Case")
      .trim();
    const tm = n.match(/^(TM|HM)\s?(\d+)/i);
    if (tm) return `assets/sprites/items/${tm[1].toLowerCase()}${tm[2].padStart(2, "0")}.png`;
    return `assets/sprites/items/${PX.slug(n)}.png`;
  };

  PX.img = (src, cls = "", alt = "") =>
    src ? `<img src="${PX.esc(src)}" class="${cls}" alt="${PX.esc(alt)}" loading="lazy" onerror="this.style.visibility='hidden'" />` : "";
  PX.pokeIcon = (name, cls = "poke-icon") => PX.img(PX.iconUrl(name), cls, name);

  PX.typeBadge = (t, small = false) =>
    `<span class="type-badge${small ? " sm" : ""}" style="--tc:${PX.TYPE_COLORS[t] || "#64748b"}">${PX.esc(t)}</span>`;
  PX.typeBadges = (name, small = true) => {
    const p = PX.species(name);
    return p ? p.types.map((t) => PX.typeBadge(t, small)).join("") : "";
  };

  // ---------- Type math ----------
  PX.typeChart = () => (PX.state.data && PX.state.data.dex && PX.state.data.dex.typeChart) || {};
  PX.eff = (atk, defTypes) => {
    const c = PX.typeChart()[atk] || {};
    let m = 1;
    for (const d of defTypes) if (c[d] !== undefined) m *= c[d];
    return m;
  };
  PX.defensive = (types) => {
    const out = {};
    for (const a of PX.TYPES) out[a] = PX.eff(a, types);
    return out;
  };
  PX.multLabel = (m) => (m === 0 ? "0" : m === 0.25 ? "¼" : m === 0.5 ? "½" : m === 1 ? "1" : m === 2 ? "2" : m === 4 ? "4" : String(m));
  PX.multClass = (m) => (m === 0 ? "m0" : m < 1 ? (m <= 0.25 ? "m025" : "m05") : m > 1 ? (m >= 4 ? "m4" : "m2") : "m1");

  PX.matchupHtml = (types) => {
    const def = PX.defensive(types);
    const groups = [
      ["4× weak", (m) => m >= 4, "w4"],
      ["2× weak", (m) => m === 2, "w2"],
      ["½× resist", (m) => m === 0.5, "r2"],
      ["¼× resist", (m) => m === 0.25, "r4"],
      ["Immune", (m) => m === 0, "im"],
    ];
    return groups
      .map(([label, f, cls]) => {
        const ts = PX.TYPES.filter((t) => f(def[t]));
        if (!ts.length) return "";
        return `<div class="matchup-row"><span class="matchup-label ${cls}">${label}</span><div class="matchup-types">${ts
          .map((t) => PX.typeBadge(t, true))
          .join("")}</div></div>`;
      })
      .join("");
  };

  // Compact defensive matchup strip (weaknesses, resists, immunities), shown on every Pokémon card
  PX.weakHtml = (types, opts = {}) => {
    if (!types || !types.length) return "";
    const def = PX.defensive(types);
    const w4 = PX.TYPES.filter((t) => def[t] >= 4);
    const w2 = PX.TYPES.filter((t) => def[t] === 2);
    const r4 = PX.TYPES.filter((t) => def[t] === 0.25);
    const r2 = PX.TYPES.filter((t) => def[t] === 0.5);
    const im = PX.TYPES.filter((t) => def[t] === 0);
    const wb = (t, x) =>
      `<span class="wk-badge${x ? " x4" : ""}" style="--tc:${PX.TYPE_COLORS[t]}" title="${t} moves hit ${x ? "4" : "2"}×">${x ? '<b class="wk-x">4×</b>' : ""}${t}</span>`;
    const rb = (t, q) =>
      `<span class="wk-badge ${q ? "r4" : "rs"}" style="--tc:${PX.TYPE_COLORS[t]}" title="${t} moves hit ${q ? "¼" : "½"}×">${q ? '<b class="wk-x">¼×</b>' : ""}${t}</span>`;
    const wChips = w4.map((t) => wb(t, true)).join("") + w2.map((t) => wb(t, false)).join("");
    const rChips = r4.map((t) => rb(t, true)).join("") + r2.map((t) => rb(t, false)).join("");
    let h = `<span class="wk-lbl">Weak to</span><span class="wk-chips">${wChips || '<span class="wk-none">nothing</span>'}</span>`;
    if (rChips)
      h += `<span class="wk-lbl rs">Resists</span><span class="wk-chips">${rChips}</span>`;
    if (im.length)
      h += `<span class="wk-lbl im">Immune</span><span class="wk-chips">${im.map((t) => `<span class="wk-badge im" style="--tc:${PX.TYPE_COLORS[t]}" title="${t} moves have no effect">${t}</span>`).join("")}</span>`;
    return `<${opts.tag || "div"} class="weak-row">${h}</${opts.tag || "div"}>`;
  };
  PX.weakOf = (name, opts) => {
    const p = PX.species(name);
    return p ? PX.weakHtml(p.types, opts) : "";
  };

  // ---------- Party rendering (trainers) ----------
  PX.partyHtml = (party, opts = {}) => {
    if (!party || !party.length) return `<div class="muted">No Pokémon data.</div>`;
    return `<div class="party">${party
      .map((mon) => {
        const p = PX.species(mon.species);
        const moves = (mon.moves || [])
          .map((mn) => {
            const mv = PX.move(mn);
            const tc = mv ? PX.TYPE_COLORS[mv.type] : "#475569";
            const tip = mv ? `${mv.type} · ${mv.cat}${mv.power ? " · " + mv.power + " pow" : ""}${mv.acc ? " · " + mv.acc + "%" : ""}` : "";
            return `<span class="move-chip" style="--tc:${tc}" title="${PX.esc(tip)}">${PX.esc(mn)}</span>`;
          })
          .join("");
        return `<div class="party-mon" data-species="${PX.esc(mon.species)}">
          <div class="pm-head">
            ${PX.pokeIcon(mon.species, "poke-icon lg")}
            <div class="pm-id">
              <div class="pm-name"><a href="#" class="dex-link" data-species="${PX.esc(mon.species)}">${PX.esc(mon.species)}</a> <span class="pm-lv">${mon.level == null ? "Lv. = your lead" : "Lv. " + mon.level}</span></div>
              <div class="pm-types">${p ? p.types.map((t) => PX.typeBadge(t, true)).join("") : ""}</div>
            </div>
            ${mon.item ? `<span class="pm-item" title="Held: ${PX.esc(mon.item)}">${PX.img(PX.itemIconUrl(mon.item), "item-icon")}<span>${PX.esc(mon.item)}</span></span>` : ""}
          </div>
          ${p ? PX.weakHtml(p.types) : ""}
          ${moves ? `<div class="pm-moves">${moves}</div>` : ""}
        </div>`;
      })
      .join("")}</div>`;
  };

  // Party with switchable team variants (starter-dependent rivals, rematches)
  PX.teamTabsHtml = (m) => {
    const tabs = [{ label: m.label || "Team", party: m.party, double: m.double }].concat(m.variants || []).concat(m.rematches || []);
    if (tabs.length < 2) return PX.partyHtml(m.party);
    const pane = (t) =>
      `${t.note ? `<div class="tab-note">${PX.esc(t.note)}</div>` : ""}${t.double ? '<div class="pill warn">Double Battle</div>' : ""}${PX.partyHtml(t.party)}`;
    const tabSet = (list, cls = "") =>
      `<div class="team-tabs ${cls}"><div class="tabs">${list
        .map((t, i) => `<button class="tab ${i === 0 ? "active" : ""}" data-i="${i}">${PX.esc(t.label || "Team")}</button>`)
        .join("")}</div>${list.map((t, i) => `<div class="tab-pane ${i === 0 ? "" : "hidden"}" data-pane="${i}">${t.html}</div>`).join("")}</div>`;
    // "Group · Choice" labels (e.g. which character you play · which starter you chose) -> two rows of tabs
    const split = tabs.map((t) => /^(.+?) · (.+)$/.exec(t.label || ""));
    const groups = [...new Set(split.map((s) => s && s[1]))];
    if (split.every(Boolean) && groups.length > 1)
      return tabSet(
        groups.map((g) => ({
          label: g,
          html: tabSet(tabs.filter((_, i) => split[i][1] === g).map((t) => ({ label: /^.+? · (.+)$/.exec(t.label)[1], html: pane(t) })), "sub"),
        })),
        "grouped"
      );
    return tabSet(tabs.map((t) => ({ label: t.label, html: pane(t) })));
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".team-tabs .tab");
    if (!b) return;
    const root = b.closest(".team-tabs");
    root.querySelectorAll(":scope > .tabs .tab").forEach((x) => x.classList.toggle("active", x === b));
    root.querySelectorAll(":scope > .tab-pane").forEach((p) => p.classList.toggle("hidden", p.dataset.pane !== b.dataset.i));
  });

  // ---------- Progress persistence ----------
  const PROG_KEY = "pokeatlas_progress_v2";
  PX.loadProgress = () => {
    let obj = {};
    try {
      obj = JSON.parse(localStorage.getItem(PROG_KEY) || "{}");
    } catch (_) {}
    // migrate legacy v1 map progress
    try {
      const old = JSON.parse(localStorage.getItem("frlg_plus_map_progress_v1") || "null");
      if (Array.isArray(old) && !obj.frlg) obj.frlg = old;
    } catch (_) {}
    for (const g of Object.keys(PX.GAMES)) PX.state.progress[g] = new Set(obj[g] || []);
    try {
      const prefs = JSON.parse(localStorage.getItem("pokeatlas_prefs") || "{}");
      for (const g of Object.keys(PX.GAMES)) PX.state.hiddenCats[g] = new Set((prefs.hiddenCats || {})[g] || []);
      PX.state.hideFound = !!prefs.hideFound;
      PX.state.showLabels = prefs.showLabels !== false;
      PX.state.showZones = prefs.showZones !== false;
      PX.state.ver = prefs.ver || "BOTH";
      PX.state.sidebarCollapsed = !!prefs.sidebarCollapsed;
    } catch (_) {}
  };
  PX.saveProgress = () => {
    const obj = {};
    for (const [g, s] of Object.entries(PX.state.progress)) obj[g] = [...s];
    try {
      localStorage.setItem(PROG_KEY, JSON.stringify(obj));
    } catch (_) {}
  };
  PX.savePrefs = () => {
    const hc = {};
    for (const [g, s] of Object.entries(PX.state.hiddenCats)) hc[g] = [...s];
    try {
      localStorage.setItem(
        "pokeatlas_prefs",
        JSON.stringify({
          hiddenCats: hc,
          hideFound: PX.state.hideFound,
          showLabels: PX.state.showLabels,
          showZones: PX.state.showZones,
          ver: PX.state.ver,
          sidebarCollapsed: PX.state.sidebarCollapsed,
        })
      );
    } catch (_) {}
  };
  PX.found = () => PX.state.progress[PX.state.game] || new Set();
  PX.isFound = (id) => PX.found().has(id);
  PX.toggleFound = (id, val) => {
    const s = PX.found();
    const on = val === undefined ? !s.has(id) : val;
    if (on) s.add(id);
    else s.delete(id);
    PX.saveProgress();
    document.dispatchEvent(new CustomEvent("px:progress", { detail: { id, on } }));
    return on;
  };

  // ---------- Drawer ----------
  PX.openDrawer = (badgeHtml, bodyHtml, color) => {
    const dr = PX.$("detail-drawer");
    const badge = PX.$("drawer-badge");
    badge.innerHTML = badgeHtml;
    badge.style.setProperty("--bc", color || "#38bdf8");
    PX.$("drawer-body").innerHTML = bodyHtml;
    PX.$("drawer-body").scrollTop = 0;
    dr.classList.remove("hidden");
  };
  PX.closeDrawer = () => {
    PX.$("detail-drawer").classList.add("hidden");
    document.dispatchEvent(new CustomEvent("px:drawerclose"));
  };

  // ---------- Encounters table ----------
  PX.encounterHtml = (z, ver) => {
    const enc = z.encounters || {};
    const versions = Object.keys(enc);
    const multi = versions.length > 1;
    const order = ["land", "water", "rock_smash", "old_rod", "good_rod", "super_rod", "special_fishing"];
    const showVers = multi && ver === "BOTH" ? versions : multi ? [ver] : versions;
    let html = "";
    for (const method of order) {
      const rows = new Map();
      for (const v of showVers) {
        for (const s of (enc[v] && enc[v][method]) || []) {
          const r = rows.get(s.species) || { species: s.species, per: {} };
          r.per[v] = s;
          rows.set(s.species, r);
        }
      }
      if (!rows.size) continue;
      const list = [...rows.values()].sort((a, b) => {
        const ra = Math.max(...Object.values(a.per).map((s) => s.rate));
        const rb = Math.max(...Object.values(b.per).map((s) => s.rate));
        return rb - ra;
      });
      html += `<div class="enc-group"><div class="enc-group-title">${PX.ENC_LABELS[method] || method}</div>
        <div class="enc-list">${list
          .map((r) => {
            const ss = Object.values(r.per);
            const mn = Math.min(...ss.map((s) => s.min));
            const mx = Math.max(...ss.map((s) => s.max));
            const rates = showVers.map((v) => (r.per[v] ? r.per[v].rate : null));
            const uniq = [...new Set(rates.filter((x) => x !== null))];
            const rateStr = uniq.length === 1 ? `${uniq[0]}%` : rates.map((x) => (x === null ? "—" : x + "%")).join(" / ");
            const pills =
              multi && ver === "BOTH"
                ? `<span class="ver-pills">${versions.map((v) => `<span class="ver-pill ${v.toLowerCase()} ${r.per[v] ? "on" : "off"}">${v}</span>`).join("")}</span>`
                : "";
            return `<a href="#" class="enc-row dex-link" data-species="${PX.esc(r.species)}">
              ${PX.pokeIcon(r.species)}
              <span class="enc-name"><span class="enc-title"><span class="enc-sp">${PX.esc(r.species)}</span><span class="enc-types">${PX.typeBadges(r.species)}</span></span>${PX.weakOf(r.species, { tag: "span" })}</span>
              <span class="enc-meta">
                <span class="enc-rate"><span class="rate-bar" style="--r:${Math.min(100, uniq[0] || 0)}%"></span>${rateStr}</span>
                <span class="enc-sub"><span class="enc-lv">Lv. ${mn === mx ? mn : mn + "–" + mx}</span>${pills}</span>
              </span>
            </a>`;
          })
          .join("")}</div>${[...new Set(list.flatMap((r) => Object.values(r.per).map((s) => s.note).filter(Boolean)))]
          .map((n) => `<div class="note">${PX.esc(n)}</div>`)
          .join("")}</div>`;
    }
    if (z.note) html += `<div class="note">${PX.esc(z.note)}</div>`;
    return html || `<div class="muted">No wild Pokémon in this area.</div>`;
  };

  PX.statBar = (label, v, max = 255) => {
    const pct = Math.min(100, (v / 180) * 100);
    const hue = Math.min(140, (v / 150) * 140);
    return `<div class="stat-row"><span class="stat-label">${label}</span><span class="stat-val">${v}</span><span class="stat-track"><span class="stat-fill" style="width:${pct}%;background:hsl(${hue} 70% 50%)"></span></span></div>`;
  };

  // Generic delegated click for dex links anywhere
  document.addEventListener("click", (e) => {
    const a = e.target.closest(".dex-link");
    if (a && a.dataset.species) {
      e.preventDefault();
      PX.go(`dex/${encodeURIComponent(a.dataset.species)}`);
    }
    const ml = e.target.closest(".map-link");
    if (ml) {
      e.preventDefault();
      if (ml.dataset.marker) PX.go(`map?m=${encodeURIComponent(ml.dataset.marker)}`);
      else if (ml.dataset.zone) PX.go(`map?z=${encodeURIComponent(ml.dataset.zone)}`);
    }
  });

  PX.go = (path) => {
    const h = `#/${PX.state.game}/${path}`;
    if (location.hash === h) window.dispatchEvent(new HashChangeEvent("hashchange"));
    else location.hash = h;
  };
})();
