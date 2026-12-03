/* Pokédex view */
(() => {
  "use strict";
  const PX = window.PX;
  const { $, esc } = PX;
  const DV = (PX.dexView = { current: null });

  DV.onGameLoaded = () => {
    const sel = $("dex-type");
    sel.innerHTML = `<option value="">All types</option>` + PX.TYPES.map((t) => `<option>${t}</option>`).join("");
    DV.current = null;
    renderList();
  };

  function obtainable(p) {
    const d = PX.state.data;
    const k = PX.norm(p.name);
    return (d.avail[k] && d.avail[k].length) || (d.giftAvail[k] && d.giftAvail[k].length);
  }

  function renderList() {
    const d = PX.state.data;
    const q = PX.norm($("dex-search").value);
    const type = $("dex-type").value;
    const av = $("dex-avail").value;
    const sort = $("dex-sort").value;
    let list = d.dex.species.filter((p) => {
      if (q && !PX.norm(p.name).includes(q) && String(p.nat) !== $("dex-search").value.trim()) return false;
      if (type && !p.types.includes(type)) return false;
      if (av === "wild" && !obtainable(p)) return false;
      if (av === "none" && obtainable(p)) return false;
      return true;
    });
    const idx = { atk: 1, spa: 3, spe: 5 };
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "bst") list.sort((a, b) => b.bst - a.bst);
    else if (idx[sort] !== undefined) list.sort((a, b) => b.stats[idx[sort]] - a.stats[idx[sort]]);
    else list.sort((a, b) => a.nat - b.nat);
    $("dex-list").innerHTML =
      list
        .map(
          (p) => `<a href="#/${PX.state.game}/dex/${encodeURIComponent(p.name)}" class="dex-row ${DV.current === p.name ? "active" : ""} ${obtainable(p) ? "" : "unavail"}" data-name="${esc(p.name)}">
          ${PX.img(`assets/sprites/pokemon/icons/${p.nat}.png`, "poke-icon")}
          <span class="dex-no">#${String(p.nat).padStart(3, "0")}</span>
          <span class="dex-name">${esc(p.name)}</span>
          <span class="dex-types">${p.types.map((t) => `<i class="tdot" style="--tc:${PX.TYPE_COLORS[t]}" title="${t}"></i>`).join("")}</span>
          ${sort === "bst" ? `<span class="dex-bst">${p.bst}</span>` : ""}
        </a>`
        )
        .join("") || `<div class="muted pad">No Pokémon match.</div>`;
    $("dex-list").dataset.count = list.length;
  }

  ["dex-search", "dex-type", "dex-avail", "dex-sort"].forEach((id) =>
    document.addEventListener("DOMContentLoaded", () => {})
  );
  setTimeout(() => {
    ["dex-search", "dex-type", "dex-avail", "dex-sort"].forEach((id) => $(id).addEventListener("input", renderList));
  }, 0);

  function evoChain(p) {
    const d = PX.state.data;
    // walk to root
    let root = p;
    let guard = 0;
    while (root.prevo && guard++ < 5) {
      const pr = PX.species(root.prevo);
      if (!pr) break;
      root = pr;
    }
    function node(sp) {
      const kids = (sp.evolutions || []).map((e) => ({ e, p: PX.species(e.into) })).filter((x) => x.p);
      const me = `<a href="#/${PX.state.game}/dex/${encodeURIComponent(sp.name)}" class="evo-mon ${sp.name === p.name ? "cur" : ""}">${PX.img(`assets/sprites/pokemon/front/${sp.nat}.png`, "evo-sprite")}<span>${esc(sp.name)}</span></a>`;
      if (!kids.length) return `<div class="evo-node">${me}</div>`;
      return `<div class="evo-node">${me}<div class="evo-kids">${kids
        .map((k) => `<div class="evo-branch"><span class="evo-arrow">→<small>${esc(k.e.text)}</small></span>${node(k.p)}</div>`)
        .join("")}</div></div>`;
    }
    return node(root);
  }

  function moveRow(lvl, name, extra = "") {
    const mv = PX.move(name);
    if (!mv) return `<tr><td>${esc(lvl)}</td><td>${esc(name)}</td><td colspan="4"></td></tr>`;
    return `<tr><td class="lv">${esc(lvl)}</td><td class="mvn">${esc(mv.name)}</td><td>${PX.typeBadge(mv.type, true)}</td>
      <td><span class="cat cat-${mv.cat.toLowerCase()}">${mv.cat}</span></td><td>${mv.power || "—"}</td><td>${mv.acc || "—"}</td><td>${mv.pp}</td></tr>`;
  }

  DV.show = (name) => {
    const d = PX.state.data;
    if (!d.dex || !d.dex.species.length) {
      $("dex-main").innerHTML = `<div class="empty">Pokédex data is not available for this game yet.</div>`;
      return;
    }
    let p = name ? PX.species(name) : null;
    if (!p) p = PX.species(DV.current) || d.dex.species[0];
    DV.current = p.name;
    renderList();
    const row = document.querySelector(`.dex-row[data-name="${CSS.escape(p.name)}"]`);
    if (row) row.scrollIntoView({ block: "nearest" });

    const k = PX.norm(p.name);
    const av = d.avail[k] || [];
    const gifts = d.giftAvail[k] || [];
    // group availability by zone
    const byZone = new Map();
    for (const a of av) {
      const key = a.zoneName + "|" + a.method;
      const cur = byZone.get(key) || { ...a, vers: new Set(), min: a.min, max: a.max, rate: 0 };
      cur.vers.add(a.ver);
      cur.min = Math.min(cur.min, a.min);
      cur.max = Math.max(cur.max, a.max);
      cur.rate = Math.max(cur.rate, a.rate);
      byZone.set(key, cur);
    }
    const multiVer = (d.map.meta.versions || []).length > 1;
    const locHtml =
      [...byZone.values()]
        .sort((a, b) => a.min - b.min)
        .map(
          (a) => `<a href="#" class="loc-row map-link" data-zone="${esc(a.zoneId)}">
          <span class="loc-zone">📍 ${esc(a.zoneName)}</span>
          <span class="loc-method">${PX.ENC_LABELS[a.method] || a.method}</span>
          ${multiVer ? `<span class="ver-pills">${(d.map.meta.versions || []).map((v) => `<span class="ver-pill ${v.toLowerCase()} ${a.vers.has(v) ? "on" : "off"}">${v}</span>`).join("")}</span>` : ""}
          <span class="loc-lv">Lv. ${a.min === a.max ? a.min : a.min + "–" + a.max}</span>
          <span class="loc-rate">${a.rate}%</span></a>`
        )
        .join("") +
      gifts
        .map(
          (m) => `<a href="#" class="loc-row map-link" data-marker="${esc(m.id)}"><span class="loc-zone">⭐ ${esc(m.map)}</span><span class="loc-method">${esc(m.title)}</span></a>`
        )
        .join("");
    // evolution sources for unavailable
    let evoNote = "";
    if (!av.length && !gifts.length) {
      let pr = p.prevo ? PX.species(p.prevo) : null;
      const chain = [];
      while (pr) {
        const kk = PX.norm(pr.name);
        if ((d.avail[kk] || []).length || (d.giftAvail[kk] || []).length) {
          chain.push(pr.name);
          break;
        }
        pr = pr.prevo ? PX.species(pr.prevo) : null;
      }
      evoNote = chain.length
        ? `<div class="note">Not found in the wild — evolve it from <a href="#" class="dex-link" data-species="${esc(chain[0])}">${esc(chain[0])}</a>.</div>`
        : `<div class="note warn">Not obtainable in the wild in this game (trade, event or evolution only).</div>`;
    }

    const labels = ["HP", "Atk", "Def", "Sp.Atk", "Sp.Def", "Speed"];
    const tmCodes = p.tmhm || [];
    const tms = d.dex.tms || {};
    $("dex-main").innerHTML = `
      <div class="dex-detail">
        <div class="dex-hero card" style="--t1:${PX.TYPE_COLORS[p.types[0]]};--t2:${PX.TYPE_COLORS[p.types[1] || p.types[0]]}">
          <div class="dex-hero-art"><img src="assets/sprites/pokemon/front/${p.nat}.png" alt="${esc(p.name)}" /></div>
          <div class="dex-hero-info">
            <div class="dex-hero-no">#${String(p.nat).padStart(3, "0")}${p.category ? ` · ${esc(p.category)} Pokémon` : ""}</div>
            <h1>${esc(p.name)}</h1>
            <div class="dex-hero-types">${p.types.map((t) => PX.typeBadge(t)).join("")}</div>
            ${p.flavor ? `<p class="flavor">${esc(p.flavor)}</p>` : ""}
            <div class="facts">
              <span><b>Abilities</b>${esc(p.abilities.join(" / "))}</span>
              ${p.height ? `<span><b>Height</b>${(p.height / 10).toFixed(1)} m</span><span><b>Weight</b>${(p.weight / 10).toFixed(1)} kg</span>` : ""}
              <span><b>Catch rate</b>${p.catchRate}</span><span><b>Growth</b>${esc(p.growth)}</span>
              <span><b>Egg groups</b>${esc((p.eggGroups || []).join(", "))}</span><span><b>Gender</b>${esc(p.gender || "")}</span>
              ${p.heldItems && p.heldItems.length ? `<span><b>Wild held</b>${esc(p.heldItems.join(", "))}</span>` : ""}
            </div>
            <div class="hero-actions">
              <button class="primary-btn sm" id="btn-add-team">＋ Add to team</button>
            </div>
          </div>
        </div>

        <div class="dex-grid">
          <div class="card"><h3>Base stats <small class="muted">BST ${p.bst}</small></h3>${p.stats.map((v, i) => PX.statBar(labels[i], v)).join("")}</div>
          <div class="card"><h3>Type defenses</h3>${PX.matchupHtml(p.types)}</div>
          <div class="card span2"><h3>Where to find</h3>${locHtml || ""}${evoNote}</div>
          <div class="card span2"><h3>Evolution</h3><div class="evo-chain">${evoChain(p)}</div></div>
          <div class="card span2"><h3>Level-up moves</h3><table class="move-table"><thead><tr><th>Lv</th><th>Move</th><th>Type</th><th>Cat</th><th>Pow</th><th>Acc</th><th>PP</th></tr></thead><tbody>
            ${(p.learnset || []).map(([lv, mn]) => moveRow(lv, mn)).join("")}</tbody></table></div>
          <div class="card span2"><h3>TM / HM compatibility <small class="muted">${tmCodes.length}</small></h3><table class="move-table"><thead><tr><th>TM</th><th>Move</th><th>Type</th><th>Cat</th><th>Pow</th><th>Acc</th><th>PP</th></tr></thead><tbody>
            ${tmCodes.map((c) => moveRow(c, tms[c] || c)).join("")}</tbody></table></div>
          ${p.tutor && p.tutor.length ? `<div class="card"><h3>Move tutors</h3><div class="chip-list">${p.tutor.map((m) => moveChip(m)).join("")}</div></div>` : ""}
          ${p.eggMoves && p.eggMoves.length ? `<div class="card"><h3>Egg moves</h3><div class="chip-list">${p.eggMoves.map((m) => moveChip(m)).join("")}</div></div>` : ""}
        </div>
      </div>`;
    $("btn-add-team").addEventListener("click", () => {
      PX.teamView.add(p.name);
    });
    $("dex-main").scrollTop = 0;
  };

  function moveChip(name) {
    const mv = PX.move(name);
    return `<span class="move-chip" style="--tc:${mv ? PX.TYPE_COLORS[mv.type] : "#475569"}" title="${mv ? `${mv.type} · ${mv.cat} · ${mv.power || "—"} pow` : ""}">${esc(name)}</span>`;
  }
})();
