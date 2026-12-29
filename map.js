// Interactive Leonida tile map & pin renderer
const TILE_BASE = "https://raw.githubusercontent.com/fbritoferreira/gta6/main/public/tiles/day";
let ALL_PINS = null;
let PINS_LOADING = false;


function getPinsForSpec(spec) {
  if (!ALL_PINS || !spec) return [];
  const layerKey = spec.layer || "";
  if (spec.layer) spec = MAP_LAYERS[spec.layer];
  if (spec.custom) spec = spec.custom;
  let list = ALL_PINS.filter(p => {
    const matchType = spec.types && spec.types.includes(p.t);
    const matchName = spec.names && spec.names.includes(p.n);
    if (!matchType && !matchName) return false;
    if (spec.ids && !spec.ids.includes(p.id)) return false;
    if (spec.nameIncludes && !p.n.toLowerCase().includes(spec.nameIncludes)) return false;
    if (spec.nameExcludes && p.n.toLowerCase().includes(spec.nameExcludes)) return false;
    if (spec.descIncludes && !p.d.toLowerCase().includes(spec.descIncludes)) return false;
    return true;
  });
  if (layerKey === "meditation") {
    list.sort((a, b) => MEDITATION_PIN_ORDER.indexOf(a.id) - MEDITATION_PIN_ORDER.indexOf(b.id));
  } else if (layerKey === "bret") {
    list.sort((a, b) => BRET_PIN_ORDER.indexOf(a.id) - BRET_PIN_ORDER.indexOf(b.id));
  } else if (spec.names) {
    list.sort((a, b) => (spec.names.includes(b.n) ? 1 : 0) - (spec.names.includes(a.n) ? 1 : 0));
  }
  return list;
}


async function ensurePinsLoaded() {
  if (ALL_PINS || PINS_LOADING) return;
  PINS_LOADING = true;
  for (const url of ["pins.json", "https://atafoa.github.io/gta6-platinum-checklist/pins.json"]) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        ALL_PINS = await res.json();
        break;
      }
    } catch (e) {}
  }
  PINS_LOADING = false;
  if (ALL_PINS) {
    reconcilePinSubSync();
    updateDashboard();
    renderNextUp();
    renderFullMap();
    renderPct100();
    renderSublists();
  }
}

function mountInteractiveMap(hostEl, pins, title, ignFilter, opts = {}) {
  if (!hostEl) return;
  if (!ALL_PINS) {
    hostEl.innerHTML = `<div class="map-panel"><div class="map-toolbar"><span>🗺️ Loading interactive Leonida map pins...</span></div></div>`;
    ensurePinsLoaded();
    return;
  }
  const visitedMap = state.visitedPins || {};
  const visiblePins = opts.hideVisited ? pins.filter(p => !visitedMap[p.id]) : pins;
  const visitedCount = pins.filter(p => !!visitedMap[p.id]).length;
  const ignUrl = ignFilter ? `https://www.ign.com/maps/gta-6/leonida?filter=${ignFilter}` : `https://www.ign.com/maps/gta-6/leonida`;

  hostEl.innerHTML = `
    <div class="map-panel">
      <div class="map-toolbar">
        <div><strong>🗺️ ${escapeHtml(title)}</strong> <span style="color:var(--text-muted)">(${visitedCount}/${pins.length} visited • drag to pan, scroll/+/− to zoom)</span></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          <button class="mini-btn map-fit-btn">⌖ Fit Pins</button>
          <a class="mini-btn" href="${ignUrl}" target="_blank" rel="noopener">Open IGN Map ↗</a>
        </div>
      </div>
      <div class="map-split">
        <div class="map-stage">
          <div class="map-world"></div>
          <div class="map-pins"></div>
          <div class="map-hud">
            <button class="map-zin" title="Zoom in">+</button>
            <button class="map-zout" title="Zoom out">−</button>
            <button class="map-fit-btn" title="Fit all pins">⌖</button>
          </div>
          <div class="map-popup" style="display:none;"></div>
        </div>
        <div class="map-sidebar">
          ${visiblePins.length ? visiblePins.slice(0, 120).map((p, i) => {
            const vis = !!visitedMap[p.id];
            return `<div class="map-spot ${vis ? "visited" : ""}" data-pid="${escapeHtml(p.id)}">
              <input type="checkbox" class="spot-chk" data-pid="${escapeHtml(p.id)}" ${vis ? "checked" : ""} title="Mark spot visited (syncs with Sub-Checklists)" />
              <span style="color:var(--cyan);font-weight:800;min-width:18px;">${pins.length <= 45 ? (i + 1) : "•"}</span>
              <div style="flex:1;min-width:0;">
                <div class="spot-name" style="font-weight:600;">${escapeHtml(p.n)}</div>
                ${p.a ? `<div style="font-size:0.72rem;color:var(--text-muted);">${escapeHtml(p.a)}</div>` : ""}
              </div>
            </div>`;
          }).join("") + (visiblePins.length > 120 ? `<div style="font-size:0.74rem;color:var(--text-muted);padding:4px;">Showing first 120 of ${visiblePins.length} pins — zoom or filter to narrow down.</div>` : "") : `<div style="color:var(--text-muted);font-size:0.8rem;padding:8px;">All pins visited!</div>`}
        </div>
      </div>
    </div>
  `;

  const stage = hostEl.querySelector(".map-stage");
  const world = hostEl.querySelector(".map-world");
  const pinsLayer = hostEl.querySelector(".map-pins");
  const popup = hostEl.querySelector(".map-popup");

  let scale = 0.72, panX = 0, panY = 0, selectedId = null;

  function fitBounds() {
    const w = stage.clientWidth || 500, h = stage.clientHeight || 420;
    const target = visiblePins.length ? visiblePins : pins;
    if (!target.length) {
      scale = Math.min(w / 680, h / 660);
      panX = w / 2 - 480 * scale;
      panY = h / 2 - 480 * scale;
      return;
    }
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const p of target) {
      if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y; if (p.y > maxY) maxY = p.y;
    }
    const spanX = Math.max(90, maxX - minX + 70);
    const spanY = Math.max(90, maxY - minY + 70);
    scale = Math.max(0.55, Math.min(3.5, Math.min(w / spanX, h / spanY)));
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    panX = w / 2 - cx * scale;
    panY = h / 2 - cy * scale;
  }

  function renderTiles() {
    const w = stage.clientWidth || 500, h = stage.clientHeight || 420;
    const f = scale <= 1.1 ? 0 : scale <= 2.3 ? 1 : scale <= 4.6 ? 2 : 3;
    const vx0 = Math.max(0, -panX / scale), vy0 = Math.max(0, -panY / scale);
    const vx1 = Math.min(1024, (w - panX) / scale), vy1 = Math.min(1024, (h - panY) / scale);

    const existing = new Set();
    const frag = document.createDocumentFragment();
    const addTile = (lvl, tx, ty, zIndex) => {
      const key = `${lvl},${ty},${tx}`;
      if (existing.has(key)) return;
      existing.add(key);
      const unit = 256 / (1 << lvl);
      const img = document.createElement("img");
      img.className = "map-tile";
      img.src = `${TILE_BASE}/${lvl}/${lvl},${ty},${tx}.webp`;
      img.style.left = (tx * unit) + "px";
      img.style.top = (ty * unit) + "px";
      img.style.width = unit + "px";
      img.style.height = unit + "px";
      img.style.zIndex = zIndex;
      img.onerror = () => { img.style.display = "none"; };
      frag.appendChild(img);
    };

    // Always render zoom 0 backdrop for instant pan without blanks
    for (let ty = 0; ty <= 3; ty++) for (let tx = 0; tx <= 3; tx++) addTile(0, tx, ty, 1);
    if (f > 0) {
      const unit = 256 / (1 << f);
      const maxT = (1 << (f + 2)) - 1;
      const tx0 = Math.max(0, Math.floor(vx0 / unit)), tx1 = Math.min(maxT, Math.floor(vx1 / unit));
      const ty0 = Math.max(0, Math.floor(vy0 / unit)), ty1 = Math.min(maxT, Math.floor(vy1 / unit));
      if ((tx1 - tx0 + 1) * (ty1 - ty0 + 1) <= 48) {
        for (let ty = ty0; ty <= ty1; ty++) for (let tx = tx0; tx <= tx1; tx++) addTile(f, tx, ty, 2);
      }
    }
    world.innerHTML = "";
    world.appendChild(frag);
  }

  function renderPins() {
    const w = stage.clientWidth || 500, h = stage.clientHeight || 420;
    const isDot = visiblePins.length > 45;
    let html = "";
    visiblePins.forEach((p, i) => {
      const sx = panX + p.x * scale, sy = panY + p.y * scale;
      if (sx < -30 || sx > w + 30 || sy < -30 || sy > h + 30) return;
      const vis = !!visitedMap[p.id];
      const sel = selectedId === p.id;
      html += `<button class="map-pin ${isDot ? "dot" : ""} ${vis ? "visited" : ""} ${sel ? "selected" : ""}" data-pid="${escapeHtml(p.id)}" style="left:${sx}px;top:${sy}px;" title="${escapeHtml(p.n)}">${isDot ? "" : (i + 1)}</button>`;
    });
    pinsLayer.innerHTML = html;
  }

  function showPopup(pin) {
    if (!pin) { popup.style.display = "none"; return; }
    selectedId = pin.id;
    const vis = !!visitedMap[pin.id];
    popup.style.display = "block";
    popup.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
        <div>
          <strong style="color:var(--cyan);font-size:0.9rem;">${escapeHtml(pin.n)}</strong>
          <div style="font-size:0.74rem;color:var(--amber);">${escapeHtml(pin.t)}${pin.a ? " • " + escapeHtml(pin.a) : ""}</div>
        </div>
        <button class="mini-btn map-pop-close">✕</button>
      </div>
      ${pin.d ? `<div style="margin:6px 0;color:#e4e0ff;">${escapeHtml(pin.d)}</div>` : ""}
      <div style="margin-top:6px;display:flex;gap:8px;align-items:center;">
        <button class="mini-btn done-btn map-toggle-visit" data-pid="${escapeHtml(pin.id)}">${vis ? "✓ Visited (Undo)" : "✓ Mark Spot Visited"}</button>
      </div>
    `;
    hostEl.querySelectorAll(".map-spot").forEach(el => el.classList.toggle("selected", el.dataset.pid === pin.id));
    renderPins();
  }

  function updateTransform(withTiles) {
    world.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
    if (withTiles) renderTiles();
    renderPins();
  }

  function zoomBy(factor, cx, cy) {
    const w = stage.clientWidth || 500, h = stage.clientHeight || 420;
    const px = cx !== undefined ? cx : w / 2;
    const py = cy !== undefined ? cy : h / 2;
    const newScale = Math.max(0.45, Math.min(8, scale * factor));
    const ratio = newScale / scale;
    panX = px - (px - panX) * ratio;
    panY = py - (py - panY) * ratio;
    scale = newScale;
    updateTransform(true);
  }

  // Pan & Wheel listeners
  let dragging = false, startX = 0, startY = 0, origX = 0, origY = 0, moved = false;
  stage.addEventListener("pointerdown", e => {
    if (e.target.closest(".map-pin, .map-hud, .map-popup")) return;
    dragging = true; moved = false;
    startX = e.clientX; startY = e.clientY; origX = panX; origY = panY;
    stage.classList.add("dragging");
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
    panX = origX + dx; panY = origY + dy;
    updateTransform(false);
  });
  stage.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove("dragging");
    if (moved) renderTiles();
  });
  stage.addEventListener("wheel", e => {
    e.preventDefault();
    const rect = stage.getBoundingClientRect();
    zoomBy(e.deltaY < 0 ? 1.25 : 0.8, e.clientX - rect.left, e.clientY - rect.top);
  }, { passive: false });

  hostEl.onclick = e => {
    if (e.target.closest(".map-zin")) { zoomBy(1.4); return; }
    if (e.target.closest(".map-zout")) { zoomBy(0.7); return; }
    if (e.target.closest(".map-fit-btn")) { fitBounds(); updateTransform(true); return; }
    if (e.target.closest(".map-pop-close")) { selectedId = null; showPopup(null); renderPins(); return; }
    const togglePinVisit = (pid) => {
      if (!state.visitedPins) state.visitedPins = {};
      if (state.visitedPins[pid]) delete state.visitedPins[pid];
      else state.visitedPins[pid] = true;
      syncPinToSubs(pid);
      syncPctFromProgress();
      saveState();
      updateDashboard();
      renderPct100();
      renderSublists();
      if (hostEl.id === "nextMapHost") mountInteractiveMap(hostEl, pins, title, ignFilter, opts);
      else renderFullMap();
    };
    const spotChk = e.target.closest(".spot-chk");
    if (spotChk) {
      e.stopPropagation();
      togglePinVisit(spotChk.dataset.pid);
      return;
    }
    const visBtn = e.target.closest(".map-toggle-visit");
    if (visBtn) {
      togglePinVisit(visBtn.dataset.pid);
      return;
    }
    const pinBtn = e.target.closest(".map-pin");
    if (pinBtn) {
      const pin = visiblePins.find(p => p.id === pinBtn.dataset.pid);
      if (pin) showPopup(pin);
      return;
    }
    const spotEl = e.target.closest(".map-spot");
    if (spotEl) {
      const pin = visiblePins.find(p => p.id === spotEl.dataset.pid);
      if (pin) {
        const w = stage.clientWidth || 500, h = stage.clientHeight || 420;
        scale = Math.max(scale, 2.0);
        panX = w / 2 - pin.x * scale;
        panY = h / 2 - pin.y * scale;
        updateTransform(true);
        showPopup(pin);
      }
    }
  };

  fitBounds();
  if (opts.focusPinId) {
    const fp = visiblePins.find(p => p.id === opts.focusPinId);
    if (fp) {
      const w = stage.clientWidth || 500, h = stage.clientHeight || 420;
      scale = 2.2;
      panX = w / 2 - fp.x * scale;
      panY = h / 2 - fp.y * scale;
      updateTransform(true);
      showPopup(fp);
      return;
    }
  }
  updateTransform(true);
}

