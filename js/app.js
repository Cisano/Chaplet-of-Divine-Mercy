/* ============================================================
   Coroncina della Divina Misericordia - PWA
   ============================================================ */

const PRAYERS = {
  segnoCroce: "Nel nome del Padre, del Figlio e dello Spirito Santo. Amen.",
  padreNostro: "Padre nostro, che sei nei cieli, sia santificato il tuo nome, venga il tuo regno, sia fatta la tua volontà, come in cielo così in terra. Dacci oggi il nostro pane quotidiano, e rimetti a noi i nostri debiti come anche noi li rimettiamo ai nostri debitori, e non abbandonarci alla tentazione, ma liberaci dal male. Amen.",
  aveMaria: "Ave Maria, piena di grazia, il Signore è con te. Tu sei benedetta fra le donne e benedetto è il frutto del tuo seno, Gesù. Santa Maria, Madre di Dio, prega per noi peccatori, adesso e nell'ora della nostra morte. Amen.",
  credo: "Io credo in Dio, Padre onnipotente, creatore del cielo e della terra; e in Gesù Cristo, suo unico Figlio, nostro Signore, il quale fu concepito di Spirito Santo, nacque da Maria Vergine, patì sotto Ponzio Pilato, fu crocifisso, morì e fu sepolto; discese agli inferi; il terzo giorno resuscitò da morte; salì al cielo, siede alla destra di Dio Padre onnipotente; di là verrà a giudicare i vivi e i morti. Credo nello Spirito Santo, la santa Chiesa cattolica, la comunione dei santi, la remissione dei peccati, la risurrezione della carne, la vita eterna. Amen.",
  eternoPadre: "Eterno Padre, Ti offro il Corpo e il Sangue, l'Anima e la Divinità del Tuo dilettissimo Figlio e Signore Nostro Gesù Cristo, in espiazione dei nostri peccati e di quelli del mondo intero.",
  perLaSua: "Per la Sua dolorosa Passione, abbi misericordia di noi e del mondo intero.",
  santoDio: "Santo Dio, Santo Forte, Santo Immortale, abbi pietà di noi e del mondo intero.",
  oSangue: "O Sangue e Acqua, che scaturisti dal Cuore di Gesù come sorgente di misericordia per noi, confido in Te."
};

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

/* ---------- Inizializzazione ---------- */
document.addEventListener("DOMContentLoaded", () => {
  canvas = document.getElementById("rosary-canvas");
  ctx = canvas.getContext("2d");

  loadBackground();
  setupEventListeners();
  resizeCanvas();
  // Si riadatta a rotazione, barre del browser, schermo intero
  window.addEventListener("resize", resizeCanvas);
  if ("ResizeObserver" in window) {
    new ResizeObserver(resizeCanvas).observe(document.getElementById("rosary-area"));
  }
  document.addEventListener("click", enterFullscreen);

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

/* ---------- Pieno schermo ---------- */
// I browser lo consentono solo in risposta a un tocco: se si esce,
// il tocco successivo lo riattiva. Su iPhone serve "Aggiungi a Home".
function enterFullscreen() {
  const root = document.documentElement;
  if (document.fullscreenElement || document.webkitFullscreenElement) return;
  if (window.matchMedia("(display-mode: fullscreen)").matches || navigator.standalone) return;
  const request = root.requestFullscreen || root.webkitRequestFullscreen;
  if (!request) return;
  try {
    const p = request.call(root, { navigationUI: "hide" });
    if (p && p.catch) p.catch(() => {});
  } catch (e) { /* non supportato */ }
}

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
    initGrains();
    draw();
  };
  bgImage.onerror = () => {
    initGrains();
    draw();
  };
}

/* ---------- Calcolo posizioni grani ---------- */
// Dimensiona tutta la coroncina (ovale, pendente e croce) sull'area libera
function getGeometry() {
  const c = canvas.getBoundingClientRect();
  const a = document.getElementById("rosary-area").getBoundingClientRect();
  // In unità di radiusX: grano = 1/21, ovale = 2.5, pendente con croce = 25/21
  const radiusX = Math.max(1, Math.min(a.width / (2 + 2 / 21), a.height / (2.5 + 26 / 21), 300));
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

function resizeCanvas() {
  const rect = canvas.parentElement.getBoundingClientRect();
  if (!rect.width || !rect.height) return; // schermata nascosta
  const dpr = window.devicePixelRatio || 1;
  viewW = rect.width;
  viewH = rect.height;
  canvas.width = Math.round(viewW * dpr);
  canvas.height = Math.round(viewH * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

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
    // Copre tutto mantenendo aspect ratio (cover)
    const imgRatio = bgImage.width / bgImage.height;
    const canvasRatio = w / h;
    let drawW, drawH, ox, oy;
    if (canvasRatio > imgRatio) {
      drawW = w;
      drawH = w / imgRatio;
      ox = 0;
      oy = (h - drawH) * 0.3; // tiene il volto in vista
    } else {
      drawH = h;
      drawW = h * imgRatio;
      ox = (w - drawW) / 2;
      oy = 0;
    }
    ctx.drawImage(bgImage, ox, oy, drawW, drawH);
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
  if (SPECIAL[c]) return PRAYERS[SPECIAL[c]];
  return PRAYERS.perLaSua;
}

function advance() {
  if (state.finished) return;
  if (!state.started) return;

  // Colora il grano corrente
  if (state.counter < grains.length) {
    grains[state.counter].color = COLOR_RED;
  }

  const prayer = getPrayerForCounter(state.counter);
  showPrayer(prayer);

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
    stopAuto();
  }

  draw();
}

function showPrayer(text) {
  const el = document.getElementById("prayer-text");
  if (state.knowHow && state.counter > 0 && state.counter < 63) {
    // Se sa già come si recita, nasconde i testi intermedi
    el.classList.add("hidden");
  } else {
    el.textContent = text;
    el.classList.remove("hidden");
  }

  // Sempre mostra segno di croce e finale
  if (state.counter === 0 || state.counter >= 63) {
    el.textContent = text;
    el.classList.remove("hidden");
    el.style.color = "#ffd700";
  } else {
    el.style.color = "#ffffff";
  }
  el.scrollTop = 0;
  fitPrayer();
}

function speak(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = "it-IT";
  utt.rate = 0.9;
  state.speaking = true;

  utt.onend = () => {
    state.speaking = false;
    if (state.autoAdvance && state.audio && !state.finished) {
      // Piccola pausa poi avanza
      autoTimer = setTimeout(() => advance(), 600);
    }
  };

  window.speechSynthesis.speak(utt);
}

function stopAuto() {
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
    document.getElementById("screen-coroncina").classList.toggle("show-prayers", !state.knowHow);
    resizeCanvas();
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
      showToast(state.vibration ? "Vibrazione attivata" : "Vibrazione disattivata");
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
