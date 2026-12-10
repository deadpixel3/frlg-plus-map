/* Map view: Leaflet-based tiled map with sprite markers */
(() => {
  "use strict";
  const PX = window.PX;
  const { $, esc } = PX;

  const MV = (PX.mapView = {
    map: null,
    layerId: null,
    baseLayer: null,
    markerLayer: null,
    zoneLayer: null,
    labelLayer: null,
    canvasRenderer: null,
    leafletMarkers: {},
    activeMarkers: [],
    activeLabels: [],
    activeZones: [],
    mountedLabels: new Map(),
    hoveredZoneId: null,
    hoverZoneRect: null,
    safeBounds: null,
    mountedZoomMode: null,
    history: [],
    selectedId: null,
    _dragging: false,
    _longPressedId: null,
  });

  const CRS = L.extend({}, L.CRS.Simple, { transformation: new L.Transformation(1, 0, 1, 0) });

  const TOUCH = matchMedia("(hover: none), (pointer: coarse)").matches || navigator.maxTouchPoints > 1;
  MV.TOUCH = TOUCH;

  const FastTileLayer = L.TileLayer.extend({
    createTile(coords, done) {
      const tile = L.TileLayer.prototype.createTile.call(this, coords, done);
      tile.decoding = "async";
      return tile;
    },
  });

  function ll(x, y) {
    return L.latLng(y, x);
  }

  function boundsRect(b, pad = 0) {
    const w = b.getWest(), e = b.getEast(), s = b.getSouth(), n = b.getNorth();
    const x0 = Math.min(w, e), x1 = Math.max(w, e);
    const y0 = Math.min(s, n), y1 = Math.max(s, n);
    const px = (x1 - x0) * pad, py = (y1 - y0) * pad;
    return { x0: x0 - px, x1: x1 + px, y0: y0 - py, y1: y1 + py };
  }

  function inRect(x, y, r) {
    return x >= r.x0 && x <= r.x1 && y >= r.y0 && y <= r.y1;
  }

  MV.init = () => {
    if (MV.map) return;
    MV.canvasRenderer = L.canvas({ padding: 0.5 });
    MV.map = L.map("leaflet-map", {
      crs: CRS,
      minZoom: -5,
      maxZoom: 3,
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      wheelPxPerZoomLevel: 90,
      touchZoom: true,
      tapTolerance: 15,
      bounceAtZoomLimits: false,
      inertia: true,
      fadeAnimation: false,
      attributionControl: false,
      zoomControl: false,
      preferCanvas: true,
      renderer: MV.canvasRenderer,
      maxBoundsViscosity: 0.6,
    });
    MV.map.setView([0, 0], 0); // mark loaded so invalidateSize works while hidden
    L.control.zoom({ position: "bottomright" }).addTo(MV.map);
    const Fit = L.Control.extend({
      options: { position: "bottomright" },
      onAdd() {
        const b = L.DomUtil.create("a", "leaflet-bar leaflet-control fit-btn");
        b.href = "#";
        b.title = "Fit map";
        b.innerHTML = "⤢";
        L.DomEvent.on(b, "click", (e) => {
          L.DomEvent.preventDefault(e);
          L.DomEvent.stopPropagation(e);
          MV.fit();
        });
        return b;
      },
    });
    MV.map.addControl(new Fit());
    MV.zoneLayer = L.layerGroup().addTo(MV.map);
    MV.linkLayer = L.layerGroup().addTo(MV.map);
    MV.labelLayer = L.layerGroup().addTo(MV.map);
    MV.markerLayer = L.layerGroup().addTo(MV.map);
    MV.map.on("dragstart", () => {
      MV._dragging = true;
      clearZoneHover();
    });
    MV.map.on("dragend", () => {
      MV._dragging = false;
    });
    MV.map.on("zoomstart", clearZoneHover);
    MV.map.on("mouseout", clearZoneHover);
    let moveRaf = 0;
    MV.map.on("move", () => {
      if (!MV.safeBounds || !MV.layerId) return;
      const v = boundsRect(MV.map.getBounds(), 0);
      const s = MV.safeBounds;
      if (v.x0 >= s.x0 && v.x1 <= s.x1 && v.y0 >= s.y0 && v.y1 <= s.y1) return;
      if (moveRaf) return;
      moveRaf = requestAnimationFrame(() => {
        moveRaf = 0;
        MV.syncViewport(false);
      });
    });
    MV.map.on("moveend", () => MV.syncViewport(false));
    MV.map.on("zoomend", () => {
      updateZoomClass();
      MV.syncViewport(false);
    });
    let lastCoord = "";
    MV.map.on("mousemove", (e) => {
      if (MV._dragging) return;
      const x = Math.floor(e.latlng.lng / 16),
        y = Math.floor(e.latlng.lat / 16);
      const str = `${x}, ${y}`;
      if (str !== lastCoord) {
        lastCoord = str;
        $("hud-coords").textContent = str;
      }
      if (!TOUCH && PX.state.showZones) updateZoneHover(e.latlng.lng, e.latlng.lat);
    });
    MV.map.on("click", (e) => {
      const x = e.latlng.lng,
        y = e.latlng.lat;
      if (PX.state.showZones) {
        const z = hitZone(x, y);
        if (z) {
          MV.openZone(z.id);
          return;
        }
      }
      MV.showLinksAt(x, y);
    });
    if (TOUCH) bindDelegatedTouchLongPress();
    if (window.ResizeObserver) {
      let resizeRaf = 0;
      new ResizeObserver(() => {
        if (resizeRaf) return;
        resizeRaf = requestAnimationFrame(() => {
          resizeRaf = 0;
          if (!MV.map || PX.state.view !== "map") return;
          const el = MV.map.getContainer();
          if (!el.clientWidth || !el.clientHeight) return;
          MV.map.invalidateSize({ animate: false, pan: false });
          MV.updateMinZoom(true);
          MV.syncViewport(false);
        });
      }).observe($("map-wrap"));
    }
    bindSidebar();
  };

  function bindDelegatedTouchLongPress() {
    const container = $("leaflet-map");
    let timer = 0,
      sx = 0,
      sy = 0;
    const cancel = () => {
      if (timer) {
        clearTimeout(timer);
        timer = 0;
      }
    };
    container.addEventListener("touchstart", (ev) => {
      cancel();
      if (ev.touches.length !== 1) return;
      const mkEl = ev.target.closest(".mk[data-mid]");
      if (!mkEl) return;
      const mid = mkEl.dataset.mid;
      const m = PX.state.data && PX.state.data.markersById[mid];
      if (!m || !PX.CATEGORIES[m.category]?.count) return;
      const t0 = ev.touches[0];
      sx = t0.clientX;
      sy = t0.clientY;
      timer = setTimeout(() => {
        timer = 0;
        PX.toggleFound(mid);
        refreshMarker(mid);
        MV._longPressedId = mid;
        setTimeout(() => {
          if (MV._longPressedId === mid) MV._longPressedId = null;
        }, 500);
        navigator.vibrate && navigator.vibrate(15);
        PX.toast(PX.isFound(mid) ? "Marked as found" : "Unmarked");
      }, 550);
    }, { passive: true });
    container.addEventListener("touchmove", (ev) => {
      if (!timer) return;
      const t0 = ev.touches[0];
      if (!t0 || Math.abs(t0.clientX - sx) > 8 || Math.abs(t0.clientY - sy) > 8) cancel();
    }, { passive: true });
    container.addEventListener("touchend", cancel, { passive: true });
    container.addEventListener("touchcancel", cancel, { passive: true });
  }

  function updateZoomClass() {
    const z = MV.map.getZoom();
    const el = $("leaflet-map");
    el.classList.toggle("z-far", z < -2.6);
    el.classList.toggle("z-mid", z >= -2.6 && z < -1.2);
    el.classList.toggle("z-near", z >= -1.2);
    el.style.setProperty("--mk", z < -2.6 ? 0.5 : z < -1.6 ? 0.66 : z < -0.6 ? 0.85 : 1);
  }

  function data() {
    return PX.state.data.map;
  }
  MV.layer = (id = MV.layerId) => data().layers.find((l) => l.id === id) || data().layers[0];

  // ---------------- Sidebar ----------------
  function bindSidebar() {
    $("layer-select").addEventListener("change", (e) => {
      pushHistory();
      MV.loadLayer(e.target.value, true);
    });
    document.querySelectorAll(".ver-btn").forEach((b) =>
      b.addEventListener("click", () => {
        PX.state.ver = b.dataset.ver;
        PX.savePrefs();
        renderVersion();
        if (MV._zoneOpen) MV.openZone(MV._zoneOpen);
      })
    );
    $("chk-hide-found").addEventListener("change", (e) => {
      PX.state.hideFound = e.target.checked;
      PX.savePrefs();
      renderMarkers();
    });
    $("chk-show-labels").addEventListener("change", (e) => {
      PX.state.showLabels = e.target.checked;
      PX.savePrefs();
      renderLabels();
    });
    $("chk-zones").addEventListener("change", (e) => {
      PX.state.showZones = e.target.checked;
      PX.savePrefs();
      renderZones();
    });
    $("btn-show-all").addEventListener("click", () => {
      PX.state.hiddenCats[PX.state.game] = new Set();
      PX.savePrefs();
      renderCategories();
      renderMarkers();
    });
    $("btn-hide-all").addEventListener("click", () => {
      PX.state.hiddenCats[PX.state.game] = new Set(Object.keys(PX.CATEGORIES));
      PX.savePrefs();
      renderCategories();
      renderMarkers();
    });
    $("btn-back-camera").addEventListener("click", popHistory);
    $("btn-export-progress").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify({ game: PX.state.game, found: [...PX.found()] }, null, 1)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `pokeatlas-${PX.state.game}-progress.json`;
      a.click();
    });
    $("btn-import-progress").addEventListener("click", () => $("import-file-input").click());
    $("import-file-input").addEventListener("change", async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        const obj = JSON.parse(await f.text());
        const arr = Array.isArray(obj) ? obj : obj.found || [];
        PX.state.progress[PX.state.game] = new Set(arr);
        PX.saveProgress();
        renderMarkers();
        updateProgress();
        PX.toast(`Imported ${arr.length} found markers`);
      } catch (err) {
        PX.toast("Could not read that file");
      }
      e.target.value = "";
    });
    $("btn-reset-progress").addEventListener("click", () => {
      if (!confirm(`Reset all found markers for ${PX.GAMES[PX.state.game].label}?`)) return;
      PX.state.progress[PX.state.game] = new Set();
      PX.saveProgress();
      renderMarkers();
      updateProgress();
    });
    document.addEventListener("px:progress", () => {
      updateProgress();
      renderCategories();
    });
    document.addEventListener("px:drawerclose", () => {
      MV.selectedId = null;
      MV._zoneOpen = null;
      clearHighlight();
    });
  }

  function renderVersion() {
    const vers = data().meta.versions || ["E"];
    $("version-section").style.display = vers.length > 1 ? "" : "none";
    document.querySelectorAll(".ver-btn").forEach((b) => b.classList.toggle("active", b.dataset.ver === PX.state.ver));
  }

  function populateLayerSelect() {
    const sel = $("layer-select");
    const groups = {};
    for (const L of data().layers) (groups[L.group || "Maps"] = groups[L.group || "Maps"] || []).push(L);
    sel.innerHTML = Object.entries(groups)
      .map(([g, ls]) => {
        const sorted = g === "Overworld" ? ls : [...ls].sort((a, b) => a.name.localeCompare(b.name));
        return `<optgroup label="${esc(g)}">${sorted
          .map((L) => {
            const n = data().markers.filter((m) => m.layer === L.id && PX.CATEGORIES[m.category]?.count).length;
            return `<option value="${L.id}">${esc(L.name)}${n ? ` (${n})` : ""}</option>`;
          })
          .join("")}</optgroup>`;
      })
      .join("");
    // quick jumps
    const qj = data().quickJumps || [];
    $("quick-jumps").innerHTML = qj.length
      ? `<details><summary>Quick jump (${qj.length})</summary><div class="qj-list">${qj
          .map((q, i) => `<button class="qj-btn" data-i="${i}">${esc(q.name)}</button>`)
          .join("")}</div></details>`
      : "";
    $("quick-jumps").querySelectorAll(".qj-btn").forEach((b) =>
      b.addEventListener("click", () => {
        const q = qj[+b.dataset.i];
        pushHistory();
        MV.flyTo(q.layer, q.x, q.y, 0);
      })
    );
  }

  function renderCategories() {
    const g = PX.state.game;
    const hidden = PX.state.hiddenCats[g];
    const ms = data().markers;
    const found = PX.found();
    const el = $("category-list");
    el.innerHTML = Object.entries(PX.CATEGORIES)
      .map(([k, c]) => {
        const all = ms.filter((m) => m.category === k);
        if (!all.length) return "";
        const f = all.filter((m) => found.has(m.id)).length;
        return `<button class="cat-btn ${hidden.has(k) ? "off" : ""}" data-cat="${k}" style="--cc:${c.color}">
          <span class="cat-icon">${c.icon}</span><span class="cat-name">${c.label}</span>
          <span class="cat-count">${c.count ? `${f}/${all.length}` : all.length}</span></button>`;
      })
      .join("");
    el.querySelectorAll(".cat-btn").forEach((b) =>
      b.addEventListener("click", (e) => {
        const k = b.dataset.cat;
        if (e.altKey || e.metaKey) {
          // solo
          PX.state.hiddenCats[g] = new Set(Object.keys(PX.CATEGORIES).filter((x) => x !== k));
        } else if (hidden.has(k)) hidden.delete(k);
        else hidden.add(k);
        PX.savePrefs();
        renderCategories();
        renderMarkers();
      })
    );
  }

  function updateProgress() {
    const ms = data().markers.filter((m) => PX.CATEGORIES[m.category]?.count);
    const f = ms.filter((m) => PX.isFound(m.id)).length;
    $("progress-text").textContent = `${f} / ${ms.length} (${ms.length ? ((f / ms.length) * 100).toFixed(1) : 0}%)`;
    $("progress-bar-fill").style.width = `${ms.length ? (f / ms.length) * 100 : 0}%`;
  }

  // ---------------- Layers ----------------
  MV.onGameLoaded = () => {
    MV.init();
    MV.layerId = null;
    MV.history = [];
    updateHistoryBtn();
    populateLayerSelect();
    renderVersion();
    $("chk-hide-found").checked = PX.state.hideFound;
    $("chk-show-labels").checked = PX.state.showLabels;
    $("chk-zones").checked = PX.state.showZones;
    renderCategories();
    updateProgress();
    MV.loadLayer(data().layers[0].id, true);
  };

  MV.loadLayer = (id, fit) => {
    const L_ = MV.layer(id);
    MV.layerId = L_.id;
    $("layer-select").value = L_.id;
    if (MV.baseLayer) MV.map.removeLayer(MV.baseLayer);
    const bounds = L.latLngBounds(ll(0, 0), ll(L_.width, L_.height));
    if (L_.tiles) {
      MV.baseLayer = new FastTileLayer(L_.tiles.url, {
        tileSize: L_.tiles.size,
        minNativeZoom: L_.tiles.minNativeZoom,
        maxNativeZoom: L_.tiles.maxNativeZoom,
        minZoom: -6,
        maxZoom: 4,
        noWrap: true,
        bounds,
        keepBuffer: TOUCH ? 1 : 2,
        updateWhenIdle: false,
        updateWhenZooming: false,
        updateInterval: TOUCH ? 280 : 150,
        className: "pixel-tiles",
      });
    } else {
      MV.baseLayer = L.imageOverlay(L_.image, bounds, { className: "pixel-tiles" });
    }
    MV.baseLayer.addTo(MV.map);
    MV.map.setMaxBounds(bounds.pad(0.35));
    MV.updateMinZoom();
    renderZones();
    renderConnectors();
    renderLabels(true);
    renderMarkers(true);
    if (fit) MV.fit();
    updateZoomClass();
    MV.syncViewport(true);
  };

  MV.updateMinZoom = (skipInvalidate = false) => {
    if (!PX.state.data || !MV.layerId) return;
    const L_ = MV.layer();
    const el = MV.map.getContainer();
    if (!el.clientWidth || !el.clientHeight) return;
    if (!skipInvalidate) MV.map.invalidateSize();
    const fitZoom = MV.map.getBoundsZoom(L.latLngBounds(ll(0, 0), ll(L_.width, L_.height)), false);
    MV.map.setMinZoom(Math.min(fitZoom - 0.5, -1));
  };

  MV.onShown = () => {
    MV.map.invalidateSize();
    MV.updateMinZoom(true);
    if (MV.needsFit) MV.fit();
    updateZoomClass();
    MV.syncViewport(true);
  };

  MV.fit = () => {
    const L_ = MV.layer();
    const el = MV.map.getContainer();
    if (!el.clientWidth || !el.clientHeight) {
      MV.needsFit = true;
      return;
    }
    MV.needsFit = false;
    MV.map.invalidateSize();
    MV.map.fitBounds(L.latLngBounds(ll(0, 0), ll(L_.width, L_.height)), { animate: false, padding: [10, 10] });
  };

  MV.flyTo = (layerId, x, y, zoom = 0.5) => {
    if (layerId !== MV.layerId) MV.loadLayer(layerId, false);
    MV.map.setView(ll(x, y), zoom, { animate: true });
  };

  // ---------------- Zones / labels ----------------
  function hitZone(x, y) {
    for (let i = MV.activeZones.length - 1; i >= 0; i--) {
      const z = MV.activeZones[i];
      if (x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) return z;
    }
    return null;
  }

  function clearZoneHover() {
    if (!MV.hoveredZoneId) return;
    MV.hoveredZoneId = null;
    if (MV.hoverZoneRect) {
      MV.zoneLayer.removeLayer(MV.hoverZoneRect);
      MV.hoverZoneRect = null;
    }
    $("hud-zone-pill").classList.add("hidden");
    $("leaflet-map").classList.remove("zone-hover");
  }

  function updateZoneHover(x, y) {
    const z = hitZone(x, y);
    const id = z ? z.id : null;
    if (id === MV.hoveredZoneId) return;
    clearZoneHover();
    if (!z) return;
    MV.hoveredZoneId = id;
    MV.hoverZoneRect = L.rectangle([ll(z.x, z.y), ll(z.x + z.w, z.y + z.h)], {
      color: "rgba(56, 189, 248, 0.7)",
      fillColor: "rgba(56, 189, 248, 0.1)",
      fillOpacity: 1,
      weight: 1,
      interactive: false,
      renderer: MV.canvasRenderer,
    }).addTo(MV.zoneLayer);
    $("hud-zone-name").textContent = z.name;
    $("hud-zone-pill").classList.remove("hidden");
    $("leaflet-map").classList.add("zone-hover");
  }

  function renderZones() {
    clearZoneHover();
    MV.zoneLayer.clearLayers();
    MV.activeZones = PX.state.showZones ? (MV.layer().zones || []).filter((z) => z.hasEncounters) : [];
  }

  // Dashed leader lines from an entrance to the inset area drawn next to it.
  // Hidden until you tap/click inside an inset area, on its entrance, or select a marker there.
  function renderConnectors() {
    MV.linkLayer.clearLayers();
  }

  MV.showLinksAt = (x, y) => {
    MV.linkLayer.clearLayers();
    const L_ = MV.layer();
    const near = 28 * Math.pow(2, -Math.min(MV.map.getZoom(), 0)); // ~28 screen px around a door
    const hits = (L_.connectors || []).filter((c) => {
      const [bx, by, bw, bh] = c.box;
      const inBox = x >= bx - 4 && x <= bx + bw + 4 && y >= by - 4 && y <= by + bh + 4;
      return inBox || Math.hypot(x - c.from[0], y - c.from[1]) <= near;
    });
    for (const c of hits) {
      const pts = [ll(c.from[0], c.from[1]), ll(c.to[0], c.to[1])];
      const [bx, by, bw, bh] = c.box;
      MV.linkLayer
        .addLayer(L.rectangle([ll(bx - 3, by - 3), ll(bx + bw + 3, by + bh + 3)], { color: "#fbbf24", weight: 2, fill: false, interactive: false, dashArray: "4 4" }))
        .addLayer(L.polyline(pts, { color: "#020617", weight: 6, opacity: 0.6, interactive: false }))
        .addLayer(L.polyline(pts, { color: "#fbbf24", weight: 3, opacity: 1, dashArray: "8 6", interactive: false, className: "conn-line" }))
        .addLayer(L.circleMarker(pts[0], { radius: 6, color: "#020617", weight: 2, fillColor: "#fbbf24", fillOpacity: 1, interactive: false }));
    }
    return hits.length;
  };

  function renderLabels(defer = false) {
    MV.labelLayer.clearLayers();
    MV.mountedLabels.clear();
    MV.activeLabels = [];
    if (!PX.state.showLabels) return;
    const L_ = MV.layer();
    const seen = new Set();
    for (const z of L_.zones || []) {
      // overworld: label route/city once; interiors: label each map at its top-left
      const name = z.name;
      const tl = L_.labels || z.inset;
      if (seen.has(name) && !tl) continue;
      seen.add(name);
      const x = tl ? z.x + 4 : z.x + z.w / 2;
      const y = tl ? z.y - 2 : z.y + z.h / 2;
      const isSub = !!(z.inset || / — |\b(B?\d+F|Roof|Room|Underwater)\b|Interior|Exterior|House|Gym$/.test(name));
      const html = `<div class="zone-label ${tl ? "tl" : ""} ${z.inset ? "sub inset" : isSub ? "sub" : "main"}">${esc(name)}</div>`;
      MV.activeLabels.push({ x, y, pos: ll(x, y), isSub, html });
    }
    if (!defer) MV.syncViewport(true);
  }

  // ---------------- Markers ----------------
  function markerVisual(m) {
    const c = PX.CATEGORIES[m.category] || { color: "#64748b", icon: "•" };
    let img = "";
    if (m.category === "item" || m.category === "tm" || m.category === "hidden_item") {
      img = m.icon || PX.itemIconUrl(m.title);
    } else if (m.category === "pokemon") {
      img = m.icon || PX.iconUrl(m.species || PX.speciesFromTitle(m.title));
    } else if (m.icon && m.giftNpc) {
      img = m.icon;
    } else if (m.sprite) {
      img = m.sprite;
    }
    return { c, img };
  }

  function makeIcon(m) {
    const { c, img } = markerVisual(m);
    const found = PX.isFound(m.id);
    const inner = img
      ? `<img src="${esc(img)}" alt="" draggable="false" decoding="async" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'mk-emoji',textContent:'${c.icon}'}))" />`
      : `<span class="mk-emoji">${c.icon}</span>`;
    return L.divIcon({
      className: "mk-wrap",
      html: `<div class="mk cat-${m.category} ${found ? "found" : ""} ${m.category === "hidden_item" ? "hidden-item" : ""}" data-mid="${esc(m.id)}" style="--cc:${c.color}">${inner}</div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15],
    });
  }

  function circleStyle(m, selected) {
    const c = PX.CATEGORIES[m.category] || { color: "#64748b" };
    const found = PX.isFound(m.id);
    return {
      radius: selected ? 7 : 5,
      color: selected ? "#ffffff" : "#000000",
      weight: selected ? 2.5 : 1.5,
      fillColor: found ? "#64748b" : c.color,
      fillOpacity: found ? 0.55 : 0.95,
    };
  }

  function bindMarkerEvents(lm, m) {
    if (!TOUCH)
      lm.bindTooltip(
        `<b>${esc(m.title)}</b><br><span>${esc((PX.CATEGORIES[m.category] || {}).label || "")} · ${esc(m.map || "")}</span>`,
        { direction: "top", offset: [0, lm._isCanvas ? -6 : -14], className: "mk-tip", opacity: 1 }
      );
    lm.on("click", () => {
      if (MV._longPressedId === m.id) {
        MV._longPressedId = null;
        return;
      }
      MV.selectMarker(m.id);
    });
    lm.on("contextmenu", (e) => {
      L.DomEvent.preventDefault(e);
      if (PX.CATEGORIES[m.category]?.count) {
        PX.toggleFound(m.id);
        refreshMarker(m.id);
      }
    });
  }

  function createDomMarker(m) {
    const lm = L.marker(ll(m.x, m.y), { icon: makeIcon(m), riseOnHover: !TOUCH, keyboard: false });
    lm._m = m;
    lm._isCanvas = false;
    bindMarkerEvents(lm, m);
    return lm;
  }

  function createCanvasMarker(m) {
    const lm = L.circleMarker(ll(m.x, m.y), {
      ...circleStyle(m, m.id === MV.selectedId),
      renderer: MV.canvasRenderer,
      interactive: true,
      bubblingMouseEvents: false,
    });
    lm._m = m;
    lm._isCanvas = true;
    bindMarkerEvents(lm, m);
    return lm;
  }

  function renderMarkers(defer = false) {
    MV.markerLayer.clearLayers();
    MV.leafletMarkers = {};
    MV.mountedZoomMode = null;
    const hidden = PX.state.hiddenCats[PX.state.game];
    MV.activeMarkers = data().markers.filter(
      (m) => m.layer === MV.layerId && !hidden.has(m.category) && !(PX.state.hideFound && PX.isFound(m.id))
    );
    if (!defer) MV.syncViewport(true);
  }

  MV.syncViewport = (force = false) => {
    const el = MV.map && MV.map.getContainer();
    if (!el || !el.clientWidth || !el.clientHeight || !MV.layerId) return;
    const b = MV.map.getBounds();
    const z = MV.map.getZoom();
    const far = z < -2.6;
    const hideSub = z < -1.2;
    const addRect = boundsRect(b, TOUCH ? 0.3 : 0.45);
    const keepRect = boundsRect(b, TOUCH ? 0.55 : 0.75);
    MV.safeBounds = boundsRect(b, TOUCH ? 0.15 : 0.25);

    // 1. Markers (far zoom renders non-gym dots on single canvas; mid/near culls DOM markers to viewport)
    const mode = far ? "far" : "near";
    let needHighlight = false;
    if (force || MV.mountedZoomMode !== mode) {
      MV.markerLayer.clearLayers();
      MV.leafletMarkers = {};
      MV.mountedZoomMode = mode;
      MV._highlightedId = null;
      needHighlight = true;
    } else {
      for (const id of Object.keys(MV.leafletMarkers)) {
        const lm = MV.leafletMarkers[id];
        const m = lm._m;
        if (!m || (far && m.category === "location") || (id !== MV.selectedId && !inRect(m.x, m.y, keepRect))) {
          MV.markerLayer.removeLayer(lm);
          delete MV.leafletMarkers[id];
        }
      }
    }
    for (const m of MV.activeMarkers) {
      if (far && m.category === "location") continue;
      if (MV.leafletMarkers[m.id]) continue;
      if (m.id !== MV.selectedId && !inRect(m.x, m.y, addRect)) continue;
      const lm = far && m.category !== "gym" ? createCanvasMarker(m) : createDomMarker(m);
      lm.addTo(MV.markerLayer);
      MV.leafletMarkers[m.id] = lm;
      if (m.id === MV.selectedId) needHighlight = true;
    }
    if (MV.selectedId && (needHighlight || MV._highlightedId !== MV.selectedId)) highlight(MV.selectedId);

    // 2. Labels (cull to padded viewport and skip hidden sub-labels when zoomed out)
    for (const [idx, lm] of MV.mountedLabels) {
      const lb = MV.activeLabels[idx];
      if (!lb || (hideSub && lb.isSub) || !inRect(lb.x, lb.y, keepRect)) {
        MV.labelLayer.removeLayer(lm);
        MV.mountedLabels.delete(idx);
      }
    }
    for (let i = 0; i < MV.activeLabels.length; i++) {
      const lb = MV.activeLabels[i];
      if (hideSub && lb.isSub) continue;
      if (MV.mountedLabels.has(i)) continue;
      if (!inRect(lb.x, lb.y, addRect)) continue;
      const icon = L.divIcon({ className: "zone-label-wrap", html: lb.html, iconSize: null });
      const lm = L.marker(lb.pos, { icon, interactive: false, keyboard: false }).addTo(MV.labelLayer);
      MV.mountedLabels.set(i, lm);
    }
  };

  function refreshMarker(id) {
    const lm = MV.leafletMarkers[id];
    const m = PX.state.data.markersById[id];
    if (!m) return;
    if (PX.state.hideFound && PX.isFound(id)) {
      MV.activeMarkers = MV.activeMarkers.filter((x) => x.id !== id);
      if (lm) {
        MV.markerLayer.removeLayer(lm);
        delete MV.leafletMarkers[id];
      }
      return;
    }
    if (!lm) return;
    if (lm._isCanvas) lm.setStyle(circleStyle(m, MV.selectedId === id));
    else lm.setIcon(makeIcon(m));
    if (MV.selectedId === id) highlight(id);
  }

  function clearHighlight() {
    document.querySelectorAll(".mk.selected").forEach((e) => e.classList.remove("selected"));
    if (MV._highlightedId) {
      const prev = MV.leafletMarkers[MV._highlightedId];
      if (prev && prev._isCanvas && prev._m) prev.setStyle(circleStyle(prev._m, false));
      MV._highlightedId = null;
    }
  }

  function highlight(id) {
    clearHighlight();
    const lm = MV.leafletMarkers[id];
    if (!lm) return;
    MV._highlightedId = id;
    if (lm._isCanvas && lm._m) {
      lm.setStyle(circleStyle(lm._m, true));
      lm.bringToFront();
    } else if (lm._icon) {
      lm._icon.querySelector(".mk")?.classList.add("selected");
    }
  }

  // ---------------- History ----------------
  function pushHistory() {
    if (!MV.map || !MV.layerId) return;
    MV.history.push({ layer: MV.layerId, center: MV.map.getCenter(), zoom: MV.map.getZoom() });
    if (MV.history.length > 30) MV.history.shift();
    updateHistoryBtn();
  }
  MV.pushHistory = pushHistory;
  function popHistory() {
    const h = MV.history.pop();
    if (!h) return;
    if (h.layer !== MV.layerId) MV.loadLayer(h.layer, false);
    MV.map.setView(h.center, h.zoom);
    updateHistoryBtn();
  }
  function updateHistoryBtn() {
    $("btn-back-camera").classList.toggle("hidden", !MV.history.length);
  }

  // ---------------- Detail drawer ----------------
  MV.selectMarker = (id, fly = false) => {
    const m = PX.state.data.markersById[id];
    if (!m) return;
    MV.selectedId = id;
    MV._zoneOpen = null;
    if (m.layer === MV.layerId || fly) setTimeout(() => MV.showLinksAt(m.x, m.y), fly ? 50 : 0);
    if (fly) {
      pushHistory();
      MV.flyTo(m.layer, m.x, m.y, Math.max(MV.map.getZoom(), 0));
    }
    setTimeout(() => highlight(id), 50);
    const c = PX.CATEGORIES[m.category] || { label: m.category, color: "#64748b", icon: "•" };
    const { img } = markerVisual(m);
    let html = `<div class="drawer-hero">
      ${m.trainerPic ? `<img class="trainer-pic" src="${esc(m.trainerPic)}" alt="" onerror="this.remove()"/>` : img ? `<img class="hero-icon" src="${esc(img)}" alt="" onerror="this.remove()"/>` : ""}
      <div><div class="drawer-title">${esc(m.title)}</div>
      <div class="drawer-meta"><a href="#" class="zone-jump" data-layer="${esc(m.layer)}">📍 ${esc(m.map || "")}</a>${m.badge ? ` <span class="pill">${esc(m.badge)}</span>` : ""}${m.double ? ` <span class="pill">Double Battle</span>` : ""}</div></div></div>`;

    if (m.details) html += `<p class="drawer-details">${esc(m.details)}</p>`;
    if (m.items && m.items.length && m.party) html += `<div class="drawer-sub">Uses items: ${m.items.map(esc).join(", ")}</div>`;

    if (m.party && m.party.length) {
      html += PX.teamTabsHtml(m);
      // quick weakness summary of the team
      const types = {};
      for (const mon of m.party) {
        const p = PX.species(mon.species);
        if (!p) continue;
        const d = PX.defensive(p.types);
        for (const t of PX.TYPES) if (d[t] > 1) types[t] = (types[t] || 0) + 1;
      }
      const top = Object.entries(types).sort((a, b) => b[1] - a[1]).slice(0, 5);
      if (top.length)
        html += `<div class="drawer-section"><div class="section-label">Hits most of this team super-effectively</div><div class="matchup-types">${top
          .map(([t, n]) => `${PX.typeBadge(t, true)}<small class="muted">×${n}</small>`)
          .join(" ")}</div></div>`;
    }

    if (m.shop && m.shop.length) {
      html += `<div class="drawer-section"><div class="section-label">Shop inventory</div><div class="shop-list">${m.shop
        .map((s) => `<div class="shop-row">${PX.img(s.icon || PX.itemIconUrl(s.name), "item-icon")}<span>${PX.shopName(s.name)}</span><span class="price">₽${s.price}</span></div>`)
        .join("")}</div></div>`;
    }

    if (m.category === "pokemon") {
      const sp = m.species || PX.speciesFromTitle(m.title);
      const p = PX.species(sp);
      if (p) {
        html += `<div class="drawer-section mon-card">
          <img class="front-sprite" src="assets/sprites/pokemon/front/${p.nat}.png" alt="" />
          <div><a href="#" class="dex-link big" data-species="${esc(p.name)}">#${p.nat} ${esc(p.name)} →</a>
          <div>${p.types.map((t) => PX.typeBadge(t)).join("")}</div>
          <div class="muted small">BST ${p.bst} · ${esc(p.abilities.join(" / "))}</div></div></div>
          <div class="drawer-section">${PX.matchupHtml(p.types)}</div>`;
      }
    }

    if (m.target) {
      html += `<button class="primary-btn" id="btn-go-target">Enter ${esc(m.title)} →</button>`;
    }
    if (PX.CATEGORIES[m.category]?.count) {
      const f = PX.isFound(m.id);
      html += `<button class="found-btn ${f ? "is-found" : ""}" id="btn-found">${f ? "✓ Found — click to unmark" : "Mark as found"}</button>
        <div class="muted small center">Tip: right-click a marker to toggle found</div>`;
    }
    html += `<button class="ghost-btn" id="btn-copy-link">🔗 Copy link to this marker</button>`;

    PX.openDrawer(`${c.icon} ${esc(c.label)}`, html, c.color);
    const body = $("drawer-body");
    const bf = $("btn-found");
    if (bf)
      bf.addEventListener("click", () => {
        const on = PX.toggleFound(m.id);
        bf.classList.toggle("is-found", on);
        bf.textContent = on ? "✓ Found — click to unmark" : "Mark as found";
        refreshMarker(m.id);
      });
    const bt = $("btn-go-target");
    if (bt)
      bt.addEventListener("click", () => {
        pushHistory();
        MV.flyTo(m.target.layer, m.target.x, m.target.y, 0.5);
        PX.closeDrawer();
      });
    $("btn-copy-link").addEventListener("click", () => {
      const url = `${location.origin}${location.pathname}#/${PX.state.game}/map?m=${encodeURIComponent(m.id)}`;
      navigator.clipboard?.writeText(url);
      PX.toast("Link copied");
    });
    body.querySelector(".zone-jump")?.addEventListener("click", (e) => {
      e.preventDefault();
      MV.flyTo(m.layer, m.x, m.y, Math.max(MV.map.getZoom(), 0));
    });
  };

  MV.openZone = (zoneId, fly = false) => {
    const d = PX.state.data;
    let z = null,
      L_ = null;
    for (const l of d.map.layers) {
      const f = (l.zones || []).find((zz) => zz.id === zoneId);
      if (f) {
        z = f;
        L_ = l;
        break;
      }
    }
    if (!z) return;
    if (fly) {
      pushHistory();
      if (L_.id !== MV.layerId) MV.loadLayer(L_.id, false);
      MV.map.fitBounds(L.latLngBounds(ll(z.x, z.y), ll(z.x + z.w, z.y + z.h)), { maxZoom: 0.5, padding: [40, 40] });
    }
    MV._zoneOpen = zoneId;
    MV.selectedId = null;
    const zm = d.map.markers.filter((m) => m.layer === L_.id && m.x >= z.x && m.x <= z.x + z.w && m.y >= z.y && m.y <= z.y + z.h && PX.CATEGORIES[m.category]?.count);
    const vers = d.map.meta.versions || [];
    let html = `<div class="drawer-title">${esc(z.name)}</div>`;
    if (vers.length > 1) {
      html += `<div class="version-toggle mini">${["BOTH", ...vers]
        .map((v) => `<button class="ver-btn-z ${PX.state.ver === v ? "active" : ""} ${v.toLowerCase()}" data-ver="${v}">${v === "BOTH" ? "Both" : v}</button>`)
        .join("")}</div>`;
    }
    html += `<div class="drawer-section"><div class="section-label">Wild Pokémon</div>${PX.encounterHtml(z, PX.state.ver)}</div>`;
    if (zm.length) {
      const f = zm.filter((m) => PX.isFound(m.id)).length;
      html += `<div class="drawer-section"><div class="section-label">In this area · ${f}/${zm.length} found</div><div class="zone-markers">${zm
        .map((m) => {
          const { img, c } = markerVisual(m);
          return `<a href="#" class="zone-mk ${PX.isFound(m.id) ? "found" : ""}" data-id="${esc(m.id)}">${img ? PX.img(img, "item-icon") : `<span>${c.icon}</span>`}<span>${esc(m.title)}</span></a>`;
        })
        .join("")}</div></div>`;
    }
    PX.openDrawer("🗺️ Area", html, "#38bdf8");
    const body = $("drawer-body");
    body.querySelectorAll(".ver-btn-z").forEach((b) =>
      b.addEventListener("click", () => {
        PX.state.ver = b.dataset.ver;
        PX.savePrefs();
        renderVersion();
        MV.openZone(zoneId);
      })
    );
    body.querySelectorAll(".zone-mk").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        MV.selectMarker(a.dataset.id, true);
      })
    );
  };

  MV.refreshAll = () => {
    renderMarkers();
    renderCategories();
    updateProgress();
  };
})();
