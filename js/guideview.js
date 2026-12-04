/* Walkthrough view: chapters linked to the map, items, trainers, catches and counters */
(() => {
  "use strict";
  const PX = window.PX;
  const { $, esc } = PX;
  const GV = (PX.guideView = { current: null });

  function guide() {
    return PX.state.data.guide;
  }
  function allChapters() {
    const g = guide();
    if (!g) return [];
    return (g.chapters || []).map((c) => ({ ...c, post: false })).concat((g.postgame || []).map((c) => ({ ...c, post: true })));
  }
  const doneKey = () => `guide:${PX.state.game}`;
  function doneSet() {
    try {
      return new Set(JSON.parse(localStorage.getItem("pokeatlas_" + doneKey()) || "[]"));
    } catch (_) {
      return new Set();
    }
  }
  function saveDone(s) {
    localStorage.setItem("pokeatlas_" + doneKey(), JSON.stringify([...s]));
  }

  GV.onGameLoaded = () => {
    GV.current = null;
  };

  function renderSide() {
    const chs = allChapters();
    const done = doneSet();
    const pct = chs.length ? Math.round((chs.filter((c) => done.has(c.id)).length / chs.length) * 100) : 0;
    let html = `<div class="guide-side-head"><div class="section-label">${esc((guide() && guide().title) || "Walkthrough")}</div>
      <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pct}%"></div></div><div class="muted small">${pct}% complete</div></div><div class="chapter-list">`;
    let postShown = false;
    chs.forEach((c, i) => {
      if (c.post && !postShown) {
        html += `<div class="chapter-sep">Post-game</div>`;
        postShown = true;
      }
      html += `<a href="#/${PX.state.game}/guide/${c.id}" class="chapter-row ${GV.current === c.id ? "active" : ""} ${done.has(c.id) ? "done" : ""}">
        <span class="ch-num">${c.post ? "★" : i + 1}</span><span class="ch-title">${esc(c.title)}</span>${c.levelCap ? `<span class="ch-lv">Lv${c.levelCap}</span>` : ""}</a>`;
    });
    html += `</div>`;
    $("guide-side").innerHTML = html;
    $("guide-side").querySelector(".chapter-row.active")?.scrollIntoView({ block: "nearest" });
  }

  GV.show = (id) => {
    const g = guide();
    if (!g) {
      $("guide-side").innerHTML = "";
      $("guide-main").innerHTML = `<div class="empty">The walkthrough for this game is still being written.</div>`;
      return;
    }
    const chs = allChapters();
    let idx = chs.findIndex((c) => c.id === id);
    if (idx < 0) idx = chs.findIndex((c) => c.id === GV.current);
    if (idx < 0) {
      const done = doneSet();
      idx = Math.max(0, chs.findIndex((c) => !done.has(c.id)));
    }
    const ch = chs[idx];
    GV.current = ch.id;
    renderSide();
    const d = PX.state.data;
    const areas = (ch.areas || []).filter((z) => d.zonesById[z]);
    const done = doneSet();

    // markers in chapter areas
    const inAreas = d.map.markers.filter((m) => areas.some((z) => PX.markerInZone(m, z)));
    const items = inAreas.filter((m) => ["item", "tm", "hidden_item"].includes(m.category) || (m.category === "npc" && m.giftNpc));
    const trainers = inAreas.filter((m) => m.category === "trainer" || m.category === "master_trainer");
    const gifts = inAreas.filter((m) => m.category === "pokemon");
    const shops = inAreas.filter((m) => m.shop && m.shop.length);

    // wild catches (new in this chapter vs previous)
    const { first } = PX.chapterAvailability();
    const catches = new Map();
    for (const z of areas) {
      const zone = d.zonesById[z];
      if (!zone || !zone.encounters) continue;
      for (const [ver, tbl] of Object.entries(zone.encounters))
        for (const [method, slots] of Object.entries(tbl || {}))
          for (const s of slots) {
            const k = PX.norm(s.species);
            const c = catches.get(k) || { species: s.species, where: new Set(), min: s.min, max: s.max, vers: new Set(), rate: 0 };
            c.where.add(zone.name + " · " + (PX.ENC_LABELS[method] || method).replace(/^\S+\s/, ""));
            c.min = Math.min(c.min, s.min);
            c.max = Math.max(c.max, s.max);
            c.vers.add(ver);
            c.rate = Math.max(c.rate, s.rate);
            catches.set(k, c);
          }
    }
    const catchList = [...catches.values()].sort((a, b) => (first[PX.norm(a.species)] === idx ? 0 : 1) - (first[PX.norm(b.species)] === idx ? 0 : 1) || a.min - b.min);
    const multiVer = (d.map.meta.versions || []).length > 1;

    // bosses
    const bossCards = (ch.bosses || [])
      .map((b) => {
        const m = PX.findBossMarker(b, ch);
        if (!m) return "";
        const pool = d.dex.species.filter((p) => (first[PX.norm(p.name)] ?? 9999) <= idx);
        const counters = PX.countersFor(m.party, pool, 5);
        return `<div class="boss-card card">
          <div class="boss-head">${m.trainerPic ? `<img class="trainer-pic" src="${esc(m.trainerPic)}" alt="" onerror="this.remove()"/>` : ""}
            <div><div class="boss-name">${esc(m.title)}</div><div class="muted small">${esc(m.map)}${m.double ? " · Double battle" : ""} · Ace Lv. ${Math.max(...m.party.map((x) => x.level))}</div>
            <a href="#" class="map-link small" data-marker="${esc(m.id)}">Show on map →</a></div></div>
          ${PX.teamTabsHtml(m)}
          ${counters.length ? `<div class="section-label">Counters available by now</div><div class="mon-chips">${counters
            .map(({ p }) => `<a href="#" class="mon-chip dex-link" data-species="${esc(p.name)}">${PX.img(`assets/sprites/pokemon/icons/${p.nat}.png`, "poke-icon sm")}${esc(p.name)} ${p.types.map((t) => `<i class="tdot" style="--tc:${PX.TYPE_COLORS[t]}"></i>`).join("")}</a>`)
            .join("")}</div>` : ""}
        </div>`;
      })
      .join("");

    const recHtml = (ch.recommended || []).length
      ? `<div class="card"><h3>⭐ Recommended Pokémon</h3><div class="rec-list">${ch.recommended
          .map((r) => {
            const p = PX.species(r.species);
            return `<div class="rec">${p ? PX.img(`assets/sprites/pokemon/front/${p.nat}.png`, "rec-img") : ""}<div><a href="#" class="dex-link" data-species="${esc(r.species)}"><b>${esc(r.species)}</b></a> ${p ? p.types.map((t) => PX.typeBadge(t, true)).join("") : ""}<div class="muted small">${PX.md(r.why || "")}</div></div></div>`;
          })
          .join("")}</div></div>`
      : "";

    const itemRow = (m) => {
      const f = PX.isFound(m.id);
      const icon = m.icon || PX.itemIconUrl(m.title);
      return `<div class="list-row ${f ? "found" : ""}"><input type="checkbox" class="found-chk" data-id="${esc(m.id)}" ${f ? "checked" : ""} />
        ${PX.img(icon, "item-icon")}<span class="lr-title">${esc(m.title)}${m.category === "hidden_item" ? ' <small class="pill">hidden</small>' : ""}</span>
        <span class="lr-sub">${esc(m.map)}</span><a href="#" class="map-link" data-marker="${esc(m.id)}" title="Show on map">🗺️</a></div>`;
    };

    const prev = chs[idx - 1],
      next = chs[idx + 1];
    $("guide-main").innerHTML = `
      <div class="guide-chapter">
        <div class="chapter-head">
          <div class="muted small">${ch.post ? "Post-game" : `Chapter ${idx + 1} of ${(guide().chapters || []).length}`}</div>
          <h1>${esc(ch.title)}</h1>
          ${ch.summary ? `<p class="lead">${PX.md(ch.summary)}</p>` : ""}
          <div class="chips">${ch.levelCap ? `<span class="pill lv">Suggested Lv. ${ch.levelCap}</span>` : ""}${(ch.unlocks || []).map((u) => `<span class="pill unlock">🔓 ${esc(u)}</span>`).join("")}</div>
          <div class="area-chips">${areas.map((z) => `<a href="#" class="area-chip map-link" data-zone="${esc(z)}">📍 ${esc(d.zonesById[z].name)}</a>`).join("")}</div>
        </div>
        ${idx === 0 && guide().intro ? `<div class="card intro">${PX.md(guide().intro)}</div>` : ""}
        <div class="guide-cols">
          <div class="guide-col-main">
            <div class="card"><h3>Steps</h3><ol class="steps">${(ch.steps || []).map((s) => `<li>${PX.md(s)}</li>`).join("")}</ol>
              ${(ch.tips || []).length ? `<div class="tips">${ch.tips.map((t) => `<div class="tip">💡 ${PX.md(t)}</div>`).join("")}</div>` : ""}
              <label class="checkbox-label done-toggle"><input type="checkbox" id="chk-ch-done" ${done.has(ch.id) ? "checked" : ""}/> <span>Mark chapter complete</span></label>
            </div>
            ${bossCards}
            ${recHtml}
          </div>
          <div class="guide-col-side">
            ${catchList.length ? `<div class="card"><h3>🌿 Wild Pokémon here <small class="muted">${catchList.length}</small></h3><div class="catch-list">${catchList
              .map((c) => {
                const isNew = first[PX.norm(c.species)] === idx;
                return `<a href="#" class="catch-row dex-link" data-species="${esc(c.species)}" title="${esc([...c.where].join("\n"))}">${PX.pokeIcon(c.species)}<span class="cr-main">
                  <span class="cr-top"><span class="cr-sp">${esc(c.species)}${isNew ? ' <small class="new">NEW</small>' : ""}</span><span class="cr-meta">${multiVer && c.vers.size === 1 ? `<span class="ver-pill ${[...c.vers][0].toLowerCase()} on">${[...c.vers][0]}</span>` : ""}<span class="cr-lv">Lv. ${c.min === c.max ? c.min : c.min + "–" + c.max}</span></span></span>
                  ${PX.weakOf(c.species, { tag: "span", noImmune: true })}</span></a>`;
              })
              .join("")}</div></div>` : ""}
            ${gifts.length ? `<div class="card"><h3>⭐ Gifts & static encounters</h3>${gifts.map((m) => `<a href="#" class="list-row map-link" data-marker="${esc(m.id)}">${PX.pokeIcon(m.species || PX.speciesFromTitle(m.title))}<span class="lr-title">${esc(m.title)}${PX.weakOf(m.species || PX.speciesFromTitle(m.title), { tag: "span", noImmune: true })}</span><span class="lr-sub">${esc(m.map)}</span></a>`).join("")}</div>` : ""}
            ${items.length ? `<div class="card"><h3>🎒 Items <small class="muted">${items.filter((m) => PX.isFound(m.id)).length}/${items.length}</small></h3>${items.map(itemRow).join("")}</div>` : ""}
            ${shops.length ? `<div class="card"><h3>🛒 Shops</h3>${shops.map((m) => `<details class="shop-det"><summary>${esc(m.title)} · ${esc(m.map)}</summary><div class="shop-list">${m.shop.map((s) => `<div class="shop-row">${PX.img(s.icon || PX.itemIconUrl(s.name), "item-icon")}<span>${PX.shopName(s.name)}</span><span class="price">₽${s.price}</span></div>`).join("")}</div></details>`).join("")}</div>` : ""}
            ${trainers.length ? `<div class="card"><h3>⚔️ Trainers <small class="muted">${trainers.length}</small></h3>${trainers
              .map((m) => `<details class="trainer-det"><summary><input type="checkbox" class="found-chk" data-id="${esc(m.id)}" ${PX.isFound(m.id) ? "checked" : ""}/> ${esc(m.title)} <span class="mon-mini">${(m.party || []).map((x) => PX.pokeIcon(x.species, "poke-icon sm")).join("")}</span></summary>${PX.partyHtml(m.party)}<a href="#" class="map-link small" data-marker="${esc(m.id)}">Show on map →</a></details>`)
              .join("")}</div>` : ""}
          </div>
        </div>
        <div class="chapter-nav">
          ${prev ? `<a class="ghost-btn" href="#/${PX.state.game}/guide/${prev.id}">← ${esc(prev.title)}</a>` : "<span></span>"}
          ${next ? `<a class="primary-btn" href="#/${PX.state.game}/guide/${next.id}">${esc(next.title)} →</a>` : ""}
        </div>
      </div>`;
    const root = $("guide-main");
    root.scrollTop = 0;
    root.querySelectorAll(".found-chk").forEach((c) => {
      c.addEventListener("click", (e) => e.stopPropagation());
      c.addEventListener("change", () => {
        PX.toggleFound(c.dataset.id, c.checked);
        c.closest(".list-row")?.classList.toggle("found", c.checked);
      });
    });
    $("chk-ch-done").addEventListener("change", (e) => {
      const s = doneSet();
      if (e.target.checked) s.add(ch.id);
      else s.delete(ch.id);
      saveDone(s);
      renderSide();
    });
  };
})();
