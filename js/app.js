/* App shell: routing, game loading, global search */
(() => {
  "use strict";
  const PX = window.PX;
  const { $, esc } = PX;
  const loaded = {};

  function loadScript(src) {
    return new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = res;
      s.onerror = () => rej(new Error("failed " + src));
      document.head.appendChild(s);
    });
  }

  async function loadGame(game) {
    if (!loaded[game]) {
      $("loading").classList.remove("hidden");
      const files = PX.GAMES[game].files;
      await Promise.all(files.map((f) => loadScript(`assets/data/${game}/${f}.js?v=${PX.BUILD}`).catch(() => null)));
      loaded[game] = true;
      $("loading").classList.add("hidden");
    }
    window.GAME_DATA = window.GAME_DATA || {};
    const d = window.GAME_DATA[game];
    if (!d || !d.map) throw new Error("No data for " + game);
    PX.state.game = game;
    PX.state.data = d;
    if (!d._indexed) {
      PX.buildIndexes();
      d._indexed = true;
    }
    document.body.dataset.game = game;
    document.querySelectorAll(".game-btn").forEach((b) => b.classList.toggle("active", b.dataset.game === game));
    document.title = `PokéAtlas · ${PX.GAMES[game].label}`;
    localStorage.setItem("pokeatlas_last_game", game);
    PX.closeDrawer();
    PX.mapView.onGameLoaded();
    PX.dexView && PX.dexView.onGameLoaded();
    PX.teamView && PX.teamView.onGameLoaded();
    PX.guideView && PX.guideView.onGameLoaded();
    PX.typesView && PX.typesView.onGameLoaded();
  }

  function parseHash() {
    const h = location.hash.replace(/^#\/?/, "");
    const [pathPart, query = ""] = h.split("?");
    const parts = pathPart.split("/").filter(Boolean).map(decodeURIComponent);
    const params = new URLSearchParams(query);
    return { game: parts[0], view: parts[1], arg: parts.slice(2).join("/"), params };
  }

  function setView(view) {
    PX.state.view = view;
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${view}`));
    document.querySelectorAll(".view-tabs a").forEach((a) => {
      a.classList.toggle("active", a.dataset.view === view);
      a.href = `#/${PX.state.game}/${a.dataset.view}`;
    });
    document.body.dataset.view = view;
    if (view === "map" && PX.mapView.map) PX.mapView.onShown();
    if (view !== "map") PX.closeDrawer();
  }

  let routing = false;
  let reroute = false;
  async function route() {
    if (routing) {
      reroute = true;
      return;
    }
    routing = true;
    try {
      let { game, view, arg, params } = parseHash();
      if (!PX.GAMES[game]) {
        game = localStorage.getItem("pokeatlas_last_game") || "frlg";
        if (!PX.GAMES[game]) game = "frlg";
        history.replaceState(null, "", `#/${game}/map`);
        view = "map";
      }
      if (!["map", "guide", "dex", "team", "types"].includes(view)) view = "map";
      if (PX.state.game !== game) await loadGame(game);
      setView(view);
      if (view === "map") {
        const m = params.get("m");
        const z = params.get("z");
        if (m) PX.mapView.selectMarker(m, true);
        else if (z) PX.mapView.openZone(z, true);
      } else if (view === "dex") PX.dexView.show(arg);
      else if (view === "guide") PX.guideView.show(arg);
      else if (view === "team") PX.teamView.show(arg);
      else if (view === "types") PX.typesView.show(arg);
    } catch (e) {
      console.error(e);
      $("loading").innerHTML = `<span>Failed to load data: ${esc(e.message)}</span>`;
    } finally {
      routing = false;
      if (reroute) {
        reroute = false;
        route();
      }
    }
  }

  // ---------------- Global search ----------------
  function runSearch(q) {
    const box = $("search-results");
    q = q.trim();
    if (q.length < 2) {
      box.classList.add("hidden");
      return;
    }
    const nq = PX.norm(q);
    const d = PX.state.data;
    const res = [];
    // Pokémon
    for (const p of d.dex.species) {
      if (PX.norm(p.name).includes(nq) || String(p.nat) === q) {
        const av = (d.avail[PX.norm(p.name)] || []).length + (d.giftAvail[PX.norm(p.name)] || []).length;
        res.push({ kind: "dex", score: PX.norm(p.name).startsWith(nq) ? 0 : 1, html: `${PX.pokeIcon(p.name)}<span class="sr-title">${esc(p.name)}</span><span class="sr-sub">#${p.nat} · ${av ? "Pokédex + " + av + " locations" : "Pokédex"}</span>`, go: () => PX.go(`dex/${encodeURIComponent(p.name)}`) });
      }
    }
    // Zones
    const seenZ = new Set();
    for (const L of d.map.layers)
      for (const z of L.zones || []) {
        if (seenZ.has(z.name) || !PX.norm(z.name).includes(nq)) continue;
        seenZ.add(z.name);
        res.push({ kind: "zone", score: 0.5, html: `<span class="sr-emoji">📍</span><span class="sr-title">${esc(z.name)}</span><span class="sr-sub">${esc(L.name)}</span>`, go: () => PX.go(`map?z=${encodeURIComponent(z.id)}`) });
      }
    // Markers
    for (const m of d.map.markers) {
      if (m.category === "location") continue;
      const hay = PX.norm(m.title + " " + (m.party || []).map((x) => x.species).join(" ") + " " + (m.shop || []).map((s) => s.name).join(" "));
      if (!hay.includes(nq)) continue;
      const c = PX.CATEGORIES[m.category] || {};
      res.push({ kind: "marker", score: PX.norm(m.title).startsWith(nq) ? 1 : 2, html: `<span class="sr-emoji">${c.icon || "•"}</span><span class="sr-title">${esc(m.title)}</span><span class="sr-sub">${esc(m.map || "")}${PX.isFound(m.id) ? " · ✓" : ""}</span>`, go: () => PX.go(`map?m=${encodeURIComponent(m.id)}`) });
    }
    res.sort((a, b) => a.score - b.score);
    const top = res.slice(0, 40);
    box.innerHTML = top.length ? top.map((r, i) => `<button class="sr-row" data-i="${i}">${r.html}</button>`).join("") + (res.length > 40 ? `<div class="sr-more">+${res.length - 40} more…</div>` : "") : `<div class="sr-more">No results</div>`;
    box.classList.remove("hidden");
    box.querySelectorAll(".sr-row").forEach((b) =>
      b.addEventListener("click", () => {
        top[+b.dataset.i].go();
        box.classList.add("hidden");
        $("search-input").blur();
      })
    );
  }

  const mobileMq = window.matchMedia("(max-width: 820px)");

  function syncSidebarUI() {
    const mobile = mobileMq.matches;
    const open = mobile ? document.body.classList.contains("sidebar-open") : !PX.state.sidebarCollapsed;
    document.body.classList.toggle("sidebar-collapsed", !!PX.state.sidebarCollapsed);
    const menuBtn = $("btn-menu");
    const edgeBtn = $("btn-sidebar-toggle");
    const sidebar = $("sidebar");
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.classList.toggle("active", open);
    }
    if (edgeBtn) {
      edgeBtn.setAttribute("aria-expanded", String(open));
      edgeBtn.setAttribute("aria-label", open ? "Collapse sidebar" : "Expand sidebar");
      edgeBtn.title = open ? "Collapse sidebar ([)" : "Expand sidebar ([)";
    }
    if (sidebar) sidebar.inert = !open;
  }

  function toggleSidebar() {
    if (mobileMq.matches) {
      document.body.classList.toggle("sidebar-open");
    } else {
      PX.state.sidebarCollapsed = !PX.state.sidebarCollapsed;
      PX.savePrefs();
    }
    syncSidebarUI();
    if (!mobileMq.matches && PX.mapView.map) {
      PX.mapView.map.invalidateSize({ animate: false, pan: false });
      setTimeout(() => {
        if (!PX.mapView.map) return;
        PX.mapView.map.invalidateSize({ animate: false, pan: false });
        PX.mapView.updateMinZoom(true);
        PX.mapView.syncViewport(false);
      }, 240);
    }
  }

  function bind() {
    document.querySelectorAll(".game-btn").forEach((b) =>
      b.addEventListener("click", () => {
        const view = PX.state.view || "map";
        location.hash = `#/${b.dataset.game}/${view === "dex" || view === "guide" ? view : view}`;
      })
    );
    $("btn-close-drawer").addEventListener("click", PX.closeDrawer);
    $("btn-menu").addEventListener("click", toggleSidebar);
    $("btn-sidebar-toggle")?.addEventListener("click", toggleSidebar);
    mobileMq.addEventListener?.("change", syncSidebarUI);
    const si = $("search-input");
    si.addEventListener("input", () => runSearch(si.value));
    si.addEventListener("focus", () => runSearch(si.value));
    si.addEventListener("keydown", (e) => {
      if (e.key === "Enter") $("search-results").querySelector(".sr-row")?.click();
      if (e.key === "Escape") {
        si.value = "";
        $("search-results").classList.add("hidden");
        si.blur();
      }
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".global-search")) $("search-results").classList.add("hidden");
      if (mobileMq.matches && document.body.classList.contains("sidebar-open") && e.target.closest("#leaflet-map")) {
        document.body.classList.remove("sidebar-open");
        syncSidebarUI();
      }
    });
    window.addEventListener("keydown", (e) => {
      if (e.target.matches("input, textarea, select")) return;
      if (e.key === "/") {
        e.preventDefault();
        si.focus();
      } else if (e.key === "[" && PX.state.view === "map") {
        e.preventDefault();
        toggleSidebar();
      } else if (e.key === "Escape") {
        PX.closeDrawer();
        if (document.body.classList.contains("sidebar-open")) {
          document.body.classList.remove("sidebar-open");
          syncSidebarUI();
        }
      }
    });
    window.addEventListener("hashchange", route);
    // iPad Safari ignores user-scalable=no: stop page pinch-zoom so pinches reach the map
    ["gesturestart", "gesturechange", "gestureend"].forEach((t) => document.addEventListener(t, (e) => e.preventDefault(), { passive: false }));
    // close mobile sidebar after picking something on the map
    document.addEventListener("touchend", (e) => {
      if (document.body.classList.contains("sidebar-open") && e.target.closest("#leaflet-map")) {
        document.body.classList.remove("sidebar-open");
        syncSidebarUI();
      }
    }, { passive: true });
  }

  PX.loadProgress();
  syncSidebarUI();
  bind();
  route();
})();
