/* Yagrom · Mascotas: el gato y la gata ingenieros de alimentos
   Se turnan al azar en cada página: se asoman de cuerpo completo en la esquina inferior derecha, encima del botón de WhatsApp,
   siguen el puntero con los ojos, sueltan una "idea loca" en una nubecita y luego se esconden
   dejando ver solo la cabeza.

   PARA EDITAR LAS FRASES: cambia las listas de FRASES de abajo.
   - "general" se usa en cualquier página.
   - Las demás claves son las páginas (#lab, #store, ...). En esas páginas sale una frase
     de su lista la mayoría de las veces, y a veces una general.
   Regla de la casa: experimentos imposibles y simpáticos. Nada de armas, daño,
   contaminación de alimentos ni sabotaje, ni en broma: somos una empresa de alimentos. */
(() => {
"use strict";

const FRASES = {
  general: [
    "Plan secreto nº 1: un helado que no se derrita nunca. En Juliaca casi lo logramos: se llama julio.",
    "Teoría felina: el queso suizo tiene huecos porque las burbujas de CO₂ querían ventanas con vista.",
    "Estoy entrenando a un yogur para que aplauda cuando lo abres. Por ahora solo hace «plop».",
    "Experimento 42: enseñarle a una papa a imprimirse sola en 3D. Aún no entiende qué es un filamento.",
    "Quiero una mantequilla que se unte sola cuando le dices «por favor». La viscosidad también tiene modales.",
    "Hipótesis muajajá: el pan sube mejor con huayno de fondo. La levadura no me lo ha negado.",
    "La reacción de Maillard es lo más romántico de la química: azúcares y aminoácidos dorándose juntos.",
    "Mi queso andino ya casi levita. Bueno, flota… en la sopa. Es un comienzo.",
    "Dato real: la miel bien guardada casi no se malogra. Mi plan a largo plazo: convertirme en miel.",
    "Proyecto ultrasecreto: un chocolate que se templa solo cuando lo miras con cariño.",
    "Si el limón tiene pH 2, ¿cuál es el pH de un lunes? Necesito un potenciómetro emocional.",
    "Calculé que con todo el chuño de Puno apilado llegamos a la Luna. Me faltan datos de la Luna.",
    "Sueño con una quinua que se cocine sola y además te cuente un chiste. La segunda parte va lenta."
  ],
  lab: [
    "¿Y si imprimimos en 3D un molde de chocotejas con forma de vicuña? Ya lo diseñé… dos veces.",
    "Prototipo nº 314: una cuchara que te avisa si la sopa quema. Se llama Termi y es muy dramática.",
    "Mi impresora 3D trabaja toda la noche. Le estoy diseñando una tacita para su café de las 3 a. m."
  ],
  store: [
    "Con un sensor de color sé si un plátano está maduro. Con dos sensores, si está de buen humor.",
    "Conecté un ESP32 a mi plato. Ahora me llegan notificaciones: «otra vez atún, ingeniero».",
    "Mi termómetro favorito no mide el horno: mide mi entusiasmo. Hoy marca 100 °C."
  ],
  academy: [
    "Clase de hoy: por qué burbujea la gaseosa. Spoiler: el CO₂ también quiere salir de fiesta.",
    "En el curso de lácteos aprendes a hacer queso. Yo aprendí a comérmelo: nivel avanzado.",
    "Reto: explica la pasteurización sin decir «Pasteur». Yo dije «calorcito controlado» y aprobé."
  ],
  soluciones: [
    "Un manual BPM tan impecable que hasta mis bigotes se lavan las manos antes de entrar.",
    "Mi HACCP personal ya identificó el punto crítico de control: la refrigeradora a las 2 a. m.",
    "¿Tesis atascada? Llevo siete vidas buscando la hipótesis perfecta. Te presto una."
  ],
  digilab: [
    "Diseñé un sistema que sabe qué pollo salió del horno, a qué hora y con cuánto ají. Trazabilidad nivel gato.",
    "Un software de almacén tan ordenado que encontró el calcetín que perdí en 2019.",
    "Idea: una app de pollería que te avise «tu pollo va camino a la felicidad»."
  ],
  pixelab: [
    "Campaña viral: un queso andino con su propio TikTok. Ya tiene más seguidores que yo.",
    "Si un anuncio de picarones no te da hambre, no es un anuncio: es un experimento fallido.",
    "Mi gran idea de marketing: ponerle filtro dorado a la quinua. Ah, ya era dorada."
  ],
  proyectos: [
    "Pronto subiremos aquí el proyecto de la papa que se imprime sola. Confía en el proceso."
  ],
  contacto: [
    "Cuéntanos tu idea loca. Si mezcla alimentos y tecnología, ya me brillan los ojos."
  ]
};

const raiz = document.body;
const memo = {get: k => { try { return sessionStorage.getItem(k); } catch { return null; } },
              set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} }};
if (!raiz || memo.get("gato-off") === "1") return;

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const tactil = matchMedia("(hover: none)").matches;

/* Personajes. Los ojos están medidos en píxeles del dibujo original (w × h) */
const PJ = {
  gato: {nombre: "Gato ingeniero", w: 565, h: 1080, src: "assets/mascota/gato.webp",
    iris: ["#F7DB86", "#E3AB3C", "#B27416", "#4A2E08"], piel: "#CFC7BC",
    ojos: [{cx: 274, cy: 141, rx: 17.5, ry: 11.6, rot: 4, ix: 272, iy: 142},
           {cx: 346.5, cy: 144, rx: 16.5, ry: 12.2, rot: -4, ix: 346.5, iy: 144.5}]},
  gata: {nombre: "Gata ingeniera", w: 495, h: 978, src: "assets/mascota/gata.webp",
    iris: ["#E9C27A", "#B98336", "#7A4E1C", "#2E1C0A"], piel: "#D9D2CB",
    ojos: [{cx: 187.5, cy: 115, rx: 17, ry: 10.8, rot: 0, ix: 187, iy: 115},
           {cx: 250, cy: 116.5, rx: 17.5, ry: 10.4, rot: 0, ix: 249, iy: 115.5}]}
};
const R_IRIS = 10.5, MAXX = 6, MAXY = 3.5;

const ojoSVG = (q, o, i) => `
  <clipPath id="g${q}${i}"><ellipse cx="${o.cx}" cy="${o.cy}" rx="${o.rx}" ry="${o.ry}" transform="rotate(${o.rot} ${o.cx} ${o.cy})"/></clipPath>
  <g clip-path="url(#g${q}${i})">
    <rect x="${o.cx - 25}" y="${o.cy - 20}" width="50" height="40" fill="#EDE7DB"/>
    <g class="g-iris">
      <circle cx="${o.ix}" cy="${o.iy}" r="${R_IRIS}" fill="url(#gI${q})"/>
      <ellipse cx="${o.ix}" cy="${o.iy}" rx="3.6" ry="8.6" fill="#140C05"/>
      <circle cx="${o.ix - 2.6}" cy="${o.iy - 4.4}" r="2" fill="#fff"/>
    </g>
    <rect x="${o.cx - 25}" y="${o.cy - 20}" width="50" height="40" fill="url(#gS)"/>
    <rect class="g-parpado" x="${o.cx - 25}" y="${o.cy - 20}" width="50" height="40" fill="${PJ[q].piel}"/>
  </g>
  <ellipse cx="${o.cx}" cy="${o.cy}" rx="${o.rx}" ry="${o.ry}" transform="rotate(${o.rot} ${o.cx} ${o.cy})" fill="none" stroke="#24180E" stroke-width="2"/>`;

const figura = q => {
  const p = PJ[q];
  return `<button type="button" class="gato-cuerpo" data-q="${q}" style="--ar:${p.w / p.h}" aria-label="${p.nombre} de Yagrom. Toca para escuchar una idea loca" hidden>
    <span class="gato-pose">
      <img src="${p.src}" width="${p.w}" height="${p.h}" alt="" decoding="async">
      <svg class="gato-ojos" viewBox="0 0 ${p.w} ${p.h}" aria-hidden="true">
        <defs><radialGradient id="gI${q}" cx="50%" cy="55%" r="50%">${p.iris.map((c, i) => `<stop offset="${[0, .5, .86, 1][i]}" stop-color="${c}"/>`).join("")}</radialGradient></defs>
        ${p.ojos.map((o, i) => ojoSVG(q, o, i)).join("")}
      </svg>
    </span>
  </button>`;
};

const el = document.createElement("aside");
el.className = "gato";
el.dataset.estado = "oculto";
el.setAttribute("aria-label", "Mascotas de Yagrom");
el.innerHTML = `
  <svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <linearGradient id="gS" x1="0" y1="0" x2="0" y2="1">
      <stop offset=".28" stop-color="#1A1006" stop-opacity=".55"/><stop offset=".5" stop-color="#1A1006" stop-opacity="0"/>
    </linearGradient></defs></svg>
  <div class="gato-nube" role="status" aria-live="polite">
    <small class="gato-n"></small>
    <p class="gato-txt"></p>
    <button type="button" class="gato-otra">Otra idea loca</button>
  </div>
  <div class="gato-clip">${figura("gato")}${figura("gata")}</div>
  <div class="gato-ctrl">
    <button type="button" class="gato-min" aria-label="Esconder la mascota" title="Esconder">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg></button>
    <button type="button" class="gato-x" aria-label="Quitar las mascotas durante esta visita" title="Quitar">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button>
  </div>`;
raiz.appendChild(el);

const $ = s => el.querySelector(s);
const nube = $(".gato-nube"), txt = $(".gato-txt"), num = $(".gato-n");
const figs = {gato: $('[data-q="gato"]'), gata: $('[data-q="gata"]')};
let quien = Math.random() < .5 ? "gato" : "gata";
figs[quien].hidden = false;

/* Bolsas barajadas: no repite frase hasta agotar la lista */
const bolsas = {};
const sacar = k => {
  if (!bolsas[k] || !bolsas[k].length) bolsas[k] = FRASES[k].map((t, i) => ({t, i})).sort(() => Math.random() - .5);
  return bolsas[k].pop();
};
const OFFSET = {};
Object.keys(FRASES).reduce((n, k) => (OFFSET[k] = n, n + FRASES[k].length), 0);
const ruta = () => (location.hash.slice(1) || "inicio");
const elegir = k => {
  const usar = FRASES[k] && FRASES[k].length && Math.random() < .7 ? k : "general";
  const f = sacar(usar);
  return {texto: f.t, n: String(OFFSET[usar] + f.i + 1).padStart(2, "0")};
};

let estado = "oculto", tCerrar = 0, tAbrir = 0, ultimo = 0, bloqueado = false;
const set = e => { estado = e; el.dataset.estado = e; };
const hablar = (k = ruta()) => {
  if (bloqueado) return;
  const f = elegir(k);
  num.textContent = "Idea loca nº " + f.n;
  txt.textContent = f.texto;
  set("habla");
  ultimo = Date.now();
  clearTimeout(tCerrar);
  tCerrar = setTimeout(callar, 4500 + f.texto.length * 55);
  pestaneo();
};
const callar = () => { if (estado === "habla") set("asomado"); };
const programar = (ms, k) => { clearTimeout(tAbrir); tAbrir = setTimeout(() => hablar(k), ms); };

/* Turno: al cambiar de página, a veces entra el otro personaje */
function turno(despues) {
  const otro = quien === "gato" ? "gata" : "gato";
  if (Math.random() < .5) return despues();
  const antes = estado;
  set("oculto");
  setTimeout(() => {
    figs[quien].hidden = true; quien = otro; figs[quien].hidden = false;
    estado = antes; despues();
  }, reduce ? 0 : 650);
}

el.addEventListener("click", e => {
  if (arrastrado) { arrastrado = false; return; }
  if (e.target.closest(".gato-cuerpo, .gato-otra")) hablar();
});
$(".gato-min").addEventListener("click", () => {
  clearTimeout(tCerrar);
  if (libre) volverACasa();
  set("asomado");
});
$(".gato-x").addEventListener("click", () => {
  clearTimeout(tCerrar); clearTimeout(tAbrir); set("oculto");
  memo.set("gato-off", "1");
  setTimeout(() => el.remove(), 700);
});
nube.addEventListener("pointerenter", () => clearTimeout(tCerrar));
nube.addEventListener("pointerleave", () => { if (estado === "habla") tCerrar = setTimeout(callar, 3000); });
addEventListener("keydown", e => { if (e.key === "Escape" && estado === "habla") callar(); });

/* Cuándo aparece: NO al cargar (para no tapar lo que se lee). Aparece de repente cuando el
   visitante llega al final de la página, o si se queda quieto un buen rato. Una vez por página. */
let yaHablo = false, tQuieto = 0;
const QUIETO = 25000;
const alFinal = () => scrollY + innerHeight >= document.documentElement.scrollHeight - 160;
function revisar() {
  if (yaHablo || bloqueado) return;
  if (alFinal()) { yaHablo = true; clearTimeout(tQuieto); programar(reduce ? 300 : 900); }
}
function quieto() {
  clearTimeout(tQuieto);
  if (yaHablo) return;
  tQuieto = setTimeout(() => { if (!yaHablo && !bloqueado && !document.hidden) { yaHablo = true; hablar(); } }, QUIETO);
}
addEventListener("scroll", () => { revisar(); quieto(); }, {passive: true});
/* Páginas cortas (sin desplazamiento): basta con unos segundos */
function inicioPagina() {
  yaHablo = false; quieto();
  setTimeout(() => { if (!yaHablo && document.documentElement.scrollHeight <= innerHeight + 200) revisar(); }, 7000);
}
inicioPagina();
addEventListener("hashchange", () => {
  if (location.hash === "#pilares") return;
  clearTimeout(tAbrir); clearTimeout(tCerrar);
  if (estado === "habla") set("asomado");
  setTimeout(vigilar, 600);
  turno(() => { if (estado !== "oculto") set("asomado"); });
  inicioPagina();
});

/* No tapar formularios: si hay uno en pantalla, se esconde del todo */
const enVista = new Set();
const ioForm = "IntersectionObserver" in window && new IntersectionObserver(es => {
  es.forEach(e => e.isIntersecting ? enVista.add(e.target) : enVista.delete(e.target));
  const antes = bloqueado; bloqueado = enVista.size > 0;
  if (bloqueado && !antes) { clearTimeout(tCerrar); clearTimeout(tAbrir); set("oculto"); }
  if (!bloqueado && antes && yaHablo) set("asomado");
}, {rootMargin: "0px 0px -10% 0px"});
function vigilar() {
  if (!ioForm) return;
  ioForm.disconnect(); enVista.clear();
  if (bloqueado) { bloqueado = false; if (yaHablo) set("asomado"); }
  document.querySelectorAll("main form, #form").forEach(f => ioForm.observe(f));
}
setTimeout(vigilar, 800);

/* Arrastrar: toca o haz clic sostenido sobre la mascota y suéltala donde quieras.
   La posición se recuerda en este navegador. El botón "–" la devuelve a su sitio (sobre WhatsApp). */
const POS = "gato-pos";
let libre = false, arrastrado = false;
const leerPos = () => { try { return JSON.parse(localStorage.getItem(POS)); } catch { return null; } };
const guardarPos = v => { try { v ? localStorage.setItem(POS, JSON.stringify(v)) : localStorage.removeItem(POS); } catch {} };
function colocar(x, y) {
  const r = el.getBoundingClientRect();
  x = Math.max(4, Math.min(innerWidth - r.width - 4, x));
  y = Math.max(60, Math.min(innerHeight - r.height - 36, y));
  el.style.left = x + "px"; el.style.top = y + "px"; el.style.right = "auto"; el.style.bottom = "auto";
  el.dataset.lado = x + r.width / 2 < innerWidth / 2 ? "der" : "izq";
  el.dataset.v = y < 210 ? "abajo" : "arriba";
  return {x, y};
}
function soltarLibre(pos) {
  libre = true; el.dataset.libre = "1";
  colocar(pos.x * innerWidth, pos.y * innerHeight);
}
function volverACasa() {
  libre = false; delete el.dataset.libre; delete el.dataset.lado; delete el.dataset.v;
  el.style.left = el.style.top = el.style.right = el.style.bottom = "";
  guardarPos(null);
  $(".gato-min").title = "Esconder";
}
el.addEventListener("pointerdown", e => {
  const f = e.target.closest(".gato-cuerpo");
  if (!f || e.button > 0) return;
  const r = el.getBoundingClientRect(), ox = e.clientX - r.left, oy = e.clientY - r.top, x0 = e.clientX, y0 = e.clientY;
  let mov = false;
  const move = ev => {
    if (!mov && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 7) return;
    if (!mov) {
      mov = true; libre = true; el.dataset.libre = "1"; el.dataset.arrastre = "1";
      if (estado !== "habla") set("asomado");
      $(".gato-min").title = "Volver a su sitio";
    }
    colocar(ev.clientX - ox, ev.clientY - oy);
  };
  const up = () => {
    removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up);
    delete el.dataset.arrastre;
    if (mov) {
      arrastrado = true; setTimeout(() => arrastrado = false, 50);
      const r2 = el.getBoundingClientRect();
      guardarPos({x: r2.left / innerWidth, y: r2.top / innerHeight});
    }
  };
  addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up);
});
addEventListener("resize", () => { if (libre) { const p = leerPos(); if (p) colocar(p.x * innerWidth, p.y * innerHeight); } });
{ const p = leerPos(); if (p) { soltarLibre(p); $(".gato-min").title = "Volver a su sitio"; } }

/* Ojos que siguen al puntero (y el cuerpo se inclina un poquito hacia él) */
let mx = innerWidth / 2, my = innerHeight / 2, raf = 0;
const act = {gato: [{x: 0, y: 0}, {x: 0, y: 0}], gata: [{x: 0, y: 0}, {x: 0, y: 0}], lean: 0};
function mirar() {
  raf = 0;
  const p = PJ[quien], f = figs[quien], svg = f.querySelector(".gato-ojos");
  const r = svg.getBoundingClientRect();
  if (!r.width) return;
  const k = r.width / p.w, iris = f.querySelectorAll(".g-iris");
  const ease = reduce ? 1 : .3;
  let sigue = false;
  p.ojos.forEach((o, i) => {
    const ex = r.left + o.ix * k, ey = r.top + o.iy * k;
    const dx = mx - ex, dy = my - ey, d = Math.hypot(dx, dy) || 1;
    const g = Math.min(d / 200, 1);
    const tx = dx / d * MAXX * g, ty = dy / d * MAXY * g, a = act[quien][i];
    a.x += (tx - a.x) * ease; a.y += (ty - a.y) * ease;
    if (Math.abs(tx - a.x) > .05 || Math.abs(ty - a.y) > .05) sigue = true;
    iris[i].setAttribute("transform", `translate(${a.x.toFixed(2)} ${a.y.toFixed(2)})`);
  });
  if (!reduce) {
    const cx = r.left + r.width / 2;
    const tl = Math.max(-1, Math.min(1, (mx - cx) / 500)) * 3.5;
    act.lean += (tl - act.lean) * .2;
    if (Math.abs(tl - act.lean) > .02) sigue = true;
    f.querySelector(".gato-pose").style.transform = `rotate(${act.lean.toFixed(2)}deg)`;
  }
  if (sigue) raf = requestAnimationFrame(mirar);
}
const apuntar = (x, y) => { mx = x; my = y; if (!raf) raf = requestAnimationFrame(mirar); };
addEventListener("pointermove", e => apuntar(e.clientX, e.clientY), {passive: true});
addEventListener("pointerdown", e => apuntar(e.clientX, e.clientY), {passive: true});
/* En celular no hay puntero: mira a su alrededor de vez en cuando */
if (tactil && !reduce) setInterval(() => {
  if (estado === "oculto") return;
  apuntar(Math.random() * innerWidth, Math.random() * innerHeight * .8);
}, 2600);

/* Parpadeo */
function pestaneo() {
  if (reduce) return;
  figs[quien].querySelectorAll(".g-parpado").forEach(p => { p.classList.remove("on"); void p.getBBox(); p.classList.add("on"); });
}
if (!reduce) (function ciclo() {
  setTimeout(() => { if (estado !== "oculto" && !document.hidden) pestaneo(); ciclo(); }, 3500 + Math.random() * 4000);
})();
})();
