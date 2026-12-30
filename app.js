// State reconciliation, 100% stat derivation, UI rendering & event handlers
let skipOffset = 0;

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 3200);
}

// Compact Bitmask + Non-zero Stats URL Codec (#s=1.<trophiesHex>.<subHex>.<pctPairs>)

function getSubItemById(id) {
  return getSubItemsFlat().find(it => it.id === id);
}

function getPinIdsForItem(item) {
  if (!item) return [];
  if (item.pinIds) return item.pinIds;
  if (item.pinType && ALL_PINS) return ALL_PINS.filter(p => p.t === item.pinType).map(p => p.id);
  return [];
}

function getCardPinProgress(item) {
  if (!item || !item.pinType || !ALL_PINS) return { visited: 0, total: 0 };
  const visitedMap = state.visitedPins || {};
  const pins = ALL_PINS.filter(p => p.t === item.pinType);
  const visited = pins.filter(p => !!visitedMap[p.id]).length;
  return { visited, total: pins.length };
}

function syncSubToPins(subId, checked) {
  const item = getSubItemById(subId);
  const pids = getPinIdsForItem(item);
  if (!pids.length) return;
  if (!state.visitedPins) state.visitedPins = {};
  if (checked && item.syncAny) {
    if (!pids.some(pid => !!state.visitedPins[pid])) state.visitedPins[pids[0]] = true;
    return;
  }
  for (const pid of pids) {
    if (checked) state.visitedPins[pid] = true;
    else delete state.visitedPins[pid];
  }
}

function syncPinToSubs(pinId) {
  const visitedMap = state.visitedPins || {};
  const pinObj = ALL_PINS ? ALL_PINS.find(p => p.id === pinId) : null;
  for (const item of getSubItemsFlat()) {
    if (item.pinIds && item.pinIds.includes(pinId)) {
      const isDone = item.syncAny
        ? item.pinIds.some(pid => !!visitedMap[pid])
        : item.pinIds.every(pid => !!visitedMap[pid]);
      if (isDone) state.sub[item.id] = true;
      else delete state.sub[item.id];
    } else if (item.pinType && pinObj && pinObj.t === item.pinType) {
      const { visited } = getCardPinProgress(item);
      if (visited >= (item.cardGoal || 1)) state.sub[item.id] = true;
      else delete state.sub[item.id];
    }
  }
}


function computeDerivedPct(statId) {
  const secCount = (secId) => {
    const sec = SUBLISTS.find(s => s.id === secId);
    if (!sec) return 0;
    const items = sec.items ? sec.items : sec.groups.flatMap(g => g.items);
    return items.filter(i => !!state.sub[i.id]).length;
  };
  const visitedPinCount = (pred) => {
    if (!ALL_PINS) return null;
    const vm = state.visitedPins || {};
    return ALL_PINS.filter(p => !!vm[p.id] && pred(p)).length;
  };
  switch (statId) {
    case "story": return state.trophies["you-gotta-know-when-to-get-off"] ? 100 : null;
    case "gang-ops": return Math.min(40, secCount("gangs"));
    case "card-sets": return Math.min(18, secCount("cards"));
    case "shooting-ranges": return Math.min(42, secCount("ranges"));
    case "meditations": {
      let total = 0;
      if (state.sub["md-1"]) total += 1;
      for (let k = 2; k <= 9; k++) if (state.sub[`md-${k}`]) total += 2;
      if (state.sub["md-10"]) total += 1;
      return Math.min(18, total);
    }
    case "drone-trials": {
      const vc = visitedPinCount(p => p.t === "Drone race");
      return vc !== null ? Math.min(42, vc) : Math.min(42, secCount("drones") * 3);
    }
    case "waink-scans": return visitedPinCount(p => ["WAiNK landmark","WAiNK curiosity","WAiNK sculpture","Waink Noflusher"].includes(p.t));
    case "underwater": return visitedPinCount(p => p.t === "Underwater discovery");
    case "flamingos": return visitedPinCount(p => p.t === "Cocaine Flamingo");
    case "stunts": return visitedPinCount(p => ["Under the bridge","Knife flight","BASE jump","Stunt jump"].includes(p.t));
    case "payday-loans": return Math.min(7, secCount("payday"));
    case "smash-n-grabs": return visitedPinCount(p => p.t === "Smash 'n' Grab");
    case "bank-jobs": return Math.min(22, secCount("banks"));
    case "vaults-hit": return Math.min(8, [1,2,3,4,5,6,7,8].filter(n => !!state.sub[`bn-big-${n}`]).length);
    case "kenton-sets": return Math.min(7, secCount("kenton"));
    case "playlists": return Math.min(2, secCount("playlists"));
    case "video-games": return Math.min(4, secCount("videogames"));
    case "pool": return Math.min(7, secCount("pool"));
    case "minigolf": return Math.min(3, secCount("minigolf"));
    case "race-challenges": return Math.min(13, secCount("racechallenges"));
    case "races-won": return Math.min(40, secCount("races"));
    case "bret-decks": return Math.min(15, secCount("bret"));
    default: return null;
  }
}

function syncPctFromProgress() {
  if (!state.pct) state.pct = {};
  const manual = state.pctManual || {};
  for (const p of PCT_STATS) {
    if (manual[p.id]) continue;
    const derived = computeDerivedPct(p.id);
    if (derived === null) continue;
    // Preserve an existing higher pre-sync manual value if user never used manual tracking flag
    state.pct[p.id] = Math.min(p.total, derived);
  }
}

function reconcilePinSubSync() {
  if (!state.visitedPins) state.visitedPins = {};
  if (!state.sub) state.sub = {};
  if (!state.pctManual) state.pctManual = {};
  for (const item of getSubItemsFlat()) {
    if (item.pinIds) {
      const subDone = !!state.sub[item.id];
      const pinDone = item.syncAny
        ? item.pinIds.some(pid => !!state.visitedPins[pid])
        : item.pinIds.every(pid => !!state.visitedPins[pid]);
      if (subDone && !pinDone) {
        for (const pid of item.pinIds) state.visitedPins[pid] = true;
      } else if (pinDone && !subDone) {
        state.sub[item.id] = true;
      }
    } else if (item.pinType && ALL_PINS) {
      const pids = getPinIdsForItem(item);
      const { visited } = getCardPinProgress(item);
      if (state.sub[item.id] && visited < (item.cardGoal || 1)) {
        for (const pid of pids) state.visitedPins[pid] = true;
      } else if (!state.sub[item.id] && visited >= (item.cardGoal || 1)) {
        state.sub[item.id] = true;
      }
    }
  }
  syncPctFromProgress();
}


function getSubItemsFlat() {
  const arr = [];
  for (const s of SUBLISTS) {
    if (s.items) arr.push(...s.items);
    if (s.groups) for (const g of s.groups) arr.push(...g.items);
  }
  return arr;
}

function updateDashboard() {
  const doneTrophies = TROPHIES.filter(t => !!state.trophies[t.id]);
  const totalTrophies = TROPHIES.length;
  const pctT = Math.round((doneTrophies.length / totalTrophies) * 100);
  document.getElementById("trophyCount").textContent = `${doneTrophies.length} / ${totalTrophies}`;
  document.getElementById("trophyPct").textContent = `(${pctT}%)`;
  document.getElementById("trophyBar").style.width = `${pctT}%`;

  const grades = ["Platinum", "Gold", "Silver", "Bronze"];
  document.getElementById("gradePills").innerHTML = grades.map(g => {
    const allG = TROPHIES.filter(t => t.grade === g);
    const doneG = allG.filter(t => !!state.trophies[t.id]);
    return `<span class="grade-pill b-${g}">${g[0]}: ${doneG.length}/${allG.length}</span>`;
  }).join("");

  const stagesDone = [1,2,3,4,5].filter(s => {
    const allS = TROPHIES.filter(t => t.stage === s);
    return allS.length && allS.every(t => !!state.trophies[t.id]);
  }).length;
  const pctStg = Math.round((stagesDone / 5) * 100);
  document.getElementById("stageDoneCount").textContent = `${stagesDone} / 5`;
  document.getElementById("stageDonePct").textContent = `(${pctStg}%)`;
  document.getElementById("stageDoneBar").style.width = `${pctStg}%`;
  document.getElementById("stagePills").innerHTML = [1,2,3,4,5].map(s => {
    const allS = TROPHIES.filter(t => t.stage === s);
    const doneS = allS.filter(t => !!state.trophies[t.id]);
    return `<span class="grade-pill">S${s}: ${doneS.length}/${allS.length}</span>`;
  }).join("");

  const done100 = PCT_STATS.filter(p => (Number(state.pct[p.id]) || 0) >= p.req100).length;
  const pct100 = Math.round((done100 / PCT_STATS.length) * 100);
  document.getElementById("pct100Count").textContent = `${done100} / ${PCT_STATS.length}`;
  document.getElementById("pct100Pct").textContent = `(${pct100}%)`;
  document.getElementById("pct100Bar").style.width = `${pct100}%`;

  const allSub = getSubItemsFlat();
  const doneSub = allSub.filter(i => !!state.sub[i.id]).length;
  const pctSub = allSub.length ? Math.round((doneSub / allSub.length) * 100) : 0;
  document.getElementById("subCount").textContent = `${doneSub} / ${allSub.length}`;
  document.getElementById("subPct").textContent = `(${pctSub}%)`;
  document.getElementById("subBar").style.width = `${pctSub}%`;
}

function escapeHtml(str) {
  return String(str).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}

function getOrderedRemaining() {
  const mode = state.routeMode || "smart";
  const rem = TROPHIES.filter(t => !state.trophies[t.id]);
  if (mode === "quick_now") {
    return rem.sort((a, b) => (a.mins - b.mins) || (a.optOrder - b.optOrder));
  }
  return rem.sort((a, b) => a.optOrder - b.optOrder);
}

let openCombos = {};

function renderNextUp() {
  const container = document.getElementById("nextUpContainer");
  if (!container) return;
  const mode = state.routeMode || "smart";
  const remaining = getOrderedRemaining();

  if (!remaining.length) {
    container.innerHTML = `
      <div class="next-hero" style="border-color:var(--green);">
        <div class="next-kicker">🏆 100% PLATINUM COMPLETE</div>
        <h2 class="next-title">Vice Got a Price! — You're a Leonida Legend!</h2>
        <p style="margin:6px 0 0;color:var(--text-muted)">All 55 trophies are marked complete.</p>
      </div>`;
    return;
  }

  const idx = skipOffset % remaining.length;
  const cur = remaining[idx];
  const queue = remaining.filter((_, i) => i !== idx).slice(0, 6);
  const quickLeft = remaining.filter(t => t.quickWin).length;
  const activeCombos = COMBO_STACKS.map((c, cIdx) => ({ ...c, cIdx })).filter(c => c.ids.some(id => !state.trophies[id]));

  const comboSection = activeCombos.length ? `
    <div style="margin-top:20px;">
      <h3 style="margin:0 0 4px;font-size:1rem;color:var(--amber);">🔥 High-Speed Multi-Trophy Combos Remaining</h3>
      <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:8px;">Click any combo card to expand all steps &amp; checkboxes, or click a trophy pill to load it into Next Up + Map.</div>
      <div class="combo-grid">
        ${activeCombos.map(c => {
          const leftTrophies = c.ids.filter(id => !state.trophies[id]).map(id => TROPHIES.find(t => t.id === id)).filter(Boolean);
          const isOpen = !!openCombos[c.cIdx];
          return `<div class="combo-card ${isOpen ? "open" : ""}">
            <div class="combo-head" data-combo-toggle="${c.cIdx}">
              <div>
                <h4>${escapeHtml(c.name)} (${leftTrophies.length}/${c.ids.length} left)</h4>
                <p>${escapeHtml(c.desc)}</p>
              </div>
              <button type="button" class="mini-btn" data-combo-toggle="${c.cIdx}">${isOpen ? "▾ Hide Steps" : "▸ See What's Left"}</button>
            </div>
            <div class="combo-pills">
              ${leftTrophies.map(t => `<button type="button" class="combo-pill" data-focus-trophy="${t.id}" title="Load ${escapeHtml(t.title)} into Next Up">${escapeHtml(t.title)}${t.est ? ` (${escapeHtml(t.est)})` : ""} ↗</button>`).join("")}
            </div>
            ${isOpen ? `
              <div class="combo-drawer">
                ${leftTrophies.map(t => `
                  <div class="combo-step">
                    <input class="chk trophy-chk" type="checkbox" data-id="${t.id}" />
                    <div style="flex:1;min-width:0;">
                      <div class="trophy-top">
                        <span class="trophy-title">${escapeHtml(t.title)}</span>
                        <span class="badge b-${t.grade}">${t.grade}</span>
                        ${t.est ? `<span class="badge b-tag">⏱ ${escapeHtml(t.est)}</span>` : ""}
                      </div>
                      <div style="color:#dcd8f5;margin-bottom:4px;"><strong>${escapeHtml(t.desc)}</strong></div>
                      <div style="color:var(--text-muted);">${escapeHtml(t.tips)}</div>
                    </div>
                    <button type="button" class="mini-btn" data-focus-trophy="${t.id}">⚡ Focus</button>
                  </div>
                `).join("")}
              </div>
            ` : ""}
          </div>`;
        }).join("")}
      </div>
    </div>` : "";

  container.innerHTML = `
    <div class="controls" style="margin-bottom:14px;justify-content:space-between;">
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <span style="font-size:0.8rem;color:var(--text-muted);font-weight:700;">Route Priority:</span>
        <button class="btn route-mode-btn ${mode === "smart" ? "active" : ""}" data-mode="smart">⚡ Story → Quick Wins → Grind</button>
        <button class="btn route-mode-btn ${mode === "quick_now" ? "active" : ""}" data-mode="quick_now">🚀 Shortest Time First (${quickLeft} quick wins left)</button>
      </div>
      <span style="font-size:0.78rem;color:var(--text-muted);">${mode === "quick_now" ? "Showing fastest 1–10 min trophies first right now" : "Story first, then 1–8 min Quick Wins before long grinds"}</span>
    </div>
    <div class="next-hero">
      <div class="next-kicker">
        <span>⚡ NEXT RECOMMENDED TROPHY</span>
        ${cur.quickWin ? `<span class="badge" style="color:var(--green);background:rgba(61,220,151,0.14);border-color:rgba(61,220,151,0.45);">⚡ Quick Win</span>` : ""}
        <span class="badge b-${cur.grade}">${cur.grade}</span>
        <span class="badge b-tag">Route #${cur.optOrder} of 55</span>
        ${cur.est ? `<span class="badge b-tag">⏱ ${escapeHtml(cur.est)}</span>` : ""}
        ${cur.combo ? `<span class="badge b-hidden">${escapeHtml(cur.combo)}</span>` : ""}
      </div>
      <h2 class="next-title">${escapeHtml(cur.title)}</h2>
      <div style="font-size:0.94rem;color:#dcd8f5;">${escapeHtml(cur.desc)}</div>
      ${cur.why ? `<div class="next-why"><strong>Why tackle this now:</strong> ${escapeHtml(cur.why)}</div>` : ""}
      <div class="next-steps">
        <strong>What to do:</strong><br />
        ${escapeHtml(cur.tips)}
      </div>
      <div class="next-actions">
        <button id="nextMarkDoneBtn" class="btn-primary" data-id="${cur.id}">✓ Mark Done &amp; Next →</button>
        ${remaining.length > 1 ? `<button id="nextSkipBtn" class="btn">Skip for Now → (${remaining.length} left)</button>` : ""}
        ${skipOffset > 0 ? `<button id="nextResetSkipBtn" class="btn">↺ Back to #1</button>` : ""}
      </div>
      <div id="nextMapHost"></div>
    </div>

    <div>
      <div class="stage-header" style="border-left-color:var(--cyan);">
        <div>
          <h2>Up Next in ${mode === "quick_now" ? "Shortest-Time" : "Fastest"} Order</h2>
          <div class="stage-meta">Check off any trophy you finish early and the optimizer skips right past it.</div>
        </div>
        <div class="stage-meta"><strong>${remaining.length}</strong> remaining</div>
      </div>
      ${queue.map(t => `
        <div class="queue-card">
          <div class="queue-num">#${t.optOrder}</div>
          <input class="chk trophy-chk" type="checkbox" data-id="${t.id}" />
          <div style="flex:1;min-width:0;">
            <div class="trophy-top">
              <span class="trophy-title">${escapeHtml(t.title)}</span>
              ${t.quickWin ? `<span class="badge" style="color:var(--green);background:rgba(61,220,151,0.14);border-color:rgba(61,220,151,0.45);">Quick Win</span>` : ""}
              <span class="badge b-${t.grade}">${t.grade}</span>
              ${t.est ? `<span class="badge b-tag">⏱ ${escapeHtml(t.est)}</span>` : ""}
              ${t.combo ? `<span class="badge b-hidden">${escapeHtml(t.combo)}</span>` : ""}
            </div>
            <div style="font-size:0.83rem;color:var(--text-muted);">${escapeHtml(t.desc)} — ${escapeHtml(t.why || t.tips)}</div>
          </div>
          <button type="button" class="mini-btn" data-focus-trophy="${t.id}" title="Jump to this trophy now">⚡ Focus</button>
        </div>
      `).join("")}
    </div>
    ${comboSection}
  `;

  const mapSpec = TROPHY_MAP[cur.id];
  const mapHost = document.getElementById("nextMapHost");
  if (mapSpec && mapHost) {
    const pins = getPinsForSpec(mapSpec);
    const ign = mapSpec.layer ? MAP_LAYERS[mapSpec.layer].ign : (mapSpec.custom && mapSpec.custom.ign) || "";
    mountInteractiveMap(mapHost, pins, mapSpec.title, ign, { hideVisited: false });
  }
}

function renderFullMap(opts = {}) {
  const host = document.getElementById("fullMapHost");
  const layerSel = document.getElementById("fullMapLayer");
  if (!host || !layerSel) return;
  const key = layerSel.value;
  const spec = MAP_LAYERS[key];
  const q = (document.getElementById("fullMapSearch")?.value || "").trim().toLowerCase();
  const hideVisited = !!document.getElementById("fullMapHideVisited")?.checked;
  let pins = getPinsForSpec({ layer: key });
  if (q) pins = pins.filter(p => (p.n + " " + p.a + " " + p.d).toLowerCase().includes(q));
  mountInteractiveMap(host, pins, spec.label, spec.ign, { hideVisited, focusPinId: opts.focusPinId });
}

function renderTrophies() {
  const q = document.getElementById("searchBox").value.trim().toLowerCase();
  const sortMode = document.getElementById("sortFilter").value;
  const stg = document.getElementById("stageFilter").value;
  const grd = document.getElementById("gradeFilter").value;
  const sts = document.getElementById("statusFilter").value;
  const hideDone = document.getElementById("hideDoneChk").checked;

  const filtered = TROPHIES.filter(t => {
    if (stg !== "all" && String(t.stage) !== stg) return false;
    if (grd !== "all" && t.grade !== grd) return false;
    const isDone = !!state.trophies[t.id];
    if (hideDone && isDone) return false;
    if (sts === "done" && !isDone) return false;
    if (sts === "todo" && isDone) return false;
    if (q) {
      const hay = `${t.title} ${t.desc} ${t.tips} ${t.why} ${t.combo} ${t.tags.join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const container = document.getElementById("trophyContainer");
  if (!filtered.length) {
    container.innerHTML = `<div class="info-card"><p style="margin:0;color:var(--text-muted)">No trophies match your current filters.</p></div>`;
    return;
  }

  const renderCard = (t) => {
    const done = !!state.trophies[t.id];
    const blurClass = (state.hideSpoilers && t.hidden && !done) ? "spoiler-blur" : "";
    const tipOpen = !!state.openTips[t.id];
    const tagBadges = t.tags.map(tag => {
      const cls = tag === "Buggy" ? "b-buggy" : "b-tag";
      return `<span class="badge ${cls}">${escapeHtml(tag)}</span>`;
    }).join("");
    return `
      <div class="trophy-card ${done ? "done" : ""}" data-id="${t.id}">
        <div class="trophy-row">
          <input class="chk trophy-chk" type="checkbox" data-id="${t.id}" ${done ? "checked" : ""} />
          <div class="trophy-main">
            <div class="trophy-top">
              <span class="badge b-tag">#${t.optOrder}</span>
              <span class="trophy-title">${escapeHtml(t.title)}</span>
              <span class="badge b-${t.grade}">${t.grade}${(!t.hidden && t.gs) ? ` • ${t.gs}G` : ""}</span>
              ${t.est ? `<span class="badge b-tag">⏱ ${escapeHtml(t.est)}</span>` : ""}
              ${t.hidden ? `<span class="badge b-hidden">Hidden</span>` : ""}
              ${tagBadges}
              <span class="rarity">${t.rarity}</span>
            </div>
            <div class="trophy-desc ${blurClass}" title="${blurClass ? "Click to reveal spoiler" : ""}">${escapeHtml(t.desc)}</div>
            <button class="tip-toggle" data-tip="${t.id}">${tipOpen ? "▾ Hide Walkthrough & Tips" : "▸ Show Walkthrough & Tips"}</button>
            <div class="tip-body ${tipOpen ? "open" : ""} ${blurClass}" title="${blurClass ? "Click to reveal spoiler" : ""}">
              ${t.why ? `<div style="color:var(--amber);margin-bottom:5px;"><strong>Optimal Strategy:</strong> ${escapeHtml(t.why)}</div>` : ""}
              ${escapeHtml(t.tips)}
            </div>
          </div>
        </div>
      </div>
    `;
  };

  if (sortMode === "opt") {
    const sorted = [...filtered].sort((a, b) => a.optOrder - b.optOrder);
    container.innerHTML = `<div class="trophy-list">${sorted.map(renderCard).join("")}</div>`;
    return;
  }

  let html = "";
  for (const sNum of [1, 2, 3, 4, 5]) {
    const group = filtered.filter(t => t.stage === sNum);
    if (!group.length) continue;
    const allStage = TROPHIES.filter(t => t.stage === sNum);
    const doneStage = allStage.filter(t => !!state.trophies[t.id]).length;
    html += `
      <div class="stage-group">
        <div class="stage-header">
          <div>
            <h2>${STAGES[sNum].name}</h2>
            <div class="stage-meta">${STAGES[sNum].desc}</div>
          </div>
          <div class="stage-meta"><strong>${doneStage} / ${allStage.length}</strong> unlocked</div>
        </div>
        <div class="trophy-list">
          ${group.map(renderCard).join("")}
        </div>
      </div>
    `;
  }
  container.innerHTML = html;
}

function formatVal(val, unit) {
  if (unit === "$") return "$" + Number(val).toLocaleString();
  if (unit === "%") return val + "%";
  return Number(val).toLocaleString();
}

function renderPct100() {
  const cats = ["Story & Tasks", "Exploration & Activities", "Discovery"];
  const container = document.getElementById("pctContainer");
  let html = "";
  for (const cat of cats) {
    const items = PCT_STATS.filter(p => p.cat === cat);
    const metCount = items.filter(p => (Number(state.pct[p.id]) || 0) >= p.req100).length;
    html += `
      <div class="stage-group">
        <div class="stage-header">
          <h2>${cat}</h2>
          <div class="stage-meta"><strong>${metCount} / ${items.length}</strong> at 100% target</div>
        </div>
        <div class="pct-grid">
          ${items.map(p => {
            const val = Number(state.pct[p.id]) || 0;
            const met100 = val >= p.req100;
            const pctFill = Math.min(100, Math.round((val / p.req100) * 100));
            const syncLabel = SYNCED_PCT_LABELS[p.id];
            const isManual = state.pctManual && state.pctManual[p.id];
            return `
              <div class="pct-card ${met100 ? "met-100" : ""}">
                <div>
                  <div class="pct-name">${escapeHtml(p.name)}${syncLabel ? `<span class="safe-pill" style="color:var(--cyan);border-color:rgba(0,229,255,0.4);background:rgba(0,229,255,0.1);">${isManual ? "Manual override" : "🔗 " + escapeHtml(syncLabel)}</span>` : ""}</div>
                  <div class="pct-notes">${escapeHtml(p.note)}</div>
                  <div class="pct-targets">
                    <span>Trophy Target: <strong>${escapeHtml(p.trophyReq)}</strong></span>
                    <span>100% Target: <strong>${formatVal(p.req100, p.unit)}</strong></span>
                    <span>In-Game Total: <strong>${formatVal(p.total, p.unit)}</strong></span>
                  </div>
                  <div class="bar-track" style="margin-top:7px;max-width:420px;">
                    <div class="bar-fill ${met100 ? "gold" : ""}" style="width:${pctFill}%"></div>
                  </div>
                </div>
                <div class="pct-controls">
                  ${syncLabel && isManual ? `<button class="mini-btn pct-resync" data-id="${p.id}" title="Re-enable auto-sync from Sub-Checklists & Map">↺ Auto-Sync</button>` : ""}
                  <button class="mini-btn pct-step" data-id="${p.id}" data-delta="${-p.step}">-${p.step >= 1000 ? (p.step/1000)+'k' : p.step}</button>
                  <input class="pct-input" type="number" min="0" max="${p.total}" value="${val}" data-id="${p.id}" />
                  <button class="mini-btn pct-step" data-id="${p.id}" data-delta="${p.step}">+${p.step >= 1000 ? (p.step/1000)+'k' : p.step}</button>
                  <button class="mini-btn done-btn pct-max" data-id="${p.id}" data-val="${p.req100}">${met100 ? "✓ 100%" : "Set Target"}</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }
  container.innerHTML = html;
}

function renderSublists() {
  const container = document.getElementById("sublistsContainer");
  container.innerHTML = SUBLISTS.map(sec => {
    const items = sec.items ? sec.items : sec.groups.flatMap(g => g.items);
    const done = items.filter(i => !!state.sub[i.id]).length;
    const isOpen = !!state.openAcc[sec.id];
    const layer = sec.mapLayer || "";
    let bodyHtml = "";
    if (sec.items) {
      bodyHtml = `<div class="sub-grid">${sec.items.map(i => renderSubItem(i, layer)).join("")}</div>`;
    } else {
      bodyHtml = sec.groups.map(g => {
        const gDone = g.items.filter(i => !!state.sub[i.id]).length;
        return `<div class="gang-title">${escapeHtml(g.gang)} — ${gDone}/${g.items.length}</div>
                <div class="sub-grid">${g.items.map(i => renderSubItem(i, layer)).join("")}</div>`;
      }).join("");
    }
    return `
      <div class="accordion">
        <button class="acc-head" data-acc="${sec.id}">
          <span>${escapeHtml(sec.title)}${layer ? ` <span class="badge b-tag" style="margin-left:6px;color:var(--cyan);">🗺️ Map Synced</span>` : ""}</span>
          <span class="acc-count">${done} / ${items.length} ${isOpen ? "▾" : "▸"}</span>
        </button>
        <div class="acc-body ${isOpen ? "open" : ""}">${bodyHtml}</div>
      </div>
    `;
  }).join("");
}

function renderSubItem(i, layer) {
  const checked = !!state.sub[i.id];
  const targetLayer = i.mapLayer || layer;
  const hasPins = (i.pinIds && i.pinIds.length) || !!i.pinType;
  const firstPid = i.pinIds && i.pinIds.length ? i.pinIds[0] : "";
  const vals = i.valuables || [];
  const valMap = state.subValuables || {};
  const valHtml = vals.length ? `
    <div class="val-chips">
      ${vals.map((v, idx) => {
        const vk = `${i.id}:${idx}`;
        const got = checked || !!valMap[vk];
        return `<button type="button" class="val-chip ${got ? "got" : ""}" data-sub="${i.id}" data-vidx="${idx}">${got ? "✓" : "☐"} ${escapeHtml(v)}</button>`;
      }).join("")}
    </div>` : "";
  let cardBadge = "";
  if (i.pinType) {
    const { visited, total } = getCardPinProgress(i);
    const goal = i.cardGoal || total;
    const met = checked || visited >= goal;
    cardBadge = `<span class="safe-pill" style="${met ? "color:var(--green);border-color:rgba(61,220,151,0.5);background:rgba(61,220,151,0.14);" : "color:var(--cyan);border-color:rgba(0,229,255,0.4);background:rgba(0,229,255,0.1);"}">${visited}/${goal} cards${total ? ` (${total} pins)` : ""}</span>`;
  }
  return `
    <div class="sub-item ${checked ? "checked" : ""}">
      <input type="checkbox" class="sub-chk" data-id="${i.id}" ${checked ? "checked" : ""} />
      <div style="flex:1;min-width:0;">
        <div class="sub-title">${escapeHtml(i.name)}${i.safeCode ? `<span class="safe-pill">🔐 ${escapeHtml(i.safeCode)}</span>` : ""}${cardBadge}</div>
        <div class="sub-meta">${escapeHtml(i.meta)}</div>
        ${valHtml}
      </div>
      ${hasPins && targetLayer ? `<button type="button" class="pin-jump-btn" data-layer="${escapeHtml(targetLayer)}" data-pid="${escapeHtml(firstPid)}" title="Open on Interactive Map">${i.pinType ? "🗺️ Map" : "📍"}</button>` : ""}
    </div>
  `;
}

function renderAll() {
  updateDashboard();
  renderNextUp();
  renderFullMap();
  renderTrophies();
  renderPct100();
  renderSublists();
  const sBtn = document.getElementById("spoilerBtn");
  sBtn.classList.toggle("active", !!state.hideSpoilers);
  sBtn.textContent = state.hideSpoilers ? "🙈 Hide Spoilers: ON" : "👁️ Hide Spoilers: OFF";
}

// Event Delegation
document.addEventListener("click", e => {
  const tabBtn = e.target.closest(".tab-btn");
  if (tabBtn) {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    tabBtn.classList.add("active");
    document.getElementById("view-" + tabBtn.dataset.tab).classList.add("active");
    if (tabBtn.dataset.tab === "map") renderFullMap();
    return;
  }
  const tipBtn = e.target.closest(".tip-toggle");
  if (tipBtn) {
    const id = tipBtn.dataset.tip;
    state.openTips[id] = !state.openTips[id];
    saveState();
    renderTrophies();
    return;
  }
  if (e.target.classList.contains("spoiler-blur")) {
    e.target.classList.toggle("revealed");
    return;
  }
  const accHead = e.target.closest(".acc-head");
  if (accHead) {
    const id = accHead.dataset.acc;
    state.openAcc[id] = !state.openAcc[id];
    saveState();
    renderSublists();
    return;
  }
  const resyncBtn = e.target.closest(".pct-resync");
  if (resyncBtn) {
    const id = resyncBtn.dataset.id;
    if (state.pctManual) delete state.pctManual[id];
    syncPctFromProgress();
    saveState();
    updateDashboard();
    renderPct100();
    return;
  }
  const stepBtn = e.target.closest(".pct-step");
  if (stepBtn) {
    const id = stepBtn.dataset.id;
    const delta = Number(stepBtn.dataset.delta);
    const stat = PCT_STATS.find(p => p.id === id);
    const cur = Number(state.pct[id]) || 0;
    if (!state.pctManual) state.pctManual = {};
    state.pctManual[id] = true;
    state.pct[id] = Math.max(0, Math.min(stat.total, cur + delta));
    saveState();
    updateDashboard();
    renderPct100();
    return;
  }
  const maxBtn = e.target.closest(".pct-max");
  if (maxBtn) {
    const id = maxBtn.dataset.id;
    const target = Number(maxBtn.dataset.val);
    if (!state.pctManual) state.pctManual = {};
    state.pctManual[id] = true;
    state.pct[id] = (Number(state.pct[id]) || 0) >= target ? 0 : target;
    saveState();
    updateDashboard();
    renderPct100();
    return;
  }
  const routeBtn = e.target.closest(".route-mode-btn");
  if (routeBtn) {
    state.routeMode = routeBtn.dataset.mode;
    skipOffset = 0;
    saveState();
    renderNextUp();
    return;
  }
  if (e.target.id === "nextMarkDoneBtn") {
    const id = e.target.dataset.id;
    state.trophies[id] = true;
    const nonPlat = TROPHIES.filter(t => t.id !== "vice-got-a-price");
    if (nonPlat.every(t => !!state.trophies[t.id])) state.trophies["vice-got-a-price"] = true;
    syncPctFromProgress();
    saveState();
    updateDashboard();
    renderNextUp();
    renderTrophies();
    renderPct100();
    showToast("Marked complete! Loaded next fastest trophy.");
    return;
  }
  if (e.target.id === "nextSkipBtn") {
    skipOffset++;
    renderNextUp();
    return;
  }
  const focusTrophyBtn = e.target.closest("[data-focus-trophy]");
  if (focusTrophyBtn) {
    const tid = focusTrophyBtn.dataset.focusTrophy;
    const rem = getOrderedRemaining();
    const pos = rem.findIndex(t => t.id === tid);
    if (pos >= 0) {
      skipOffset = pos;
      renderNextUp();
      document.querySelector(".next-hero")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    return;
  }
  const comboToggle = e.target.closest("[data-combo-toggle]");
  if (comboToggle) {
    const cIdx = Number(comboToggle.dataset.comboToggle);
    openCombos[cIdx] = !openCombos[cIdx];
    renderNextUp();
    return;
  }
  if (e.target.id === "nextResetSkipBtn") {
    skipOffset = 0;
    renderNextUp();
    return;
  }
  const valBtn = e.target.closest(".val-chip");
  if (valBtn) {
    e.preventDefault();
    const subId = valBtn.dataset.sub;
    const vidx = Number(valBtn.dataset.vidx);
    const item = getSubItemById(subId);
    if (!item || !item.valuables) return;
    if (!state.subValuables) state.subValuables = {};
    const vk = `${subId}:${vidx}`;
    // If parent was already checked and user unchecks one valuable, split remaining checked
    if (state.sub[subId] && !state.subValuables[vk]) {
      item.valuables.forEach((_, idx) => { state.subValuables[`${subId}:${idx}`] = idx !== vidx; });
      state.sub[subId] = false;
      syncSubToPins(subId, false);
    } else {
      state.subValuables[vk] = !state.subValuables[vk];
      const allGot = item.valuables.every((_, idx) => !!state.subValuables[`${subId}:${idx}`]);
      state.sub[subId] = allGot;
      syncSubToPins(subId, allGot);
    }
    syncPctFromProgress();
    saveState();
    updateDashboard();
    renderSublists();
    renderPct100();
    renderNextUp();
    renderFullMap();
    return;
  }
  const jumpBtn = e.target.closest(".pin-jump-btn");
  if (jumpBtn) {
    e.preventDefault();
    const layer = jumpBtn.dataset.layer;
    const pid = jumpBtn.dataset.pid;
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === "map"));
    document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === "view-map"));
    if (layer) document.getElementById("fullMapLayer").value = layer;
    document.getElementById("fullMapSearch").value = "";
    document.getElementById("fullMapHideVisited").checked = false;
    renderFullMap(pid ? { focusPinId: pid } : {});
    return;
  }
});

document.addEventListener("change", e => {
  if (e.target.classList.contains("trophy-chk")) {
    state.trophies[e.target.dataset.id] = e.target.checked;
    // Auto-check Platinum if all 54 others are checked
    const nonPlat = TROPHIES.filter(t => t.id !== "vice-got-a-price");
    if (nonPlat.every(t => !!state.trophies[t.id])) {
      state.trophies["vice-got-a-price"] = true;
    }
    syncPctFromProgress();
    saveState();
    updateDashboard();
    renderNextUp();
    renderTrophies();
    renderPct100();
  } else if (e.target.classList.contains("pct-input")) {
    const id = e.target.dataset.id;
    const stat = PCT_STATS.find(p => p.id === id);
    let v = Number(e.target.value) || 0;
    v = Math.max(0, Math.min(stat.total, v));
    if (!state.pctManual) state.pctManual = {};
    state.pctManual[id] = true;
    state.pct[id] = v;
    saveState();
    updateDashboard();
    renderPct100();
  } else if (e.target.classList.contains("sub-chk")) {
    const id = e.target.dataset.id;
    state.sub[id] = e.target.checked;
    const item = getSubItemById(id);
    if (item && item.valuables) {
      if (!state.subValuables) state.subValuables = {};
      item.valuables.forEach((_, idx) => { state.subValuables[`${id}:${idx}`] = e.target.checked; });
    }
    syncSubToPins(id, e.target.checked);
    syncPctFromProgress();
    saveState();
    updateDashboard();
    renderSublists();
    renderPct100();
    renderNextUp();
    renderFullMap();
  }
});

["searchBox", "sortFilter", "stageFilter", "gradeFilter", "statusFilter", "hideDoneChk"].forEach(id => {
  document.getElementById(id).addEventListener("input", renderTrophies);
  document.getElementById(id).addEventListener("change", renderTrophies);
});
["fullMapLayer", "fullMapSearch", "fullMapHideVisited"].forEach(id => {
  document.getElementById(id).addEventListener("input", renderFullMap);
  document.getElementById(id).addEventListener("change", renderFullMap);
});

document.getElementById("spoilerBtn").addEventListener("click", () => {
  state.hideSpoilers = !state.hideSpoilers;
  state.spoilerManual = true;
  saveState();
  renderAll();
});

document.getElementById("expandAllTips").addEventListener("click", () => {
  const anyClosed = TROPHIES.some(t => !state.openTips[t.id]);
  for (const t of TROPHIES) state.openTips[t.id] = anyClosed;
  document.getElementById("expandAllTips").textContent = anyClosed ? "Collapse Tips" : "Expand Tips";
  saveState();
  renderTrophies();
});

document.getElementById("markStory100Btn").addEventListener("click", () => {
  state.pct["story"] = 100;
  saveState();
  updateDashboard();
  renderPct100();
});

document.getElementById("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "gta6-checklist-backup.json";
  a.click();
});

document.getElementById("importBtn").addEventListener("click", () => {
  document.getElementById("importFile").click();
});

document.getElementById("importFile").addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      state = { trophies: {}, pct: {}, sub: {}, visitedPins: {}, hideSpoilers: false, spoilerManual: false, openTips: {}, openAcc: { strangers: true }, ...parsed };
      reconcilePinSubSync();
      saveState();
      renderAll();
    } catch { alert("Invalid JSON backup file."); }
  };
  reader.readAsText(file);
});

document.getElementById("resetBtn").addEventListener("click", () => {
  if (confirm("Reset all GTA 6 checklist progress?")) {
    state = { trophies: {}, pct: {}, sub: {}, visitedPins: {}, hideSpoilers: false, spoilerManual: false, openTips: {}, openAcc: { strangers: true } };
    saveState();
    renderAll();
  }
});

// Apply #s=... from URL hash on load (auto-merge, then immediately clean the address bar)
if (location.hash && location.hash.startsWith("#s=")) {
  try {
    const decoded = decodeSyncToken(location.hash);
    applyDecodedState(decoded, "merge");
    saveState(true);
    history.replaceState(null, "", location.pathname + location.search);
    showToast("Synced progress from link!");
  } catch (e) {}
}

reconcilePinSubSync();
renderAll();
initSyncUI();
ensurePinsLoaded();

