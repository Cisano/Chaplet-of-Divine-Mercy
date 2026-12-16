/* ============================================================
   Coroncina della Divina Misericordia - PWA
   ============================================================ */

// Indici speciali (basati sulla logica originale dell'app Android)
const SPECIAL = {
  0: "segnoCroce",
  1: "padreNostro",
  2: "aveMaria",
  3: "credo",
  4: "eternoPadre",   // inizio 1ª decade
  15: "eternoPadre",  // inizio 2ª decade
  26: "eternoPadre",  // inizio 3ª decade
  37: "eternoPadre",  // inizio 4ª decade
  48: "eternoPadre",  // inizio 5ª decade
  59: "santoDio",
  60: "santoDio",
  61: "santoDio",
  62: "oSangue",
  63: "segnoCroce"
};

const TOTAL_GRAINS = 64;
const COLOR_BLUE = "#009ee0";
const COLOR_RED = "#e74c3c";
const COLOR_WHITE = "#ffffff";

/* ---------- Stato globale ---------- */
const state = {
  lang: "it",
  counter: 0,
  knowHow: true,          // SoComeSiRecita
  started: false,
  finished: false,
  audio: false,
  autoAdvance: false,
  vibration: false,
  speaking: false,
  currentScreen: "coroncina"
};

let grains = [];          // array di {x, y, color}
let bgImage = null;
let canvas, ctx;
let autoTimer = null;

/* ---------- Lingua ---------- */
// t("ui.yes") -> testo nella lingua scelta
function t(key) {
  const [group, name] = key.split(".");
  return LANGUAGES[state.lang][group][name];
}

// Lingua salvata, altrimenti quella del dispositivo, altrimenti italiano
function initLanguage() {
  const button = document.getElementById("btn-lang");
  const menu = document.getElementById("lang-menu");
  const toggle = (open) => {
    menu.classList.toggle("hidden", !open);
    button.setAttribute("aria-expanded", open);
  };

  Object.keys(LANGUAGES).forEach((code) => {
    const item = document.createElement("button");
    item.textContent = LANGUAGES[code].name;
    item.lang = code;
    item.dataset.lang = code;
    item.addEventListener("click", () => {
      toggle(false);
      button.focus();
      if (code === state.lang) return;
      localStorage.setItem("lang", code);
      applyLanguage(code);
      refreshPrayer();
    });
    const li = document.createElement("li");
    li.append(item);
    menu.append(li);
  });
  const device = (navigator.language || "").slice(0, 2).toLowerCase();
  const code = [localStorage.getItem("lang"), device, "it"].find((c) => Object.hasOwn(LANGUAGES, c));
  applyLanguage(code);

  button.addEventListener("click", () => toggle(menu.classList.contains("hidden")));
  // Si chiude toccando fuori o con Esc
  document.addEventListener("pointerdown", (e) => {
    if (!e.target.closest(".lang")) toggle(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggle(false);
  });
}

function applyLanguage(code) {
  state.lang = code;
  document.documentElement.lang = code;
  document.title = t("ui.title");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  // Arabo: testi da destra a sinistra, la disposizione della pagina resta uguale
  document.querySelectorAll("h1, .dialog, .sidebar-menu, .sidebar-header h2, .promesse-content, .prayer-text, .grain-counter, .toast")
    .forEach((el) => { el.dir = LANGUAGES[code].dir || "ltr"; });
  document.getElementById("btn-lang").setAttribute("aria-label", t("ui.language") + ": " + LANGUAGES[code].name);
  document.querySelectorAll("#lang-menu button").forEach((b) => {
    b.setAttribute("aria-current", b.dataset.lang === code);
  });
  document.getElementById("lang-code").textContent = code.toUpperCase();
}

// Lingua cambiata durante la recita: la preghiera in corso riparte nella nuova lingua
function refreshPrayer() {
  if (!state.started || state.finished || state.counter === 0) return;
  const index = state.counter - 1;
  const prayer = getPrayerForCounter(index);
  showPrayer(prayer, index);
  if (state.audio) speak(prayer);
}

/* ---------- Inizializzazione ---------- */
document.addEventListener("DOMContentLoaded", () => {
  canvas = document.getElementById("rosary-canvas");
  ctx = canvas.getContext("2d");

  initLanguage();
  loadBackground();
  setupEventListeners();
  resizeCanvas();
  // Si riadatta a rotazione, barre del browser
  window.addEventListener("resize", resizeCanvas);
  if ("ResizeObserver" in window) {
    new ResizeObserver(resizeCanvas).observe(document.getElementById("rosary-area"));
  }

  // Le voci del dispositivo si caricano in ritardo: le richiede subito
  if (window.speechSynthesis) window.speechSynthesis.getVoices();

  // Carica preferenze
  state.audio = localStorage.getItem("audio") === "true";
  state.autoAdvance = localStorage.getItem("autoAdvance") === "true";
  state.vibration = localStorage.getItem("vibration") === "true";
  document.getElementById("chk-audio").checked = state.audio;
  document.getElementById("chk-auto").checked = state.autoAdvance;

  // Service Worker
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(console.warn);
  }
});

/* ---------- Avvisi e testo ---------- */
let toastTimer = null;
function showToast(text) {
  const el = document.getElementById("toast");
  el.textContent = text;
  el.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("visible"), 1800);
}

// Riduce il carattere finché la preghiera entra nello spazio (minimo 13px, poi scorre)
function fitPrayer() {
  const el = document.getElementById("prayer-text");
  if (el.classList.contains("hidden")) return;
  let size = 18;
  el.style.fontSize = size + "px";
  while (size > 13 && el.scrollHeight > el.clientHeight) {
    size -= 0.5;
    el.style.fontSize = size + "px";
  }
}

function loadBackground() {
  bgImage = new Image();
  bgImage.src = "images/gesumisericordioso.jpg";
  bgImage.onload = () => {
    resizeCanvas();
  };
  bgImage.onerror = () => {
    resizeCanvas();
  };
}

/* ---------- Calcolo posizioni grani ---------- */
// Dimensiona tutta la coroncina (ovale, pendente e croce) sull'area libera
const ROSARY_SCALE = 0.84; // grandezza della coroncina: 1 = tutta l'altezza dell'immagine

function getGeometry() {
  const c = canvas.getBoundingClientRect();
  const a = document.getElementById("rosary-area").getBoundingClientRect();
  // In unità di radiusX: grano = 1/21, ovale = 2.5, pendente con croce = 25/21
  const radiusX = ROSARY_SCALE * Math.max(1, Math.min(a.width / (2 + 2 / 21), a.height / (2.5 + 26 / 21)));
  const radiusY = radiusX * 1.25;
  const grainR = radiusX / 21;
  const totalH = radiusY * 2 + grainR * 26;
  return {
    centerX: a.left - c.left + a.width / 2,
    centerY: a.top - c.top + (a.height - totalH) / 2 + grainR + radiusY,
    radiusX, radiusY, grainR
  };
}

function initGrains() {
  grains = [];
  const { centerX, centerY, radiusX, radiusY, grainR } = getGeometry();

  let angle = 90; // gradi (partiamo dal basso)
  let id = 0;

  // Grano 0 (base del crocifisso) - bianco
  const startRad = (angle * Math.PI) / 180;
  const baseX = centerX + radiusX * Math.cos(startRad);
  const baseY = centerY + radiusY * Math.sin(startRad);

  grains[id++] = { x: baseX, y: baseY + grainR * 12, color: COLOR_WHITE, r: grainR };
  grains[id++] = { x: baseX, y: baseY + grainR * 8,  color: COLOR_BLUE,  r: grainR };
  grains[id++] = { x: baseX, y: baseY + grainR * 6,  color: COLOR_BLUE,  r: grainR };
  grains[id++] = { x: baseX, y: baseY + grainR * 4,  color: COLOR_BLUE,  r: grainR };

  // 5 decadi
  for (let decade = 0; decade < 5; decade++) {
    if (decade !== 0) angle += 5.538;

    for (let k = 0; k < 11; k++) {
      const rad = (angle * Math.PI) / 180;
      const x = centerX + radiusX * Math.cos(rad);
      const y = centerY + radiusY * Math.sin(rad);

      if (k === 0) {
        // Grano grande (bianco)
        grains[id] = { x, y, color: COLOR_WHITE, r: grainR };
        angle += 5.538 * 2;
        id++;
      } else {
        grains[id] = { x, y, color: COLOR_BLUE, r: grainR };
        angle += 5.538;
        id++;
      }
    }
  }

  // Ultimi grani di ritorno (come nell'originale)
  grains[id++] = grains[3];
  grains[id++] = grains[2];
  grains[id++] = grains[1];
  grains[id]   = grains[0];

  // Colora i grani già fatti se stiamo riprendendo
  for (let i = 0; i < state.counter && i < grains.length; i++) {
    grains[i].color = COLOR_RED;
  }
}

/* ---------- Disegno ---------- */
let viewW = 0, viewH = 0; // dimensioni del canvas in pixel CSS

function getImageRatio() {
  return bgImage && bgImage.naturalWidth ? bgImage.naturalWidth / bgImage.naturalHeight : 1080 / 1920;
}

function resizeCanvas() {
  const rect = canvas.parentElement.getBoundingClientRect();
  if (!rect.width || !rect.height) return; // schermata nascosta
  const dpr = window.devicePixelRatio || 1;
  viewW = rect.width;
  viewH = rect.height;
  canvas.width = Math.round(viewW * dpr);
  canvas.height = Math.round(viewH * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // L'immagine è alta quanto l'area visibile; la coroncina sta nella sua parte visibile
  const imgW = Math.min(viewW, viewH * getImageRatio());
  const side = (viewW - imgW) / 2;
  const screen = canvas.parentElement;
  screen.style.setProperty("--img-x", side + "px");
  screen.style.setProperty("--img-w", imgW + "px");

  initGrains();
  draw();
  fitPrayer();
}

function draw() {
  if (!ctx || !viewW) return;
  const w = viewW;
  const h = viewH;

  // Sfondo
  ctx.clearRect(0, 0, w, h);
  if (bgImage && bgImage.complete && bgImage.naturalWidth) {
    // Sempre alta quanto lo schermo, centrata; ai lati resta il nero
    const drawW = h * getImageRatio();
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(bgImage, (w - drawW) / 2, 0, drawW, h);
    // Leggero oscuramento per leggibilità
    ctx.fillStyle = "rgba(0,0,0,0.25)";
    ctx.fillRect(0, 0, w, h);
  } else {
    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, w, h);
  }

  if (!grains.length) return;

  // Filo ovale
  const { centerX, centerY, radiusX, radiusY } = getGeometry();

  ctx.beginPath();
  ctx.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "#888";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Linea verticale verso il crocifisso
  if (grains[4]) {
    ctx.beginPath();
    ctx.moveTo(grains[4].x, grains[4].y);
    ctx.lineTo(grains[4].x, grains[0].y + grains[0].r * 3);
    ctx.stroke();
  }

  // Crocifisso
  const crossY = grains[0].y + grains[0].r * 3;
  const crossSize = grains[0].r * 2;
  ctx.fillStyle = "#fff";
  // Asta verticale
  ctx.fillRect(centerX - crossSize / 2, crossY, crossSize, crossSize * 5);
  // Asta orizzontale
  ctx.fillRect(centerX - crossSize * 2, crossY + crossSize * 1.2, crossSize * 4, crossSize);

  // Grani
  for (let i = 0; i < Math.min(59, grains.length); i++) {
    const g = grains[i];
    ctx.beginPath();
    ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
    ctx.fillStyle = g.color;
    ctx.fill();
    // Bordo leggero
    ctx.strokeStyle = "rgba(0,0,0,0.3)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Contatore
  document.getElementById("grain-num").textContent = Math.max(1, Math.min(state.counter, TOTAL_GRAINS));
}

/* ---------- Logica avanzamento ---------- */
function getPrayerForCounter(c) {
  return t("prayers." + (SPECIAL[c] || "perLaSua"));
}

function advance() {
  if (state.finished) return;
  if (!state.started) return;

  // Colora il grano corrente
  if (state.counter < grains.length) {
    grains[state.counter].color = COLOR_RED;
  }

  const prayer = getPrayerForCounter(state.counter);
  showPrayer(prayer, state.counter);

  // TTS
  if (state.audio) {
    speak(prayer);
  }

  // Vibrazione
  if (state.vibration && navigator.vibrate) {
    navigator.vibrate(40);
  }

  state.counter++;

  if (state.counter >= TOTAL_GRAINS) {
    state.finished = true;
    document.getElementById("end-overlay").classList.remove("hidden");
  }

  draw();
}

function showPrayer(text, index) {
  const el = document.getElementById("prayer-text");
  if (state.knowHow && index > 0 && index < 63) {
    // Se sa già come si recita, nasconde i testi intermedi
    el.classList.add("hidden");
  } else {
    el.textContent = text;
    el.classList.remove("hidden");
  }

  // Sempre mostra segno di croce e finale
  if (index === 0 || index >= 63) {
    el.textContent = text;
    el.classList.remove("hidden");
    el.style.color = "#ffd700";
  } else {
    el.style.color = "#ffffff";
  }
  el.scrollTop = 0;
  fitPrayer();
}

let currentUtterance = null;

// Voce del dispositivo nella lingua scelta (undefined = elenco non ancora pronto)
function findVoice(lang) {
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return undefined;
  const norm = (v) => v.lang.replace("_", "-").toLowerCase();
  const full = lang.toLowerCase();
  return voices.find((v) => norm(v) === full) ||
    voices.find((v) => norm(v).split("-")[0] === full.split("-")[0]) || null;
}

function speak(text) {
  if (!window.speechSynthesis) return;
  stopAuto();

  const lang = LANGUAGES[state.lang].voice;
  const voice = findVoice(lang);
  if (voice === null) { // meglio il silenzio che la pronuncia di un'altra lingua
    showToast(t("ui.noVoice"));
    return;
  }

  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = voice ? voice.lang.replace("_", "-") : lang;
  if (voice) utt.voice = voice;
  utt.rate = 0.9;
  state.speaking = true;
  currentUtterance = utt;

  utt.onend = () => {
    if (currentUtterance !== utt) return; // frase interrotta o sostituita
    state.speaking = false;
    if (state.autoAdvance && state.audio && !state.finished) {
      // Piccola pausa poi avanza
      autoTimer = setTimeout(() => advance(), 600);
    }
  };
  utt.onerror = () => {
    if (currentUtterance === utt) state.speaking = false;
  };

  window.speechSynthesis.speak(utt);
}

function stopAuto() {
  currentUtterance = null;
  if (autoTimer) {
    clearTimeout(autoTimer);
    autoTimer = null;
  }
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  state.speaking = false;
}

function resetRosary() {
  stopAuto();
  state.counter = 0;
  state.started = false;
  state.finished = false;
  state.knowHow = true;

  initGrains();
  draw();

  document.getElementById("prayer-text").classList.add("hidden");
  document.getElementById("end-overlay").classList.add("hidden");
  document.getElementById("start-overlay").classList.remove("hidden");
}

/* ---------- Eventi UI ---------- */
function setupEventListeners() {
  // Tocco / click sulla coroncina
  canvas.addEventListener("pointerup", (e) => {
    e.preventDefault();
    if (document.getElementById("start-overlay").classList.contains("hidden") === false) return;
    if (state.finished) return;
    if (state.speaking && state.autoAdvance) return; // aspetta la fine della frase
    advance();
  });

  // Start overlay
  document.getElementById("btn-yes").addEventListener("click", () => {
    state.knowHow = true;
    startChaplet();
  });
  document.getElementById("btn-no").addEventListener("click", () => {
    state.knowHow = false;
    startChaplet();
  });

  function startChaplet() {
    document.getElementById("start-overlay").classList.add("hidden");
    state.started = true;
    state.counter = 0;
    advance(); // parte dal segno di croce
  }

  // Fine
  document.getElementById("btn-end").addEventListener("click", () => {
    resetRosary();
  });

  // Menu
  document.getElementById("btn-menu").addEventListener("click", openSidebar);
  document.getElementById("btn-close-sidebar").addEventListener("click", closeSidebar);
  document.getElementById("sidebar-backdrop").addEventListener("click", closeSidebar);

  document.querySelectorAll(".sidebar-menu li").forEach(li => {
    li.addEventListener("click", () => {
      const screen = li.dataset.screen;
      closeSidebar();
      handleMenu(screen);
    });
  });

  // Audio dialog
  document.getElementById("btn-audio-ok").addEventListener("click", () => {
    state.audio = document.getElementById("chk-audio").checked;
    state.autoAdvance = document.getElementById("chk-auto").checked;
    localStorage.setItem("audio", state.audio);
    localStorage.setItem("autoAdvance", state.autoAdvance);
    document.getElementById("audio-dialog").classList.add("hidden");
  });

  // Restart dialog
  document.getElementById("btn-restart-yes").addEventListener("click", () => {
    document.getElementById("restart-dialog").classList.add("hidden");
    resetRosary();
    showScreen("coroncina");
  });
  document.getElementById("btn-restart-no").addEventListener("click", () => {
    document.getElementById("restart-dialog").classList.add("hidden");
  });
}

function openSidebar() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sidebar-backdrop").classList.add("visible");
}

function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebar-backdrop").classList.remove("visible");
}

function handleMenu(action) {
  switch (action) {
    case "coroncina":
      showScreen("coroncina");
      break;
    case "promesse":
      showScreen("promesse");
      break;
    case "riavvia":
      document.getElementById("restart-dialog").classList.remove("hidden");
      break;
    case "audio":
      document.getElementById("chk-audio").checked = state.audio;
      document.getElementById("chk-auto").checked = state.autoAdvance;
      document.getElementById("audio-dialog").classList.remove("hidden");
      break;
    case "vibrazione":
      state.vibration = !state.vibration;
      localStorage.setItem("vibration", state.vibration);
      // Feedback immediato
      if (state.vibration && navigator.vibrate) {
        navigator.vibrate([50, 30, 50]);
      }
      showToast(t(state.vibration ? "ui.vibOn" : "ui.vibOff"));
      break;
  }
}

function showScreen(name) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById("screen-" + name).classList.add("active");
  state.currentScreen = name;

  if (name === "coroncina") {
    // Ridisegna quando si torna
    setTimeout(() => {
      resizeCanvas();
    }, 50);
  }
}
