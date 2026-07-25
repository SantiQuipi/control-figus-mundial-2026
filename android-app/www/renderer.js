/** @typedef {Record<string, number>} CountMap — cantidad por figurita (0 = no tenés; 1 = álbum; 2+ incluye repetidas). */

const SHEET_VIEW_STORAGE_KEY = "figus-sheet-view-filter-v1";
const MAX_STICKER_COUNT = 99;

/** @type {"all" | "faltantes" | "repetidas"} */
let sheetViewFilter = "all";

const FIFA_TO_ISO2 = {
  MEX: "MX",
  RSA: "ZA",
  KOR: "KR",
  CZE: "CZ",
  CAN: "CA",
  BIH: "BA",
  QAT: "QA",
  SUI: "CH",
  BRA: "BR",
  MAR: "MA",
  HAI: "HT",
  SCO: "GB",
  USA: "US",
  PAR: "PY",
  AUS: "AU",
  TUR: "TR",
  GER: "DE",
  CUW: "CW",
  CIV: "CI",
  ECU: "EC",
  NED: "NL",
  JPN: "JP",
  SWE: "SE",
  TUN: "TN",
  BEL: "BE",
  EGY: "EG",
  IRN: "IR",
  NZL: "NZ",
  ESP: "ES",
  CPV: "CV",
  KSA: "SA",
  URU: "UY",
  FRA: "FR",
  SEN: "SN",
  IRQ: "IQ",
  NOR: "NO",
  ARG: "AR",
  ALG: "DZ",
  AUT: "AT",
  JOR: "JO",
  POR: "PT",
  COD: "CD",
  UZB: "UZ",
  COL: "CO",
  ENG: "GB",
  CRO: "HR",
  GHA: "GH",
  PAN: "PA",
};

/** Carpeta de escudos (minúsculas, junto a index.html). */
const LOGO_FOLDER = "selecciones";

/** Misma carpeta que index.html (raíz del proyecto), no dentro de /selecciones. */
const FWC_LOGO_SRC = "fifa.png";
const CC_LOGO_SRC = "coca.jpg";

/**
 * Archivo PNG por código FIFA (solo los que ya existen en /selecciones).
 * Nombres de archivo en /selecciones (ej. costa_de_marfil.png, cabo_verde.png, congo.png para COD).
 */
const LOGO_FILE_BY_FIFA = {
  MEX: "mexico.png",
  RSA: "sudafrica.png",
  KOR: "coreadelsur.png",
  CZE: "republicacheca.png",
  CAN: "canada.png",
  BIH: "bosnia.png",
  QAT: "qatar.png",
  SUI: "suiza.png",
  BRA: "brasil.png",
  MAR: "marruecos.png",
  HAI: "haiti.png",
  SCO: "escocia.png",
  USA: "usa.png",
  PAR: "paraguay.png",
  AUS: "australia.png",
  TUR: "turquia.png",
  GER: "alemania.png",
  CUW: "curazao.png",
  CIV: "costa_de_marfil.png",
  ECU: "ecuador.png",
  NED: "paisesbajos.png",
  JPN: "japon.png",
  SWE: "suecia.png",
  TUN: "tunez.png",
  BEL: "belgica.png",
  EGY: "egipto.png",
  IRN: "iran.png",
  NZL: "nuevazelanda.png",
  ESP: "espana.png",
  CPV: "cabo_verde.png",
  KSA: "arabiasaudita.png",
  URU: "uruguay.png",
  FRA: "francia.png",
  SEN: "senegal.png",
  IRQ: "irak.png",
  NOR: "noruega.png",
  ARG: "argentina.png",
  ALG: "argelia.png",
  AUT: "austria.png",
  JOR: "jordania.png",
  POR: "portugal.png",
  COD: "congo.png",
  UZB: "uzbekistan.png",
  COL: "colombia.png",
  ENG: "inglaterra.png",
  CRO: "croacia.png",
  GHA: "ghana.png",
  PAN: "panama.png",
};

/** Degradados inspirados en camiseta / escudo (aprox.). `text` = color del código FIFA en la fila. */
const TEAM_KIT = {
  MEX: { from: "#006847", to: "#CE1126", text: "#ffffff" },
  RSA: { from: "#007A4D", to: "#E03C31", text: "#ffffff" },
  KOR: { from: "#C60C30", to: "#003478", text: "#ffffff" },
  CZE: { from: "#D7141A", to: "#11457e", text: "#ffffff" },
  CAN: { from: "#D80621", to: "#000000", text: "#ffffff" },
  BIH: { from: "#002395", to: "#FFCE00", text: "#0a0a0a" },
  QAT: { from: "#8A1538", to: "#4a0a1f", text: "#ffffff" },
  SUI: { from: "#DA291C", to: "#ffffff", text: "#1a1a1a" },
  BRA: { from: "#009C3B", to: "#FEDF00", text: "#0a1a0a" },
  MAR: { from: "#C1272D", to: "#006233", text: "#ffffff" },
  HAI: { from: "#00209F", to: "#D21034", text: "#ffffff" },
  SCO: { from: "#003087", to: "#005eb8", text: "#ffffff" },
  USA: { from: "#B22234", to: "#3C3B6E", text: "#ffffff" },
  PAR: { from: "#D52B1E", to: "#0038A8", text: "#ffffff" },
  AUS: { from: "#FCD116", to: "#00843D", text: "#0a0a0a" },
  TUR: { from: "#E30A17", to: "#7a0008", text: "#ffffff" },
  GER: { from: "#000000", to: "#DD0000", text: "#ffffff" },
  CUW: { from: "#002868", to: "#FECB00", text: "#ffffff" },
  CIV: { from: "#F77F00", to: "#009E60", text: "#ffffff" },
  ECU: { from: "#FFD100", to: "#034EA2", text: "#0a0a0a" },
  NED: { from: "#FF5900", to: "#21468B", text: "#ffffff" },
  JPN: { from: "#000080", to: "#BC002D", text: "#ffffff" },
  SWE: { from: "#FFCD00", to: "#006AA7", text: "#0a0a0a" },
  TUN: { from: "#E70013", to: "#ffffff", text: "#1a1a1a" },
  BEL: { from: "#000000", to: "#FDDA24", text: "#ffffff" },
  EGY: { from: "#CE1126", to: "#1a1a1a", text: "#ffffff" },
  IRN: { from: "#239F40", to: "#0d3d1a", text: "#ffffff" },
  NZL: { from: "#000000", to: "#3d3d3d", text: "#ffffff" },
  ESP: { from: "#AA151B", to: "#F1BF00", text: "#0a0a0a" },
  CPV: { from: "#003893", to: "#CF2027", text: "#ffffff" },
  KSA: { from: "#006C35", to: "#0a3d1f", text: "#ffffff" },
  URU: { from: "#5CB8FF", to: "#1a1a1a", text: "#ffffff" },
  FRA: { from: "#002395", to: "#ED2939", text: "#ffffff" },
  SEN: { from: "#00853F", to: "#E31B23", text: "#ffffff" },
  IRQ: { from: "#007A3D", to: "#111111", text: "#ffffff" },
  NOR: { from: "#EF2B2D", to: "#002868", text: "#ffffff" },
  ARG: { from: "#43A1D5", to: "#75AADB", text: "#0a1a2a" },
  ALG: { from: "#006233", to: "#D21034", text: "#ffffff" },
  AUT: { from: "#ED2939", to: "#ffffff", text: "#1a1a1a" },
  JOR: { from: "#000000", to: "#CE1126", text: "#ffffff" },
  POR: { from: "#006847", to: "#FF0000", text: "#ffffff" },
  COD: { from: "#007FFF", to: "#F7D618", text: "#0a0a0a" },
  UZB: { from: "#0099B5", to: "#1EB53A", text: "#ffffff" },
  COL: { from: "#FCD116", to: "#003893", text: "#0a0a0a" },
  ENG: { from: "#ffffff", to: "#CE1124", text: "#1a1a1a" },
  CRO: { from: "#171796", to: "#FF0000", text: "#ffffff" },
  GHA: { from: "#006B3F", to: "#FCD116", text: "#0a0a0a" },
  PAN: { from: "#DA121A", to: "#003893", text: "#ffffff" },
};

function kitTextShadow(textHex) {
  if (!textHex) return "0 2px 8px rgba(0,0,0,0.45)";
  const dark = textHex.toLowerCase() === "#0a0a0a" || textHex.toLowerCase() === "#1a1a1a" || textHex.toLowerCase() === "#0a1a0a" || textHex.toLowerCase() === "#0a1a2a";
  return dark ? "0 1px 2px rgba(255,255,255,0.35)" : "0 2px 8px rgba(0,0,0,0.45)";
}

function applyTeamKitToLabel(labelEl, fifaCode) {
  const kit = TEAM_KIT[fifaCode];
  if (!kit) return;
  labelEl.style.backgroundImage = `linear-gradient(135deg, ${kit.from}, ${kit.to})`;
  labelEl.style.color = kit.text;
  labelEl.style.textShadow = kitTextShadow(kit.text);
  labelEl.style.borderColor = "rgba(255,255,255,0.22)";
}

const FWC_LABEL_KIT = { from: "#0a1628", to: "#c9a227", text: "#ffffff" };

function applyFwcLabelStyle(labelEl) {
  labelEl.style.backgroundImage = `linear-gradient(135deg, ${FWC_LABEL_KIT.from}, ${FWC_LABEL_KIT.to})`;
  labelEl.style.color = FWC_LABEL_KIT.text;
  labelEl.style.textShadow = "0 2px 10px rgba(0,0,0,0.5)";
  labelEl.style.borderColor = "rgba(255,255,255,0.25)";
}

/** Misma idea que `.cc-block .team-id` en app.css (promo Coca-Cola). */
function applyCcLabelStyle(labelEl) {
  labelEl.style.backgroundImage = "linear-gradient(135deg, #ff2d4a 0%, #b00010 100%)";
  labelEl.style.color = "#ffffff";
  labelEl.style.textShadow = "0 2px 6px rgba(0, 0, 0, 0.4)";
  labelEl.style.borderColor = "rgba(255, 255, 255, 0.22)";
}

const TEAMS_20 = [
  "MEX",
  "RSA",
  "KOR",
  "CZE",
  "CAN",
  "BIH",
  "QAT",
  "SUI",
  "BRA",
  "MAR",
  "HAI",
  "SCO",
  "USA",
  "PAR",
  "AUS",
  "TUR",
  "GER",
  "CUW",
  "CIV",
  "ECU",
  "NED",
  "JPN",
  "SWE",
  "TUN",
  "BEL",
  "EGY",
  "IRN",
  "NZL",
  "ESP",
  "CPV",
  "KSA",
  "URU",
  "FRA",
  "SEN",
  "IRQ",
  "NOR",
  "ARG",
  "ALG",
  "AUT",
  "JOR",
  "POR",
  "COD",
  "UZB",
  "COL",
  "ENG",
  "CRO",
  "GHA",
  "PAN",
];

/**
 * @param {string} id
 * @returns {{ kind: "team"; fifa: string } | { kind: "fwc" } | { kind: "cc" } | { kind: "plain" }}
 */
function parseStickerIdentityForRepeat(id) {
  const s = String(id || "");
  if (s === "00") return { kind: "fwc" };
  if (/^FWC\d+$/i.test(s)) return { kind: "fwc" };
  if (/^CC\d+$/.test(s)) return { kind: "cc" };
  const m = s.match(/^([A-Z]{3})(\d+)$/);
  if (m && TEAMS_20.includes(m[1])) return { kind: "team", fifa: m[1] };
  return { kind: "plain" };
}

/** Texto de la fila de repetidas (sin “2 copias” cuando hay 1 repetida). */
function formatRepeatRowDetailText(r) {
  if (r.extras === 1) return `${r.id} — 1 repetida`;
  return `${r.id} — ${r.extras} repetidas (${r.c} copias en total)`;
}

/** Cuántas selecciones van bajo cada etiqueta GRUPO A, B, … (orden = TEAMS_20). */
const TEAMS_PER_GROUP_LABEL = 4;

/** Nombre en español junto al código FIFA en cada fila (incl. CC). */
const FIFA_COUNTRY_NAME_ES = {
  MEX: "México",
  RSA: "Sudáfrica",
  KOR: "Corea del Sur",
  CZE: "República Checa",
  CAN: "Canadá",
  BIH: "Bosnia y Herzegovina",
  QAT: "Catar",
  SUI: "Suiza",
  BRA: "Brasil",
  MAR: "Marruecos",
  HAI: "Haití",
  SCO: "Escocia",
  USA: "Estados Unidos",
  PAR: "Paraguay",
  AUS: "Australia",
  TUR: "Turquía",
  GER: "Alemania",
  CUW: "Curazao",
  CIV: "Costa de Marfil",
  ECU: "Ecuador",
  NED: "Países Bajos",
  JPN: "Japón",
  SWE: "Suecia",
  TUN: "Túnez",
  BEL: "Bélgica",
  EGY: "Egipto",
  IRN: "Irán",
  NZL: "Nueva Zelanda",
  ESP: "España",
  CPV: "Cabo Verde",
  KSA: "Arabia Saudita",
  URU: "Uruguay",
  FRA: "Francia",
  SEN: "Senegal",
  IRQ: "Irak",
  NOR: "Noruega",
  ARG: "Argentina",
  ALG: "Argelia",
  AUT: "Austria",
  JOR: "Jordania",
  POR: "Portugal",
  COD: "Rep. Dem. del Congo",
  UZB: "Uzbekistán",
  COL: "Colombia",
  ENG: "Inglaterra",
  CRO: "Croacia",
  GHA: "Ghana",
  PAN: "Panamá",
  CC: "Coca-Cola",
};

function flagEmoji(fifaCode) {
  const iso = FIFA_TO_ISO2[fifaCode];
  if (!iso || iso.length !== 2) return "🏷️";
  const A = 0x1f1e6;
  const up = iso.toUpperCase();
  const cp = (c) => A + (c.charCodeAt(0) - 65);
  try {
    return String.fromCodePoint(cp(up[0]), cp(up[1]));
  } catch {
    return "🏷️";
  }
}

/**
 * @param {HTMLElement} container
 * @param {{ fifaCode?: string, emoji?: string, logoSrc?: string | null, logoFile?: string | null, logoClass?: string, flagClass?: string }} opts
 */
function appendTeamFlag(container, opts) {
  const span = document.createElement("span");
  span.className = "team-flag" + (opts.flagClass ? " " + opts.flagClass : "");
  span.setAttribute("aria-hidden", "true");

  const emoji =
    opts.emoji != null
      ? opts.emoji
      : opts.fifaCode
        ? flagEmoji(opts.fifaCode)
        : "🏷️";

  let imgUrl = null;
  if (opts.logoSrc != null && String(opts.logoSrc).trim() !== "") {
    imgUrl = String(opts.logoSrc).trim();
  } else {
    const file =
      opts.logoFile !== undefined ? opts.logoFile : opts.fifaCode ? LOGO_FILE_BY_FIFA[opts.fifaCode] : null;
    if (file) imgUrl = `${LOGO_FOLDER}/${file}`;
  }

  if (imgUrl) {
    const img = document.createElement("img");
    img.className = "team-logo-img" + (opts.logoClass ? " " + opts.logoClass : "");
    img.src = imgUrl;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => {
      img.remove();
      if (!span.textContent) span.textContent = emoji;
    });
    span.appendChild(img);
  } else {
    span.textContent = emoji;
  }

  container.appendChild(span);
}

const CC_MAX = 14;

/** Set base del álbum Panini 2026: 9 intro (00 + FWC1–8) + 11 museo (FWC9–19) + 48×20 = 980. */
function baseStickerIds() {
  const ids = [];
  ids.push("00");
  for (let n = 1; n <= 19; n += 1) ids.push(`FWC${n}`);
  for (const code of TEAMS_20) {
    for (let n = 1; n <= 20; n += 1) ids.push(`${code}${n}`);
  }
  return ids;
}

/** Coca-Cola: CC1..CC14 (promo, huecos en el álbum aparte de las 980 base). */
function ccStickerIds() {
  const ids = [];
  for (let n = 1; n <= CC_MAX; n += 1) ids.push(`CC${n}`);
  return ids;
}

function allStickerIds() {
  return baseStickerIds().concat(ccStickerIds());
}

const BASE_IDS = baseStickerIds();
const CC_IDS = ccStickerIds();
const ALLOWED_IDS = new Set(allStickerIds());
const TOTAL_BASE = BASE_IDS.length;
const TOTAL_CC = CC_IDS.length;
const TOTAL_WITH_CC = TOTAL_BASE + TOTAL_CC;

function stripDiacriticsLower(s) {
  return String(s || "")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ß/g, "ss")
    .toLowerCase();
}

/** @returns {Set<string>} */
function getMatchingStickerIds(rawQuery) {
  const qRaw = String(rawQuery || "").trim();
  if (!qRaw) return new Set();

  const collapsed = qRaw.replace(/\s+/g, "").toUpperCase();
  const ascii = stripDiacriticsLower(qRaw.replace(/\s+/g, " "));
  /** @type {Set<string>} */
  const matches = new Set();

  const addIfAllowed = (id) => {
    if (ALLOWED_IDS.has(id)) matches.add(id);
  };

  if (ascii.length >= 2) {
    for (const code of TEAMS_20) {
      const name = stripDiacriticsLower(FIFA_COUNTRY_NAME_ES[code] || "");
      if (name.includes(ascii)) {
        for (let n = 1; n <= 20; n += 1) addIfAllowed(`${code}${n}`);
      }
    }
    const ccName = stripDiacriticsLower(FIFA_COUNTRY_NAME_ES.CC || "coca cola");
    if (ccName.includes(ascii) || ascii.includes("coca") || ascii === "cc") {
      for (let n = 1; n <= CC_MAX; n += 1) addIfAllowed(`CC${n}`);
    }
  }

  if (/^[0-9]+$/.test(collapsed)) {
    const n = parseInt(collapsed, 10);
    if (collapsed === "00" || n === 0) addIfAllowed("00");
    if (Number.isFinite(n) && n > 0) {
      if (n <= 19) addIfAllowed(`FWC${n}`);
      for (const code of TEAMS_20) {
        if (n <= 20) addIfAllowed(`${code}${n}`);
      }
      if (n <= CC_MAX) addIfAllowed(`CC${n}`);
    }
  }

  for (const id of allStickerIds()) {
    if (id.toUpperCase().startsWith(collapsed)) matches.add(id);
  }

  return matches;
}

/** @type {CountMap} */
let counts = {};

let persistTimer = null;
const PERSIST_DEBOUNCE_MS = 200;

/** @type {boolean} */
let useSupabase = false;
/** @type {"idle" | "saving" | "saved" | "error"} */
let supabaseSyncState = "idle";
let supabaseSaveChain = Promise.resolve();

function migrateRawCounts(raw) {
  const out = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [k, v] of Object.entries(raw)) {
    if (typeof v === "boolean") {
      if (v) out[k] = 1;
    } else if (typeof v === "number" && Number.isFinite(v) && v > 0) {
      out[k] = Math.min(MAX_STICKER_COUNT, Math.floor(v));
    } else if (typeof v === "string" && v.trim() !== "") {
      const n = parseInt(v, 10);
      if (n > 0) out[k] = Math.min(MAX_STICKER_COUNT, n);
    }
  }
  return out;
}

function getCount(id) {
  const v = counts[id];
  if (v == null || v === false) return 0;
  if (v === true) return 1;
  const n = Math.floor(Number(v));
  return n > 0 ? Math.min(MAX_STICKER_COUNT, n) : 0;
}

function setCount(id, n) {
  if (n <= 0) delete counts[id];
  else counts[id] = Math.min(MAX_STICKER_COUNT, Math.floor(n));
}

function buildSavePayload() {
  const payload = {};
  for (const id of Object.keys(counts)) {
    if (!ALLOWED_IDS.has(id)) continue;
    const c = getCount(id);
    if (c > 0) payload[id] = c;
  }
  return payload;
}

function isEditAllowed() {
  return useSupabase;
}

function promptLoginToEdit() {
  showLoginPromptIfNeeded();
  openAuthPanel();
}

function setSupabaseSyncState(state) {
  supabaseSyncState = state;
  const dot = document.getElementById("authSyncDot");
  if (!dot) return;
  dot.classList.remove(
    "auth-sync-dot--off",
    "auth-sync-dot--idle",
    "auth-sync-dot--saving",
    "auth-sync-dot--ok",
    "auth-sync-dot--err"
  );
  if (!useSupabase) {
    dot.classList.add("auth-sync-dot--off");
    dot.title = "Sin sesión en la nube";
    return;
  }
  if (state === "saving") {
    dot.classList.add("auth-sync-dot--saving");
    dot.title = "Guardando en la nube…";
  } else if (state === "saved") {
    dot.classList.add("auth-sync-dot--ok");
    dot.title = "Sincronizado";
  } else if (state === "error") {
    dot.classList.add("auth-sync-dot--err");
    dot.title = "Error al sincronizar";
  } else {
    dot.classList.add("auth-sync-dot--idle");
    dot.title = "Conectado a la nube";
  }
}

function queueSupabaseSave(payload) {
  if (!useSupabase || !window.figusSupabase?.saveCollection) return;
  setSupabaseSyncState("saving");
  supabaseSaveChain = supabaseSaveChain
    .then(() => window.figusSupabase.saveCollection(payload, sheetViewFilter))
    .then(() => {
      setSupabaseSyncState("saved");
      window.setTimeout(() => {
        if (supabaseSyncState === "saved") setSupabaseSyncState("idle");
      }, 2000);
    })
    .catch(() => {
      setSupabaseSyncState("error");
    });
}

function persistImmediate() {
  if (!useSupabase) return;
  const payload = buildSavePayload();
  counts = payload;
  queueSupabaseSave(payload);
}

function schedulePersist() {
  if (persistTimer) clearTimeout(persistTimer);
  persistTimer = setTimeout(() => {
    persistTimer = null;
    persistImmediate(false);
  }, PERSIST_DEBOUNCE_MS);
}

function flushPersist() {
  if (!useSupabase) return;
  if (persistTimer) {
    clearTimeout(persistTimer);
    persistTimer = null;
  }
  persistImmediate();
}

function normalizeLegacyIds() {
  const n00 = getCount("FWC00");
  if (n00 > 0) {
    setCount("00", Math.max(getCount("00"), n00));
    delete counts.FWC00;
  }
}

function resetCountsEmpty() {
  counts = {};
  normalizeLegacyIds();
}

async function hydrateFromSupabase() {
  const remote = await window.figusSupabase.loadCollection();
  counts = migrateRawCounts(remote?.counts || {});
  normalizeLegacyIds();
  if (remote?.sheet_view_filter === "faltantes" || remote?.sheet_view_filter === "repetidas") {
    sheetViewFilter = remote.sheet_view_filter;
  } else {
    sheetViewFilter = "all";
  }
  queueSupabaseSave(buildSavePayload());
}

async function hydrateWithoutSession() {
  useSupabase = false;
  resetCountsEmpty();
  sheetViewFilter = "all";
}

async function hydrate() {
  if (window.figusSupabase?.init?.()) {
    const session = await window.figusSupabase.getSession();
    if (session) {
      useSupabase = true;
      await hydrateFromSupabase();
      updateAuthUI(session);
      return;
    }
  }
  await hydrateWithoutSession();
  updateAuthUI(null);
}

function countAlbumFilled(ids) {
  let n = 0;
  for (let i = 0; i < ids.length; i += 1) {
    if (getCount(ids[i]) >= 1) n += 1;
  }
  return n;
}

/** Cuántas figuritas de la fila (code1…codeN) tenés al menos una vez. */
function countTeamSlotsFilled(teamPrefix, maxNum) {
  let n = 0;
  for (let i = 1; i <= maxNum; i += 1) {
    const id = `${teamPrefix}${i}`;
    if (!ALLOWED_IDS.has(id)) continue;
    if (getCount(id) >= 1) n += 1;
  }
  return n;
}

function refreshAllTeamRowTallies() {
  for (const block of document.querySelectorAll(".team-block[data-team-tally]")) {
    const prefix = block.dataset.teamTally;
    const max = parseInt(block.dataset.teamMax, 10);
    const tallyEl = block.querySelector(".team-id-tally");
    if (!tallyEl || !prefix || !Number.isFinite(max) || max <= 0) continue;
    const filled = countTeamSlotsFilled(prefix, max);
    tallyEl.textContent = ` ${filled}/${max}`;
    tallyEl.setAttribute("aria-label", `${filled} de ${max} en ${prefix}`);
  }
}

/** Copias que sobran del álbum (suma de cantidad − 1 por cada numeración con 2+). */
function countTotalRepeatCopies() {
  let n = 0;
  for (const id of allStickerIds()) {
    const c = getCount(id);
    if (c > 1) n += c - 1;
  }
  return n;
}

function stickerTitle(id, c) {
  if (c <= 0) return "Clic: agregá 1. Mayús+clic o clic derecho: no aplica (ya en 0).";
  if (c === 1) return "Clic: 2ª copia (repetida). Mayús+clic o clic derecho: volver a 0.";
  return `Tenés ${c} copias. Clic: +1 (máx. ${MAX_STICKER_COUNT}). Mayús+clic o clic derecho: −1.`;
}

function applyStickerButtonState(btn, id, displayLabel) {
  const c = getCount(id);
  btn.classList.toggle("collected", c >= 1);
  btn.classList.toggle("sticker--has-extras", c > 1);
  btn.title = stickerTitle(id, c);
  let stack = btn.querySelector(".sticker-stack");
  if (!stack) {
    stack = document.createElement("span");
    stack.className = "sticker-stack";
    const lab = document.createElement("span");
    lab.className = "sticker-label";
    stack.appendChild(lab);
    btn.appendChild(stack);
  }
  const lab = stack.querySelector(".sticker-label");
  if (lab) lab.textContent = displayLabel != null ? displayLabel : id;
  let qtyLine = stack.querySelector(".sticker-qty-line");
  if (c > 1) {
    if (!qtyLine) {
      qtyLine = document.createElement("span");
      qtyLine.className = "sticker-qty-line";
      stack.appendChild(qtyLine);
    }
    qtyLine.textContent = `×${c}`;
    qtyLine.title = `${c} copias en total (${c - 1} repetida${c - 1 !== 1 ? "s" : ""})`;
  } else if (qtyLine) {
    qtyLine.remove();
  }
  syncStickerFilterOnButton(btn, id);
}

function loadSheetViewPreference() {
  if (!useSupabase) {
    sheetViewFilter = "all";
    return;
  }
  try {
    const v = localStorage.getItem(SHEET_VIEW_STORAGE_KEY);
    if (v === "faltantes" || v === "repetidas" || v === "all") sheetViewFilter = v;
  } catch (_) {}
}

function saveSheetViewPreference() {
  if (!useSupabase) return;
  try {
    localStorage.setItem(SHEET_VIEW_STORAGE_KEY, sheetViewFilter);
  } catch (_) {}
  queueSupabaseSave(buildSavePayload());
}

function syncSheetViewToggleUI() {
  const row = document.querySelector(".sheet-view-toggles");
  if (!row) return;
  row.querySelectorAll("[data-sheet-view]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.sheetView === sheetViewFilter);
  });
}

function applySheetViewClassesOnGrid() {
  const grid = document.getElementById("sheetGrid");
  if (!grid) return;
  grid.classList.remove("sheet-view--faltantes", "sheet-view--repetidas");
  if (sheetViewFilter === "faltantes") grid.classList.add("sheet-view--faltantes");
  if (sheetViewFilter === "repetidas") grid.classList.add("sheet-view--repetidas");
}

function syncStickerFilterOnButton(btn, id) {
  if (!btn || !id || !ALLOWED_IDS.has(id)) return;
  const c = getCount(id);
  let hide = false;
  if (sheetViewFilter === "faltantes") hide = c >= 1;
  else if (sheetViewFilter === "repetidas") hide = c <= 1;
  btn.classList.toggle("sticker--filter-hidden", hide);
}

function refreshAllSheetStickerFilters() {
  applySheetViewClassesOnGrid();
  const grid = document.getElementById("sheetGrid");
  if (!grid) return;
  for (const btn of grid.querySelectorAll("button.sticker")) {
    const id = btn.dataset.id;
    if (id) syncStickerFilterOnButton(btn, id);
  }
  applyStickerSearchFilter();
}

function applyStickerSearchFilter() {
  const grid = document.getElementById("sheetGrid");
  const statusEl = document.getElementById("stickerSearchStatus");
  const input = document.getElementById("stickerSearchInput");
  if (!grid) return;

  const raw = input ? String(input.value || "") : "";
  const trimmed = raw.trim();
  const hitSet = getMatchingStickerIds(raw);
  const hasQuery = trimmed.length > 0;

  for (const btn of grid.querySelectorAll("button.sticker")) {
    const id = btn.dataset.id;
    const hideSearch = hasQuery && id && !hitSet.has(id);
    btn.classList.toggle("sticker--search-hidden", hideSearch);
  }

  if (statusEl) {
    if (!hasQuery) statusEl.textContent = "";
    else if (hitSet.size === 0) statusEl.textContent = "Sin coincidencias: probá otro código o nombre.";
    else if (hitSet.size === 1) statusEl.textContent = "Filtrando: se muestra 1 figurita.";
    else statusEl.textContent = `Filtrando: se muestran ${hitSet.size} figuritas similares al texto.`;
  }
}

let stickerSearchBound = false;

function bindStickerSearch() {
  const input = document.getElementById("stickerSearchInput");
  const clearBtn = document.getElementById("btnClearStickerSearch");
  if (!input || stickerSearchBound) return;
  stickerSearchBound = true;
  input.addEventListener("input", () => applyStickerSearchFilter());
  clearBtn?.addEventListener("click", () => {
    input.value = "";
    applyStickerSearchFilter();
    input.focus();
  });
}

let sheetViewTogglesBound = false;

function bindSheetViewToggles() {
  if (sheetViewTogglesBound) return;
  const row = document.querySelector(".sheet-view-toggles");
  if (!row) return;
  sheetViewTogglesBound = true;
  row.addEventListener("click", (e) => {
    const b = e.target.closest("[data-sheet-view]");
    if (!b || row.contains(b) === false) return;
    const v = b.dataset.sheetView;
    if (v !== "all" && v !== "faltantes" && v !== "repetidas") return;
    sheetViewFilter = v;
    row.querySelectorAll("[data-sheet-view]").forEach((x) => {
      x.classList.toggle("is-active", x === b);
    });
    saveSheetViewPreference();
    refreshAllSheetStickerFilters();
  });
}

function updateProgress() {
  const filled = countAlbumFilled(BASE_IDS);
  const missing = TOTAL_BASE - filled;
  const repeats = countTotalRepeatCopies();
  const pctAlbum = TOTAL_BASE > 0 ? Math.round((100 * filled) / TOTAL_BASE) : 0;

  const ccFilled = countAlbumFilled(CC_IDS);
  const ccMissing = TOTAL_CC - ccFilled;

  const countEl = document.getElementById("progressCount");
  const ccCountEl = document.getElementById("progressCcCount");
  const pctEl = document.getElementById("progressPct");
  const missingEl = document.getElementById("progressMissing");
  const missingLabelEl = document.getElementById("progressMissingLabel");
  const repeatsEl = document.getElementById("progressRepeats");
  const statsEl = document.getElementById("progressStats");
  const pctChip = document.getElementById("progressPctChip");
  const missingChip = document.getElementById("progressMissingChip");
  const ccChip = document.getElementById("progressCcChip");

  if (countEl) countEl.textContent = `${filled} / ${TOTAL_BASE}`;
  if (ccCountEl) ccCountEl.textContent = `${ccFilled} / ${TOTAL_CC}`;
  if (pctEl) pctEl.textContent = `${pctAlbum}%`;
  if (missingEl) {
    missingEl.textContent = missing === 0 ? "0" : String(missing);
  }
  if (missingLabelEl) {
    missingLabelEl.textContent = missing === 0 ? "¡Completo!" : "Faltan";
  }
  if (repeatsEl) repeatsEl.textContent = String(repeats);
  if (pctChip) {
    pctChip.classList.toggle("is-high", pctAlbum >= 50 && pctAlbum < 100);
    pctChip.classList.toggle("is-complete", missing === 0);
  }
  if (missingChip) {
    missingChip.classList.toggle("is-complete", missing === 0);
    missingChip.classList.toggle("is-low", missing > 0 && missing <= 50);
  }
  if (ccChip) {
    ccChip.classList.toggle("is-complete", ccMissing === 0);
  }

  const compactPct = document.getElementById("compactPct");
  const compactDetail = document.getElementById("compactDetail");
  const compactMissing = document.getElementById("compactMissing");
  if (compactPct) compactPct.textContent = `${pctAlbum}%`;
  if (compactDetail) compactDetail.textContent = `${filled} / ${TOTAL_BASE}`;
  if (compactMissing) {
    compactMissing.textContent =
      missing === 0 ? "¡Completo!" : `${missing} faltan`;
  }

  if (statsEl) {
    const totalFilled = filled + ccFilled;
    statsEl.title =
      `Álbum base: ${filled} / ${TOTAL_BASE} (${pctAlbum}%). ` +
      (missing === 0
        ? "Álbum base completo. "
        : `Faltan ${missing} del álbum base. `) +
      `Coca-Cola: ${ccFilled} / ${TOTAL_CC} (sin %). ` +
      `Total figuritas en la app: ${totalFilled} / ${TOTAL_WITH_CC}. ` +
      `${repeats} repetida${repeats !== 1 ? "s" : ""} en total (suma de extras).`;
  }

  refreshRepeatsPanel();
  refreshAllTeamRowTallies();
}

function makeStickerButton(id, label) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "sticker";
  btn.dataset.id = id;
  applyStickerButtonState(btn, id, label);
  return btn;
}

function notifyFigusAdUserAction() {
  try {
    const bridge = window.__figusAds;
    if (bridge && typeof bridge.maybeShowInterstitialAfterUserAction === "function") {
      void bridge.maybeShowInterstitialAfterUserAction();
    }
  } catch {
    /* sin AdMob en web / script opcional */
  }
}

function onSheetGridClick(e) {
  if (e.button !== 0) return;
  if (!isEditAllowed()) {
    promptLoginToEdit();
    return;
  }
  const btn = e.target.closest("button.sticker");
  if (!btn || !btn.dataset.id) return;
  const id = btn.dataset.id;
  if (!ALLOWED_IDS.has(id)) return;
  const delta = e.shiftKey ? -1 : 1;
  const next = getCount(id) + delta;
  setCount(id, next);
  applyStickerButtonState(btn, id, null);
  schedulePersist();
  updateProgress();
  if (delta > 0) notifyFigusAdUserAction();
}

function onSheetGridContextMenu(e) {
  if (!isEditAllowed()) {
    e.preventDefault();
    promptLoginToEdit();
    return;
  }
  const btn = e.target.closest("button.sticker");
  if (!btn || !btn.dataset.id) return;
  const id = btn.dataset.id;
  if (!ALLOWED_IDS.has(id)) return;
  e.preventDefault();
  const next = getCount(id) - 1;
  setCount(id, next);
  applyStickerButtonState(btn, id, null);
  schedulePersist();
  updateProgress();
}

function refreshRepeatsPanel() {
  const list = document.getElementById("repeatsList");
  if (!list) return;
  list.innerHTML = "";
  let totalExtras = 0;
  const rows = [];
  for (const id of allStickerIds()) {
    const c = getCount(id);
    if (c <= 1) continue;
    const extras = c - 1;
    totalExtras += extras;
    rows.push({ id, c, extras });
  }
  if (rows.length === 0) {
    const p = document.createElement("p");
    p.className = "repeats-empty";
    p.textContent =
      "Todavía no cargaste repetidas: cuando tengas 2 o más de la misma numeración, aparecen acá con cuántas sobran para el álbum.";
    list.appendChild(p);
    return;
  }
  const sumEl = document.createElement("p");
  sumEl.className = "repeats-total";
  sumEl.textContent = `Sobrantes en total: ${totalExtras} (${rows.length} numeración${rows.length !== 1 ? "es" : ""} con más de una copia).`;
  list.appendChild(sumEl);
  for (const r of rows) {
    const div = document.createElement("div");
    div.className = "repeat-row";
    const parsed = parseStickerIdentityForRepeat(r.id);
    const detail = formatRepeatRowDetailText(r);
    div.setAttribute("aria-label", detail);

    if (parsed.kind === "team") {
      div.classList.add("repeat-row--team");
      applyTeamKitToLabel(div, parsed.fifa);
      appendTeamFlag(div, { fifaCode: parsed.fifa });
    } else if (parsed.kind === "fwc") {
      div.classList.add("repeat-row--fwc");
      applyFwcLabelStyle(div);
      appendTeamFlag(div, {
        emoji: "🏆",
        logoSrc: FWC_LOGO_SRC,
        flagClass: "team-flag--brand team-flag--repeat",
        logoClass: "team-logo-img--brand",
      });
    } else if (parsed.kind === "cc") {
      div.classList.add("repeat-row--cc");
      applyCcLabelStyle(div);
      appendTeamFlag(div, {
        emoji: "🥤",
        logoSrc: CC_LOGO_SRC,
        flagClass: "team-flag--brand team-flag--repeat",
        logoClass: "team-logo-img--brand",
      });
    } else {
      div.classList.add("repeat-row--plain");
    }

    const text = document.createElement("span");
    text.className = "repeat-row-text";
    text.textContent = detail;
    div.appendChild(text);
    list.appendChild(div);
  }
}

let sheetGridDelegateBound = false;
function bindSheetGridDelegate() {
  const grid = document.getElementById("sheetGrid");
  if (!grid || sheetGridDelegateBound) return;
  sheetGridDelegateBound = true;
  grid.addEventListener("click", onSheetGridClick);
  grid.addEventListener("contextmenu", onSheetGridContextMenu);
}

function isSheetIndexOpen() {
  return document.getElementById("fabSheetIndexDock")?.classList.contains("fab-sheet-dock--open") ?? false;
}

function openSheetIndexPanel() {
  const backdrop = document.getElementById("fabSheetIndexBackdrop");
  const dock = document.getElementById("fabSheetIndexDock");
  const panel = document.getElementById("fabSheetIndexPanel");
  const trigger = document.getElementById("fabSheetIndexTrigger");
  backdrop?.classList.add("fab-sheet-backdrop--visible");
  backdrop?.setAttribute("aria-hidden", "false");
  dock?.classList.add("fab-sheet-dock--open");
  panel?.setAttribute("aria-hidden", "false");
  trigger?.setAttribute("aria-expanded", "true");
  if (trigger) trigger.textContent = "Cerrar índice";
  document.body.classList.add("fab-sheet-open");
}

function closeSheetIndexPanel() {
  const backdrop = document.getElementById("fabSheetIndexBackdrop");
  const dock = document.getElementById("fabSheetIndexDock");
  const panel = document.getElementById("fabSheetIndexPanel");
  const trigger = document.getElementById("fabSheetIndexTrigger");
  backdrop?.classList.remove("fab-sheet-backdrop--visible");
  backdrop?.setAttribute("aria-hidden", "true");
  dock?.classList.remove("fab-sheet-dock--open");
  panel?.setAttribute("aria-hidden", "true");
  trigger?.setAttribute("aria-expanded", "false");
  if (trigger) trigger.textContent = "Índice";
  document.body.classList.remove("fab-sheet-open");
}

let sheetIndexFabBound = false;

function ensureSheetIndexFab() {
  if (!document.getElementById("sheetGrid") || document.getElementById("fabSheetIndexDock")) return;

  const backdrop = document.createElement("div");
  backdrop.id = "fabSheetIndexBackdrop";
  backdrop.className = "fab-sheet-backdrop";
  backdrop.setAttribute("aria-hidden", "true");
  backdrop.addEventListener("click", () => closeSheetIndexPanel());
  backdrop.addEventListener(
    "touchend",
    () => {
      closeSheetIndexPanel();
    },
    { passive: true }
  );

  const dock = document.createElement("div");
  dock.id = "fabSheetIndexDock";
  dock.className = "fab-sheet-dock";

  const panel = document.createElement("div");
  panel.id = "fabSheetIndexPanel";
  panel.className = "fab-sheet-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-labelledby", "fabSheetIndexTitle");
  panel.setAttribute("aria-hidden", "true");

  const header = document.createElement("div");
  header.className = "fab-sheet-header";
  const title = document.createElement("h2");
  title.className = "fab-sheet-title";
  title.id = "fabSheetIndexTitle";
  title.textContent = "Ir a sección";
  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "fab-sheet-close";
  closeBtn.setAttribute("aria-label", "Cerrar índice");
  closeBtn.textContent = "×";
  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeSheetIndexPanel();
  });
  header.appendChild(title);
  header.appendChild(closeBtn);

  const links = document.createElement("div");
  links.id = "fabSheetIndexLinks";
  links.className = "fab-sheet-links";

  panel.appendChild(header);
  panel.appendChild(links);

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.id = "fabSheetIndexTrigger";
  trigger.className = "fab-sheet-trigger-tab";
  trigger.setAttribute("aria-label", "Abrir o cerrar índice de secciones");
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-controls", "fabSheetIndexPanel");
  trigger.textContent = "Índice";

  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSheetIndexOpen()) closeSheetIndexPanel();
    else openSheetIndexPanel();
  });

  dock.appendChild(panel);
  dock.appendChild(trigger);

  document.body.appendChild(backdrop);
  document.body.appendChild(dock);

  if (!sheetIndexFabBound) {
    sheetIndexFabBound = true;
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isSheetIndexOpen()) closeSheetIndexPanel();
    });
  }
}

function rebuildSheetIndexLinks() {
  const wrap = document.getElementById("fabSheetIndexLinks");
  if (!wrap) return;
  wrap.innerHTML = "";

  function addLink(id, label) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "fab-sheet-link";
    const lab = document.createElement("span");
    lab.className = "fab-sheet-link-label";
    lab.textContent = label;
    btn.appendChild(lab);
    btn.addEventListener("click", () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      closeSheetIndexPanel();
    });
    wrap.appendChild(btn);
  }

  function addGrupoLink(letter, fifaCodes) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "fab-sheet-link fab-sheet-link--grupo";
    const names = fifaCodes.map((c) => FIFA_COUNTRY_NAME_ES[c] || c).join(", ");
    btn.setAttribute("aria-label", `Ir a GRUPO ${letter}: ${names}`);
    const crests = document.createElement("span");
    crests.className = "fab-sheet-link-crests";
    crests.setAttribute("aria-hidden", "true");
    for (let i = 0; i < fifaCodes.length; i += 1) {
      appendTeamFlag(crests, {
        fifaCode: fifaCodes[i],
        flagClass: "team-flag--fab-index",
        logoClass: "team-logo-img--fab-index",
      });
    }
    const lab = document.createElement("span");
    lab.className = "fab-sheet-link-label";
    lab.textContent = `GRUPO ${letter}`;
    btn.appendChild(crests);
    btn.appendChild(lab);
    const anchorId = `scroll-grupo-${letter}`;
    btn.addEventListener("click", () => {
      const el = document.getElementById(anchorId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      closeSheetIndexPanel();
    });
    wrap.appendChild(btn);
  }

  addLink("scroll-fwc-inicio", "FWC inicio (00 – FWC8)");

  const nTeams = TEAMS_20.length;
  const chunk = TEAMS_PER_GROUP_LABEL;
  for (let g = 0; g < nTeams; g += chunk) {
    const letter = String.fromCharCode(65 + g / chunk);
    addGrupoLink(letter, TEAMS_20.slice(g, g + chunk));
  }

  addLink("scroll-fwc-museo", "FWC 9 – 19");
  addLink("scroll-cc", "Coca-Cola (CC)");
}

/** Intro FWC: 00 + FWC1…8 (como primera fila del álbum). */
function renderFwcIntro(container) {
  const block = document.createElement("div");
  block.className = "team-block scroll-jump-target";
  block.id = "scroll-fwc-inicio";

  const rowWrap = document.createElement("div");
  rowWrap.className = "team-row";

  const label = document.createElement("div");
  label.className = "team-id team-id--fwc";
  applyFwcLabelStyle(label);
  appendTeamFlag(label, {
    emoji: "🏆",
    logoSrc: FWC_LOGO_SRC,
    flagClass: "team-flag--brand",
    logoClass: "team-logo-img--brand",
  });
  const t = document.createElement("span");
  t.textContent = "FWC";
  label.appendChild(t);

  const cells = document.createElement("div");
  const row1 = document.createElement("div");
  row1.className = "sticker-row";
  row1.appendChild(makeStickerButton("00", "00"));
  for (let n = 1; n <= 8; n += 1) {
    row1.appendChild(makeStickerButton(`FWC${n}`, `FWC${n}`));
  }
  cells.appendChild(row1);

  rowWrap.appendChild(label);
  rowWrap.appendChild(cells);
  block.appendChild(rowWrap);
  container.appendChild(block);
}

/** FWC9…19: anteúltimo bloque, justo antes de Coca-Cola (orden planilla). */
function renderFwc9to19(container) {
  const block = document.createElement("div");
  block.className = "team-block scroll-jump-target";
  block.id = "scroll-fwc-museo";

  const rowWrap = document.createElement("div");
  rowWrap.className = "team-row";

  const label = document.createElement("div");
  label.className = "team-id team-id--fwc";
  applyFwcLabelStyle(label);
  appendTeamFlag(label, {
    emoji: "🏆",
    logoSrc: FWC_LOGO_SRC,
    flagClass: "team-flag--brand",
    logoClass: "team-logo-img--brand",
  });
  const t2 = document.createElement("span");
  t2.textContent = "FWC";
  label.appendChild(t2);

  const cells = document.createElement("div");
  const row = document.createElement("div");
  row.className = "sticker-row";
  for (let n = 9; n <= 19; n += 1) {
    row.appendChild(makeStickerButton(`FWC${n}`, `FWC${n}`));
  }
  cells.appendChild(row);

  rowWrap.appendChild(label);
  rowWrap.appendChild(cells);
  block.appendChild(rowWrap);
  container.appendChild(block);
}

function renderTeamRow(container, code, maxNum, options) {
  const opts = options || {};
  const block = document.createElement("div");
  block.className = "team-block" + (opts.blockClass ? " " + opts.blockClass : "");
  if (!opts.blockClass) block.dataset.team = code;
  if (opts.scrollAnchorId) {
    block.id = opts.scrollAnchorId;
    block.classList.add("scroll-jump-target");
  }

  const rowWrap = document.createElement("div");
  rowWrap.className = "team-row";

  const label = document.createElement("div");
  label.className = "team-id";
  const displayCode = opts.displayCode || code;
  if (opts.flag != null) {
    appendTeamFlag(label, {
      emoji: opts.flag,
      logoSrc: opts.logoSrc != null ? opts.logoSrc : null,
      logoFile: opts.logoFile != null ? opts.logoFile : null,
      flagClass: opts.flagClass,
      logoClass: opts.logoClass,
    });
  } else {
    appendTeamFlag(label, { fifaCode: code });
  }
  const codeEl = document.createElement("span");
  codeEl.className = "team-id-code";
  codeEl.textContent = displayCode;
  const nameEs =
    opts.countryNameEs !== undefined && opts.countryNameEs !== null
      ? String(opts.countryNameEs).trim()
      : FIFA_COUNTRY_NAME_ES[code] || "";
  let nameEl = null;
  if (nameEs) {
    nameEl = document.createElement("span");
    nameEl.className = "team-id-name";
    nameEl.textContent = nameEs;
    nameEl.title = nameEs;
  }
  const tallyEl = document.createElement("span");
  tallyEl.className = "team-id-tally";
  const filledNow = countTeamSlotsFilled(code, maxNum);
  tallyEl.textContent = ` ${filledNow}/${maxNum}`;
  const ariaName = nameEs ? ` ${nameEs}` : "";
  tallyEl.setAttribute("aria-label", `${filledNow} de ${maxNum} en ${displayCode}${ariaName}`);
  label.appendChild(codeEl);
  if (nameEl) label.appendChild(nameEl);
  label.appendChild(tallyEl);
  block.dataset.teamTally = code;
  block.dataset.teamMax = String(maxNum);

  if (!opts.blockClass) applyTeamKitToLabel(label, code);

  const cells = document.createElement("div");
  cells.className = "sticker-row";
  for (let n = 1; n <= maxNum; n += 1) {
    const id = `${code}${n}`;
    cells.appendChild(makeStickerButton(id, id));
  }

  rowWrap.appendChild(label);
  rowWrap.appendChild(cells);
  block.appendChild(rowWrap);
  container.appendChild(block);
}

function buildGrid() {
  const root = document.getElementById("sheetGrid");
  if (!root) return;
  root.innerHTML = "";

  renderFwcIntro(root);

  const nTeams = TEAMS_20.length;
  const chunk = TEAMS_PER_GROUP_LABEL;
  for (let g = 0; g < nTeams; g += chunk) {
    const grupoWrap = document.createElement("div");
    grupoWrap.className = "sheet-grupo-wrap";
    const secGroup = document.createElement("div");
    secGroup.className = "section-label section-label--cup-group scroll-jump-target";
    const letter = String.fromCharCode(65 + g / chunk);
    secGroup.id = `scroll-grupo-${letter}`;
    secGroup.textContent = `GRUPO ${letter}`;
    grupoWrap.appendChild(secGroup);
    for (let i = 0; i < chunk && g + i < nTeams; i += 1) {
      renderTeamRow(grupoWrap, TEAMS_20[g + i], 20);
    }
    root.appendChild(grupoWrap);
  }

  renderFwc9to19(root);

  renderTeamRow(root, "CC", CC_MAX, {
    flag: "🥤",
    logoSrc: CC_LOGO_SRC,
    flagClass: "team-flag--brand",
    logoClass: "team-logo-img--brand",
    displayCode: "CC",
    blockClass: "cc-block",
    scrollAnchorId: "scroll-cc",
  });

  refreshAllSheetStickerFilters();
  rebuildSheetIndexLinks();
}

function clearAll() {
  if (!isEditAllowed()) {
    promptLoginToEdit();
    return;
  }
  if (!confirm("¿Borrar todo el progreso guardado en tu cuenta?")) return;
  counts = {};
  flushPersist();
  buildGrid();
  updateProgress();
}

function syncSheetEditMode() {
  const grid = document.getElementById("sheetGrid");
  const clearBtn = document.getElementById("btnClear");
  const locked = !isEditAllowed();
  if (grid) grid.classList.toggle("sheet-grid--login-required", locked);
  if (clearBtn) clearBtn.disabled = locked;
}

document.getElementById("btnClear")?.addEventListener("click", clearAll);

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") flushPersist();
});
window.addEventListener("beforeunload", () => flushPersist());

function setRepeatsIntro() {
  const el = document.getElementById("repeatsIntro");
  if (!el) return;
  el.textContent =
    "Acá ves solo las numeraciones con cantidad 2 o más: la primera copia cuenta para el álbum; el resto son repetidas para canjes.";
}

/** Cada numeración con repetidas aparece tantas veces como copias que sobran (cantidad − 1). */
function teamDuplicateSlotNumbers(code, maxNum) {
  const out = [];
  for (let n = 1; n <= maxNum; n += 1) {
    const id = `${code}${n}`;
    if (!ALLOWED_IDS.has(id)) continue;
    const c = getCount(id);
    if (c <= 1) continue;
    const extras = c - 1;
    for (let i = 0; i < extras; i += 1) out.push(n);
  }
  return out;
}

/** Numeraciones del equipo con cantidad 0 (no tenés ninguna). */
function teamMissingSlotNumbers(code, maxNum) {
  const out = [];
  for (let n = 1; n <= maxNum; n += 1) {
    const id = `${code}${n}`;
    if (!ALLOWED_IDS.has(id)) continue;
    if (getCount(id) < 1) out.push(n);
  }
  return out;
}

function buildRepetidasExportText() {
  const lines = [];
  const introParts = [];
  const c00 = getCount("00");
  if (c00 >= 2) {
    const ex = c00 - 1;
    for (let i = 0; i < ex; i += 1) introParts.push("00");
  }
  for (let n = 1; n <= 8; n += 1) {
    const id = `FWC${n}`;
    if (!ALLOWED_IDS.has(id)) continue;
    const c = getCount(id);
    if (c <= 1) continue;
    const extras = c - 1;
    for (let i = 0; i < extras; i += 1) introParts.push(`FWC${n}`);
  }
  if (introParts.length) {
    lines.push(`Intro y FWC 1–8 🏆: ${introParts.join(", ")}`);
  }

  for (const code of TEAMS_20) {
    const nums = teamDuplicateSlotNumbers(code, 20);
    if (nums.length === 0) continue;
    const flag = flagEmoji(code);
    lines.push(`${code} ${flag}: ${nums.join(", ")}`);
  }

  const museoParts = [];
  for (let n = 9; n <= 19; n += 1) {
    const id = `FWC${n}`;
    if (!ALLOWED_IDS.has(id)) continue;
    const c = getCount(id);
    if (c <= 1) continue;
    const extras = c - 1;
    for (let i = 0; i < extras; i += 1) museoParts.push(`FWC${n}`);
  }
  if (museoParts.length) {
    lines.push(`Museo FWC 9–19 🏆: ${museoParts.join(", ")}`);
  }

  const ccNums = teamDuplicateSlotNumbers("CC", CC_MAX);
  if (ccNums.length) {
    lines.push(`Coca-Cola CC 🥤: ${ccNums.join(", ")}`);
  }

  return lines.join("\n");
}

function buildFaltantesExportText() {
  const lines = [];
  const introParts = [];
  if (ALLOWED_IDS.has("00") && getCount("00") < 1) introParts.push("00");
  for (let n = 1; n <= 8; n += 1) {
    const id = `FWC${n}`;
    if (!ALLOWED_IDS.has(id)) continue;
    if (getCount(id) < 1) introParts.push(`FWC${n}`);
  }
  if (introParts.length) {
    lines.push(`Intro y FWC 1–8 🏆: ${introParts.join(", ")}`);
  }

  for (const code of TEAMS_20) {
    const nums = teamMissingSlotNumbers(code, 20);
    if (nums.length === 0) continue;
    const flag = flagEmoji(code);
    lines.push(`${code} ${flag}: ${nums.join(", ")}`);
  }

  const museoParts = [];
  for (let n = 9; n <= 19; n += 1) {
    const id = `FWC${n}`;
    if (!ALLOWED_IDS.has(id)) continue;
    if (getCount(id) < 1) museoParts.push(`FWC${n}`);
  }
  if (museoParts.length) {
    lines.push(`Museo FWC 9–19 🏆: ${museoParts.join(", ")}`);
  }

  const ccNums = teamMissingSlotNumbers("CC", CC_MAX);
  if (ccNums.length) {
    lines.push(`Coca-Cola CC 🥤: ${ccNums.join(", ")}`);
  }

  if (lines.length === 0) return "";
  return `No tengo\n\n${lines.join("\n")}`;
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.left = "-9999px";
  ta.style.top = "0";
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try {
    const ok = document.execCommand("copy");
    if (!ok) throw new Error("copy failed");
  } finally {
    document.body.removeChild(ta);
  }
}

async function onExportRepetidasClick() {
  const btn = document.getElementById("btnExportRepetidas");
  const text = buildRepetidasExportText();
  if (!text.trim()) {
    window.alert("No tenés figuritas con repetidas para copiar (nada con cantidad 2 o más).");
    return;
  }
  try {
    await copyTextToClipboard(text);
    if (btn) {
      const prev = btn.textContent;
      btn.textContent = "¡Copiado al portapapeles!";
      window.setTimeout(() => {
        btn.textContent = prev;
      }, 2000);
    }
    notifyFigusAdUserAction();
  } catch {
    window.alert("No se pudo copiar al portapapeles. Probá de nuevo.");
  }
}

async function onCopyFaltantesClick() {
  const btn = document.getElementById("btnCopyFaltantes");
  const text = buildFaltantesExportText();
  if (!text.trim()) {
    window.alert("No te falta ninguna figurita: el álbum (y Coca-Cola) están completos.");
    return;
  }
  try {
    await copyTextToClipboard(text);
    if (btn) {
      const prev = btn.textContent;
      btn.textContent = "¡Copiado al portapapeles!";
      window.setTimeout(() => {
        btn.textContent = prev;
      }, 2000);
    }
    notifyFigusAdUserAction();
  } catch {
    window.alert("No se pudo copiar al portapapeles. Probá de nuevo.");
  }
}

function showAuthError(msg) {
  const el = document.getElementById("authError");
  if (!el) return;
  if (!msg) {
    el.hidden = true;
    el.textContent = "";
    return;
  }
  el.hidden = false;
  el.textContent = msg;
}

const LOGIN_PROMPT_DISMISS_KEY = "figus-login-prompt-dismiss-session";

function openAuthPanel() {
  const body = document.getElementById("authPanelBody");
  const toggle = document.getElementById("btnAuthToggle");
  if (body) {
    body.hidden = false;
    if (toggle) toggle.setAttribute("aria-expanded", "true");
  }
  window.setTimeout(() => document.getElementById("authEmail")?.focus(), 80);
}

function closeAuthPanel() {
  const body = document.getElementById("authPanelBody");
  const toggle = document.getElementById("btnAuthToggle");
  if (body) body.hidden = true;
  if (toggle) toggle.setAttribute("aria-expanded", "false");
  showAuthError("");
}

function hideLoginPrompt() {
  const overlay = document.getElementById("loginPromptOverlay");
  if (overlay) overlay.hidden = true;
  document.body.classList.remove("login-prompt-open");
}

function dismissLoginPromptForSession() {
  try {
    sessionStorage.setItem(LOGIN_PROMPT_DISMISS_KEY, "1");
  } catch (_) {}
  hideLoginPrompt();
}

function showLoginPromptIfNeeded() {
  if (useSupabase) return;
  if (!window.figusSupabase?.init?.()) return;
  try {
    if (sessionStorage.getItem(LOGIN_PROMPT_DISMISS_KEY) === "1") return;
  } catch (_) {}

  const overlay = document.getElementById("loginPromptOverlay");
  if (!overlay) return;
  overlay.hidden = false;
  document.body.classList.add("login-prompt-open");
}

function bindLoginPrompt() {
  document.getElementById("btnLoginPromptGo")?.addEventListener("click", () => {
    hideLoginPrompt();
    openAuthPanel();
  });

  document.getElementById("btnLoginPromptLater")?.addEventListener("click", () => {
    dismissLoginPromptForSession();
  });

  const overlay = document.getElementById("loginPromptOverlay");
  overlay?.addEventListener("click", (e) => {
    if (e.target === overlay) dismissLoginPromptForSession();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const overlay = document.getElementById("loginPromptOverlay");
    if (overlay && !overlay.hidden) dismissLoginPromptForSession();
  });
}

function updateAuthUI(session) {
  const status = document.getElementById("authStatusText");
  const logoutBtn = document.getElementById("btnAuthLogout");
  const loginBtn = document.getElementById("btnAuthLogin");
  const registerBtn = document.getElementById("btnAuthRegister");
  const emailInput = document.getElementById("authEmail");
  const passInput = document.getElementById("authPassword");
  const form = document.getElementById("authForm");

  if (session?.user) {
    const email = window.figusSupabase?.getUserEmail(session) || "tu cuenta";
    if (status) status.textContent = email;
    if (logoutBtn) logoutBtn.hidden = false;
    if (loginBtn) loginBtn.hidden = true;
    if (registerBtn) registerBtn.hidden = true;
    if (emailInput) emailInput.disabled = true;
    if (passInput) passInput.disabled = true;
    if (form) form.classList.add("auth-form--logged-in");
    setSupabaseSyncState("idle");
    hideLoginPrompt();
    closeAuthPanel();
    syncSheetEditMode();
  } else {
    if (status) status.textContent = "Sin sesión";
    if (logoutBtn) logoutBtn.hidden = true;
    if (loginBtn) loginBtn.hidden = false;
    if (registerBtn) registerBtn.hidden = false;
    if (emailInput) emailInput.disabled = false;
    if (passInput) passInput.disabled = false;
    if (form) form.classList.remove("auth-form--logged-in");
    setSupabaseSyncState("idle");
    syncSheetEditMode();
  }
}

const NAVBAR_COMPACT_MQ = window.matchMedia("(max-width: 768px)");

function bindCompactNavbar() {
  const nav = document.getElementById("siteNavbar");
  const compactSummary = document.getElementById("navbarCompactSummary");
  const albumBar = document.getElementById("mobileAlbumBar");
  const btnGoToAlbum = document.getElementById("btnGoToAlbum");
  const btnShowSummary = document.getElementById("btnShowHeaderSummary");
  if (!nav) return;

  let isCompact = false;
  let albumFocusMode = false;
  let expandedPad = 0;
  let compactPad = 0;
  function applyPadding(px) {
    document.body.style.paddingTop = `${px}px`;
  }

  function syncAlbumBarVisibility() {
    if (!albumBar) return;
    const mobile = NAVBAR_COMPACT_MQ.matches;
    albumBar.hidden = !mobile || albumFocusMode;
    if (btnShowSummary) btnShowSummary.hidden = !mobile || !albumFocusMode;
  }

  function layoutBottomAlbumDock(navHeight) {
    if (!albumBar || albumBar.hidden) return;
    const top = Math.ceil(navHeight);
    albumBar.style.top = `${top}px`;
    albumBar.style.bottom = "0";
    albumBar.style.height = `calc(100dvh - ${top}px)`;
  }

  function measureNavbarHeights() {
    if (!NAVBAR_COMPACT_MQ.matches) return;

    const keepCompact = isCompact || albumFocusMode;
    nav.classList.remove("navbar--compact");
    const navExpanded = nav.getBoundingClientRect().height;

    syncAlbumBarVisibility();
    expandedPad = Math.ceil(navExpanded);

    nav.classList.add("navbar--compact");
    compactPad = Math.ceil(nav.getBoundingClientRect().height);

    nav.classList.toggle("navbar--compact", keepCompact);
    applyChromePadding();
    if (!albumFocusMode) layoutBottomAlbumDock(expandedPad);
  }

  function applyChromePadding() {
    if (!NAVBAR_COMPACT_MQ.matches) return;
    if (albumFocusMode) {
      applyPadding(compactPad);
      return;
    }
    applyPadding(isCompact ? compactPad : expandedPad);
  }

  function setCompact(next, opts = {}) {
    const force = opts.force === true;
    if (!force && next === isCompact) return;
    if (!expandedPad || !compactPad) measureNavbarHeights();

    isCompact = next;
    nav.classList.toggle("navbar--compact", next);
    if (compactSummary) compactSummary.setAttribute("aria-hidden", next ? "false" : "true");
    document.documentElement.style.setProperty(
      "--navbar-scroll-margin",
      next ? "58px" : "128px"
    );
    if (!albumFocusMode) applyChromePadding();
  }

  function enterAlbumMode() {
    if (!NAVBAR_COMPACT_MQ.matches || albumFocusMode) return;
    albumFocusMode = true;
    document.body.classList.add("mobile-album-mode");
    document.body.style.overflow = "";
    syncAlbumBarVisibility();
    if (!expandedPad || !compactPad) measureNavbarHeights();
    setCompact(true, { force: true });
    applyPadding(compactPad);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function exitAlbumMode() {
    if (!albumFocusMode) return;
    albumFocusMode = false;
    document.body.classList.remove("mobile-album-mode");
    setCompact(false, { force: true });
    syncAlbumBarVisibility();
    measureNavbarHeights();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function resetMobileNav() {
    isCompact = false;
    albumFocusMode = false;
    expandedPad = 0;
    compactPad = 0;
    nav.classList.remove("navbar--compact");
    if (compactSummary) compactSummary.setAttribute("aria-hidden", "true");
    document.documentElement.style.setProperty("--navbar-scroll-margin", "128px");
    document.body.classList.remove("has-mobile-fixed-nav", "mobile-album-mode");
    document.body.style.paddingTop = "";
    document.body.style.overflow = "";
    syncAlbumBarVisibility();
  }

  function onLayoutChange() {
    if (!NAVBAR_COMPACT_MQ.matches) {
      resetMobileNav();
      return;
    }
    document.body.classList.add("has-mobile-fixed-nav");
    measureNavbarHeights();
  }

  btnGoToAlbum?.addEventListener("click", () => enterAlbumMode());
  btnShowSummary?.addEventListener("click", () => exitAlbumMode());

  window.addEventListener("resize", onLayoutChange, { passive: true });
  NAVBAR_COMPACT_MQ.addEventListener("change", () => {
    resetMobileNav();
    onLayoutChange();
  });

  resetMobileNav();
  requestAnimationFrame(onLayoutChange);
}

function bindAuthUI() {
  const toggle = document.getElementById("btnAuthToggle");
  const body = document.getElementById("authPanelBody");
  toggle?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!body) return;
    const open = body.hidden;
    body.hidden = !open;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  document.addEventListener("click", (e) => {
    if (!body || body.hidden) return;
    const panel = document.getElementById("authPanel");
    if (panel?.contains(e.target)) return;
    body.hidden = true;
    toggle?.setAttribute("aria-expanded", "false");
  });

  document.getElementById("authForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    void (async () => {
      showAuthError("");
      const email = document.getElementById("authEmail")?.value?.trim();
      const password = document.getElementById("authPassword")?.value || "";
      if (!email || !password) {
        showAuthError("Completá email y contraseña.");
        return;
      }
      try {
        const session = await window.figusSupabase.signIn(email, password);
        useSupabase = true;
        await hydrateFromSupabase();
        updateAuthUI(session);
        buildGrid();
        updateProgress();
        syncSheetEditMode();
        syncSheetViewToggleUI();
        applySheetViewClassesOnGrid();
      } catch (err) {
        showAuthError(err?.message || "No se pudo iniciar sesión.");
      }
    })();
  });

  document.getElementById("btnAuthRegister")?.addEventListener("click", () => {
    void (async () => {
      showAuthError("");
      const email = document.getElementById("authEmail")?.value?.trim();
      const password = document.getElementById("authPassword")?.value || "";
      if (!email || password.length < 6) {
        showAuthError("Email válido y contraseña de al menos 6 caracteres.");
        return;
      }
      try {
        await window.figusSupabase.signUp(email, password);
        showAuthError(
          "Cuenta creada. Si Supabase pide confirmar el email, revisá tu bandeja y luego entrá."
        );
      } catch (err) {
        showAuthError(err?.message || "No se pudo crear la cuenta.");
      }
    })();
  });

  document.getElementById("btnAuthLogout")?.addEventListener("click", () => {
    void (async () => {
      try {
        await window.figusSupabase.signOut();
      } catch (_) {}
      useSupabase = false;
      await hydrateWithoutSession();
      updateAuthUI(null);
      buildGrid();
      updateProgress();
      syncSheetViewToggleUI();
      applySheetViewClassesOnGrid();
      syncSheetEditMode();
    })();
  });

  if (window.figusSupabase?.onAuthStateChange) {
    window.figusSupabase.onAuthStateChange((session) => {
      if (session && !useSupabase) {
        useSupabase = true;
        void hydrateFromSupabase().then(() => {
          updateAuthUI(session);
          buildGrid();
          updateProgress();
          syncSheetViewToggleUI();
          applySheetViewClassesOnGrid();
          syncSheetEditMode();
        });
      } else if (!session && useSupabase) {
        useSupabase = false;
        void hydrateWithoutSession().then(() => {
          updateAuthUI(null);
          buildGrid();
          updateProgress();
          syncSheetViewToggleUI();
          applySheetViewClassesOnGrid();
          syncSheetEditMode();
        });
      }
    });
  }
}

hydrate().then(() => {
  if (useSupabase) syncSheetViewToggleUI();
  setRepeatsIntro();
  bindAuthUI();
  bindLoginPrompt();
  showLoginPromptIfNeeded();
  syncSheetEditMode();
  bindCompactNavbar();
  bindSheetGridDelegate();
  ensureSheetIndexFab();
  bindStickerSearch();
  bindSheetViewToggles();
  syncSheetViewToggleUI();
  buildGrid();
  updateProgress();
  document.getElementById("btnExportRepetidas")?.addEventListener("click", () => {
    void onExportRepetidasClick();
  });
  document.getElementById("btnCopyFaltantes")?.addEventListener("click", () => {
    void onCopyFaltantesClick();
  });
});
