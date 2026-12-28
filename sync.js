// LocalStorage, URL #s= bitmask sync, QR SVG generator & optional GitHub Gist sync
const STORAGE_KEY = "gta6_platinum_checklist_v1";
const GIST_CFG_KEY = "gta6_gist_cfg_v1";
const GIST_FILENAME = "gta6-platinum-checklist-state.json";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!parsed.spoilerManual) parsed.hideSpoilers = false;
      if (!parsed.visitedPins) parsed.visitedPins = {};
      return parsed;
    }
  } catch (e) {}
  return { trophies: {}, pct: {}, sub: {}, visitedPins: {}, hideSpoilers: false, spoilerManual: false, openTips: {}, openAcc: { strangers: true }, updatedAt: 0 };
}
let state = loadState();
let gistCfg = (() => {
  try {
    const raw = localStorage.getItem(GIST_CFG_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return { token: "", gistId: "", autoSync: true, autoPull: true };
})();
let syncTimer = null;

function saveState(skipCloud) {
  state.updatedAt = Date.now();
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  if (!skipCloud && gistCfg.token && gistCfg.gistId && gistCfg.autoSync) {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => pushToGist(true), 1500);
  }
}

function saveGistCfg() {
  try { localStorage.setItem(GIST_CFG_KEY, JSON.stringify(gistCfg)); } catch (e) {}
}

function setSyncBadge(text) {
  const btn = document.getElementById("syncBtn");
  if (btn) btn.textContent = text;
}

function setSyncStatus(msg, cls) {
  const el = document.getElementById("syncStatus");
  if (!el) return;
  el.textContent = msg;
  el.className = "sync-status" + (cls ? " " + cls : "");
}

async function pushToGist(silent) {
  if (!gistCfg.token) {
    if (!silent) setSyncStatus("Enter a GitHub token with 'gist' scope first.", "err");
    return;
  }
  setSyncBadge("☁️ Syncing...");
  if (!silent) setSyncStatus("Pushing progress to private Gist...", "");
  try {
    const headers = {
      "Authorization": "Bearer " + gistCfg.token.trim(),
      "Accept": "application/vnd.github+json",
      "Content-Type": "application/json"
    };
    const payload = {
      description: "GTA VI Platinum & 100% Checklist Progress",
      files: { [GIST_FILENAME]: { content: JSON.stringify(state, null, 2) } }
    };
    let url = "https://api.github.com/gists";
    let method = "POST";
    if (gistCfg.gistId && gistCfg.gistId.trim()) {
      url = `https://api.github.com/gists/${encodeURIComponent(gistCfg.gistId.trim())}`;
      method = "PATCH";
    } else {
      payload.public = false;
    }
    const res = await fetch(url, { method, headers, body: JSON.stringify(payload) });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const data = await res.json();
    if (!gistCfg.gistId && data.id) {
      gistCfg.gistId = data.id;
      document.getElementById("gistId").value = data.id;
      saveGistCfg();
    }
    const time = new Date().toLocaleTimeString();
    setSyncBadge("☁️ Synced");
    setSyncStatus(`Synced to private Gist (${gistCfg.gistId}) at ${time}.`, "ok");
  } catch (err) {
    setSyncBadge("☁️ Sync Error");
    setSyncStatus(`Sync failed: ${err.message}`, "err");
  }
}

async function pullFromGist(onlyIfNewer) {
  if (!gistCfg.token || !gistCfg.gistId) {
    if (!onlyIfNewer) setSyncStatus("Token and Gist ID are required to pull.", "err");
    return;
  }
  if (!onlyIfNewer) setSyncStatus("Pulling progress from Gist...", "");
  try {
    const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistCfg.gistId.trim())}`, {
      headers: {
        "Authorization": "Bearer " + gistCfg.token.trim(),
        "Accept": "application/vnd.github+json"
      }
    });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const data = await res.json();
    const file = data.files && data.files[GIST_FILENAME];
    if (!file || !file.content) throw new Error(`${GIST_FILENAME} not found in Gist`);
    const remote = JSON.parse(file.content);
    if (onlyIfNewer && (remote.updatedAt || 0) <= (state.updatedAt || 0)) {
      setSyncBadge("☁️ Synced");
      return;
    }
    state = { trophies: {}, pct: {}, sub: {}, visitedPins: {}, hideSpoilers: false, spoilerManual: false, openTips: {}, openAcc: { strangers: true }, ...remote };
    reconcilePinSubSync();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    renderAll();
    setSyncBadge("☁️ Synced");
    setSyncStatus(`Pulled progress from Gist at ${new Date().toLocaleTimeString()}.`, "ok");
  } catch (err) {
    setSyncBadge("☁️ Sync Error");
    if (!onlyIfNewer) setSyncStatus(`Pull failed: ${err.message}`, "err");
  }
}

// Compute sub-checklist total & done

function toB64Url(u8) {
  let end = u8.length;
  while (end > 0 && u8[end - 1] === 0) end--;
  if (!end) return "";
  let bin = "";
  for (let i = 0; i < end; i++) bin += String.fromCharCode(u8[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromB64Url(str, len) {
  const out = new Uint8Array(len);
  if (!str) return out;
  const pad = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const bin = atob(pad);
  for (let i = 0; i < bin.length && i < len; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function encodeSyncToken() {
  const tBytes = new Uint8Array(Math.ceil(TROPHIES.length / 8));
  TROPHIES.forEach((t, i) => { if (state.trophies[t.id]) tBytes[i >> 3] |= (1 << (i & 7)); });
  const subFlat = getSubItemsFlat();
  const sBytes = new Uint8Array(Math.ceil(subFlat.length / 8));
  subFlat.forEach((item, i) => { if (state.sub[item.id]) sBytes[i >> 3] |= (1 << (i & 7)); });
  const pctParts = [];
  PCT_STATS.forEach((p, idx) => {
    const v = Number(state.pct[p.id]) || 0;
    if (v <= 0) return;
    const isDerived = typeof SYNCED_PCT_LABELS !== "undefined" && SYNCED_PCT_LABELS[p.id] && !(state.pctManual && state.pctManual[p.id]);
    if (isDerived) return;
    pctParts.push(`${idx.toString(36)}-${v.toString(36)}`);
  });
  const tail = pctParts.length ? `.${pctParts.join(",")}` : "";
  return `2.${toB64Url(tBytes)}.${toB64Url(sBytes)}${tail}`;
}

function decodeSyncToken(raw) {
  let str = String(raw || "").trim();
  const hashIdx = str.indexOf("#s=");
  if (hashIdx >= 0) str = str.slice(hashIdx + 3);
  else if (str.startsWith("s=")) str = str.slice(2);
  const parts = str.split(".");
  if (parts.length < 3 || (parts[0] !== "1" && parts[0] !== "2")) throw new Error("Invalid sync link or code");
  const isV2 = parts[0] === "2";
  const fromHex = (hex, len) => {
    const out = new Uint8Array(len);
    const clean = hex === "0" ? "" : hex;
    for (let i = 0; i < clean.length && (i >> 1) < len; i += 2) {
      out[i >> 1] = parseInt(clean.slice(i, i + 2).padEnd(2, "0"), 16) || 0;
    }
    return out;
  };
  const tLen = Math.ceil(TROPHIES.length / 8);
  const sLen = Math.ceil(getSubItemsFlat().length / 8);
  const tBytes = isV2 ? fromB64Url(parts[1], tLen) : fromHex(parts[1], tLen);
  const trophies = {};
  TROPHIES.forEach((t, i) => { if ((tBytes[i >> 3] >> (i & 7)) & 1) trophies[t.id] = true; });
  const subFlat = getSubItemsFlat();
  const sBytes = isV2 ? fromB64Url(parts[2], sLen) : fromHex(parts[2], sLen);
  const sub = {};
  subFlat.forEach((item, i) => { if ((sBytes[i >> 3] >> (i & 7)) & 1) sub[item.id] = true; });
  const pct = {};
  if (parts[3]) {
    for (const pair of parts[3].split(",")) {
      if (!pair) continue;
      const [idx36, val36] = pair.split("-");
      const idx = parseInt(idx36, 36);
      const val = parseInt(val36, 36);
      if (PCT_STATS[idx] && !Number.isNaN(val)) pct[PCT_STATS[idx].id] = Math.min(PCT_STATS[idx].total, Math.max(0, val));
    }
  }
  return { trophies, sub, pct };
}

function applyDecodedState(decoded, mode) {
  if (mode === "replace") {
    state.trophies = { ...decoded.trophies };
    state.sub = { ...decoded.sub };
    state.pct = { ...decoded.pct };
  } else {
    for (const k of Object.keys(decoded.trophies)) if (decoded.trophies[k]) state.trophies[k] = true;
    for (const k of Object.keys(decoded.sub)) if (decoded.sub[k]) state.sub[k] = true;
    for (const k of Object.keys(decoded.pct)) state.pct[k] = Math.max(Number(state.pct[k]) || 0, Number(decoded.pct[k]) || 0);
  }
  const nonPlat = TROPHIES.filter(t => t.id !== "vice-got-a-price");
  if (nonPlat.every(t => !!state.trophies[t.id])) state.trophies["vice-got-a-price"] = true;
  reconcilePinSubSync();
}

function getSyncUrl() {
  const token = encodeSyncToken();
  const base = location.href.split("#")[0];
  return `${base}#s=${token}`;
}

function syncUrlHash() {
  try {
    const token = encodeSyncToken();
    history.replaceState(null, "", `#s=${token}`);
  } catch (e) {}
}

// Verified Pure-JS QR Code SVG Generator (ISO/IEC 18004 Byte Mode, ECC L, Versions 1-15)
function makeQR(text) {
  const data = new TextEncoder().encode(text);
  const SPECS = [
    null,
    [1,19,7,1],[2,34,10,1],[3,55,15,1],[4,80,20,1],[5,108,26,1],
    [6,136,18,2],[7,156,20,2],[8,194,24,2],[9,232,30,2],[10,274,18,4],
    [11,324,20,4],[12,370,24,4],[13,428,26,4],[14,461,30,4],[15,523,22,6]
  ];
  const ALIGN = [
    null,[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],
    [6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70]
  ];
  let spec = null;
  for (let v = 1; v < SPECS.length; v++) {
    const hdrBits = 4 + (v >= 10 ? 16 : 8);
    if (hdrBits + data.length * 8 <= SPECS[v][1] * 8) { spec = SPECS[v]; break; }
  }
  if (!spec) return null;
  const [ver, dataCap, ecPerBlock, numBlocks] = spec;
  const size = ver * 4 + 17;
  const bits = [];
  const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
  pushBits(0b0100, 4);
  pushBits(data.length, ver >= 10 ? 16 : 8);
  for (const b of data) pushBits(b, 8);
  pushBits(0, Math.min(4, dataCap * 8 - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);
  const dataBytes = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
    dataBytes.push(byte);
  }
  const pads = [0xEC, 0x11];
  for (let p = 0; dataBytes.length < dataCap; p++) dataBytes.push(pads[p % 2]);
  const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11D; }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  const gfMul = (a, b) => (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]];
  const rsCompute = (msg, ecLen) => {
    let poly = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j++) { next[j] ^= poly[j]; next[j + 1] ^= gfMul(poly[j], EXP[i]); }
      poly = next;
    }
    const res = new Uint8Array(ecLen);
    for (const b of msg) {
      const factor = b ^ res[0];
      res.copyWithin(0, 1);
      res[ecLen - 1] = 0;
      for (let j = 0; j < ecLen; j++) res[j] ^= gfMul(poly[j + 1], factor);
    }
    return Array.from(res);
  };
  const shortLen = Math.floor(dataCap / numBlocks), numLong = dataCap % numBlocks;
  const blocks = [], ecs = [];
  let offset = 0;
  for (let b = 0; b < numBlocks; b++) {
    const len = shortLen + (b >= numBlocks - numLong ? 1 : 0);
    const blk = dataBytes.slice(offset, offset + len);
    offset += len;
    blocks.push(blk);
    ecs.push(rsCompute(blk, ecPerBlock));
  }
  const codewords = [];
  const maxBlkLen = shortLen + (numLong > 0 ? 1 : 0);
  for (let i = 0; i < maxBlkLen; i++) for (const blk of blocks) if (i < blk.length) codewords.push(blk[i]);
  for (let i = 0; i < ecPerBlock; i++) for (const ec of ecs) codewords.push(ec[i]);
  const mod = Array.from({ length: size }, () => new Int8Array(size));
  const isFunc = Array.from({ length: size }, () => new Uint8Array(size));
  const setFunc = (r, c, dark) => {
    if (r >= 0 && r < size && c >= 0 && c < size) { mod[r][c] = dark ? 2 : 1; isFunc[r][c] = 1; }
  };
  const drawFinder = (r, c) => {
    for (let dy = -1; dy <= 7; dy++) for (let dx = -1; dx <= 7; dx++) {
      const rr = r + dy, cc = c + dx;
      if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
      const dist = Math.max(Math.abs(dy - 3), Math.abs(dx - 3));
      setFunc(rr, cc, dist !== 2 && dist !== 4);
    }
  };
  drawFinder(0, 0); drawFinder(0, size - 7); drawFinder(size - 7, 0);
  for (let i = 8; i < size - 8; i++) { setFunc(6, i, i % 2 === 0); setFunc(i, 6, i % 2 === 0); }
  setFunc(size - 8, 8, true);
  const pos = ALIGN[ver];
  for (let i = 0; i < pos.length; i++) for (let j = 0; j < pos.length; j++) {
    if ((i === 0 && j === 0) || (i === 0 && j === pos.length - 1) || (i === pos.length - 1 && j === 0)) continue;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
      setFunc(pos[i] + dy, pos[j] + dx, Math.max(Math.abs(dy), Math.abs(dx)) !== 1);
    }
  }
  for (let i = 0; i <= 8; i++) if (i !== 6) { isFunc[8][i] = 1; isFunc[i][8] = 1; }
  for (let i = 0; i < 8; i++) isFunc[8][size - 1 - i] = 1;
  for (let i = 0; i < 7; i++) isFunc[size - 1 - i][8] = 1;
  if (ver >= 7) {
    let rem = ver;
    for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25);
    const vBits = (ver << 12) | rem;
    for (let i = 0; i < 18; i++) {
      const dark = ((vBits >> i) & 1) === 1;
      const a = size - 11 + (i % 3), b = Math.floor(i / 3);
      setFunc(a, b, dark); setFunc(b, a, dark);
    }
  }
  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) {
      const c = right - j, upward = ((right + 1) & 2) === 0, r = upward ? size - 1 - vert : vert;
      if (!isFunc[r][c]) {
        let dark = false;
        if (bitIdx < totalBits) { dark = ((codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1) === 1; bitIdx++; }
        mod[r][c] = dark ? 2 : 1;
      }
    }
  }
  const MASKS = [
    (r,c)=>(r+c)%2===0, (r,c)=>r%2===0, (r,c)=>c%3===0, (r,c)=>(r+c)%3===0,
    (r,c)=>(Math.floor(r/2)+Math.floor(c/3))%2===0, (r,c)=>((r*c)%2)+((r*c)%3)===0,
    (r,c)=>(((r*c)%2)+((r*c)%3))%2===0, (r,c)=>(((r+c)%2)+((r*c)%3))%2===0
  ];
  const drawFormat = (grid, mask) => {
    const fmtData = (1 << 3) | mask;
    let rem = fmtData;
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    const bits15 = ((fmtData << 10) | rem) ^ 0x5412;
    const bit = (i) => ((bits15 >> i) & 1) ? 2 : 1;
    for (let i = 0; i <= 5; i++) grid[8][i] = bit(14 - i);
    grid[8][7] = bit(8); grid[8][8] = bit(7); grid[7][8] = bit(6);
    for (let i = 0; i <= 5; i++) grid[5 - i][8] = bit(5 - i);
    for (let i = 0; i < 7; i++) grid[size - 1 - i][8] = bit(14 - i);
    for (let i = 0; i < 8; i++) grid[8][size - 8 + i] = bit(7 - i);
  };
  const penalty = (grid) => {
    let p = 0;
    for (let r = 0; r < size; r++) {
      let rc = 0, rv = 0;
      for (let c = 0; c < size; c++) { if (grid[r][c] === rv) { rc++; if (rc === 5) p += 3; else if (rc > 5) p++; } else { rv = grid[r][c]; rc = 1; } }
    }
    for (let c = 0; c < size; c++) {
      let rc = 0, rv = 0;
      for (let r = 0; r < size; r++) { if (grid[r][c] === rv) { rc++; if (rc === 5) p += 3; else if (rc > 5) p++; } else { rv = grid[r][c]; rc = 1; } }
    }
    return p;
  };
  let best = null, bestPen = Infinity;
  for (let m = 0; m < 8; m++) {
    const g = mod.map((row, r) => row.map((v, c) => (!isFunc[r][c] && MASKS[m](r, c)) ? (v === 2 ? 1 : 2) : v));
    drawFormat(g, m);
    const pen = penalty(g);
    if (pen < bestPen) { bestPen = pen; best = g; }
  }
  return best.map(row => row.map(v => v === 2));
}

function qrToSvg(text) {
  const qr = makeQR(text);
  if (!qr) return `<div style="color:#111;padding:12px;font-size:12px;">Sync link ready — use Copy Sync Link</div>`;
  const n = qr.length;
  let paths = "";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (qr[r][c]) paths += `M${c},${r}h1v1h-1z`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" width="180" height="180" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#fff"/><path d="${paths}" fill="#0b0a14"/></svg>`;
}


// Quick Sync + Gist Sync Modal Wiring
function setQuickStatus(msg, cls) {
  const el = document.getElementById("quickSyncStatus");
  if (!el) return;
  el.textContent = msg;
  el.className = "sync-status" + (cls ? " " + cls : "");
}

function refreshQuickSyncUI() {
  const url = getSyncUrl();
  const code = encodeSyncToken();
  document.getElementById("qrWrap").innerHTML = qrToSvg(url);
  const preview = document.getElementById("shortCodePreview");
  if (preview) preview.textContent = code;
  setQuickStatus("", "");
}

function openSyncModal() {
  refreshQuickSyncUI();
  document.getElementById("pasteSyncInput").value = "";
  document.getElementById("gistToken").value = gistCfg.token || "";
  document.getElementById("gistId").value = gistCfg.gistId || "";
  document.getElementById("gistAutoSync").checked = gistCfg.autoSync !== false;
  document.getElementById("gistAutoPull").checked = gistCfg.autoPull !== false;
  document.getElementById("syncModal").classList.add("open");
}
function readSyncInputs() {
  gistCfg.token = document.getElementById("gistToken").value.trim();
  gistCfg.gistId = document.getElementById("gistId").value.trim();
  gistCfg.autoSync = document.getElementById("gistAutoSync").checked;
  gistCfg.autoPull = document.getElementById("gistAutoPull").checked;
  saveGistCfg();
}
function initSyncUI() {
  document.getElementById("syncBtn").addEventListener("click", openSyncModal);
  document.getElementById("closeSyncModal").addEventListener("click", () => {
    document.getElementById("syncModal").classList.remove("open");
  });
  document.getElementById("syncModal").addEventListener("click", e => {
    if (e.target.id === "syncModal") document.getElementById("syncModal").classList.remove("open");
  });
  document.getElementById("copySyncCodeBtn").addEventListener("click", async () => {
    const code = encodeSyncToken();
    try {
      await navigator.clipboard.writeText(code);
      setQuickStatus(`Copied compact code (${code.length} chars)! Paste it on your other device.`, "ok");
    } catch {
      prompt("Copy this Sync Code:", code);
    }
  });
  document.getElementById("copySyncLinkBtn").addEventListener("click", async () => {
    const url = getSyncUrl();
    try {
      await navigator.clipboard.writeText(url);
      setQuickStatus("Copied Sync Link! Open it on your phone or another browser.", "ok");
    } catch {
      prompt("Copy this Sync Link:", url);
    }
  });
  document.getElementById("shareSyncBtn").addEventListener("click", async () => {
    const url = getSyncUrl();
    if (navigator.share) {
      try { await navigator.share({ title: "GTA VI Checklist Progress", url }); return; } catch {}
    }
    try {
      await navigator.clipboard.writeText(url);
      setQuickStatus("Share sheet unavailable here — Sync Link copied to clipboard!", "ok");
    } catch { prompt("Copy this Sync Link:", url); }
  });
  document.getElementById("mergeSyncBtn").addEventListener("click", () => {
    try {
      const decoded = decodeSyncToken(document.getElementById("pasteSyncInput").value);
      applyDecodedState(decoded, "merge");
      saveState();
      renderAll();
      refreshQuickSyncUI();
      setQuickStatus("Merged progress! All trophies from both devices are kept.", "ok");
    } catch (err) { setQuickStatus(err.message, "err"); }
  });
  document.getElementById("replaceSyncBtn").addEventListener("click", () => {
    try {
      const decoded = decodeSyncToken(document.getElementById("pasteSyncInput").value);
      applyDecodedState(decoded, "replace");
      saveState();
      renderAll();
      refreshQuickSyncUI();
      setQuickStatus("Replaced local progress with pasted link.", "ok");
    } catch (err) { setQuickStatus(err.message, "err"); }
  });
  document.getElementById("saveSyncCfgBtn").addEventListener("click", () => {
    readSyncInputs();
    setSyncStatus("Gist settings saved locally in this browser.", "ok");
  });
  document.getElementById("pushGistBtn").addEventListener("click", () => {
    readSyncInputs();
    pushToGist(false);
  });
  document.getElementById("pullGistBtn").addEventListener("click", () => {
    readSyncInputs();
    pullFromGist(false);
  });
  document.getElementById("clearSyncCfgBtn").addEventListener("click", () => {
    gistCfg = { token: "", gistId: "", autoSync: true, autoPull: true };
    saveGistCfg();
    openSyncModal();
    setSyncStatus("Cleared token and Gist ID from this browser.", "");
  });
  if (gistCfg.token && gistCfg.gistId && gistCfg.autoPull !== false) {
    pullFromGist(true);
  }
}
