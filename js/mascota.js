/* Yagrom · Mascota: el gato ingeniero de alimentos
   Aparece asomándose en la esquina inferior izquierda, sigue el puntero con los ojos
   y suelta "ideas locas" de ciencia de alimentos en una nubecita.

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

/* Ojos: posición en el dibujo (px de la imagen de 415 × 442) */
const OJOS = [
  {cx: 119, cy: 141, rx: 17.5, ry: 11.6, rot: 4, ix: 117, iy: 142},
  {cx: 191.5, cy: 144, rx: 16.5, ry: 12.2, rot: -4, ix: 191.5, iy: 144.5}
];
const ojoSVG = (o, i) => `
  <clipPath id="gOjo${i}"><ellipse cx="${o.cx}" cy="${o.cy}" rx="${o.rx}" ry="${o.ry}" transform="rotate(${o.rot} ${o.cx} ${o.cy})"/></clipPath>
  <g clip-path="url(#gOjo${i})">
    <rect x="${o.cx - 25}" y="${o.cy - 20}" width="50" height="40" fill="#EDE7DB"/>
    <g class="g-iris" data-i="${i}">
      <circle cx="${o.ix}" cy="${o.iy}" r="13" fill="url(#gIris)"/>
      <ellipse class="g-pupila" cx="${o.ix}" cy="${o.iy}" rx="4.2" ry="10.5" fill="#140C05"/>
      <circle cx="${o.ix - 3}" cy="${o.iy - 5.5}" r="2.3" fill="#fff"/>
    </g>
    <rect x="${o.cx - 25}" y="${o.cy - 20}" width="50" height="40" fill="url(#gSombra)"/>
    <rect class="g-parpado" x="${o.cx - 25}" y="${o.cy - 20}" width="50" height="40" fill="#CFC7BC"/>
  </g>
  <ellipse cx="${o.cx}" cy="${o.cy}" rx="${o.rx}" ry="${o.ry}" transform="rotate(${o.rot} ${o.cx} ${o.cy})" fill="none" stroke="#24180E" stroke-width="2"/>`;

const el = document.createElement("aside");
el.className = "gato";
el.dataset.estado = "oculto";
el.setAttribute("aria-label", "Mascota de Yagrom");
el.innerHTML = `
  <div class="gato-nube" role="status" aria-live="polite">
    <small class="gato-n"></small>
    <p class="gato-txt"></p>
    <button type="button" class="gato-otra">Otra idea loca</button>
  </div>
  <button type="button" class="gato-cuerpo" aria-label="Gato ingeniero de Yagrom. Toca para escuchar una idea loca">
    <img src="assets/mascota/gato.webp" width="415" height="442" alt="" decoding="async">
    <svg class="gato-ojos" viewBox="0 0 415 442" aria-hidden="true">
      <defs>
        <radialGradient id="gIris" cx="50%" cy="55%" r="50%">
          <stop offset="0" stop-color="#F7DB86"/><stop offset=".5" stop-color="#E3AB3C"/>
          <stop offset=".86" stop-color="#B27416"/><stop offset="1" stop-color="#4A2E08"/>
        </radialGradient>
        <linearGradient id="gSombra" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".28" stop-color="#1A1006" stop-opacity=".55"/><stop offset=".5" stop-color="#1A1006" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${OJOS.map(ojoSVG).join("")}
    </svg>
  </button>
  <div class="gato-ctrl">
    <button type="button" class="gato-min" aria-label="Minimizar al gato" title="Minimizar">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg></button>
    <button type="button" class="gato-x" aria-label="Ocultar al gato durante esta visita" title="Ocultar">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button>
  </div>`;
raiz.appendChild(el);

const $ = s => el.querySelector(s);
const nube = $(".gato-nube"), txt = $(".gato-txt"), num = $(".gato-n");
const iris = [...el.querySelectorAll(".g-iris")], parpados = [...el.querySelectorAll(".g-parpado")];

/* Bolsas barajadas: no repite frase hasta agotar la lista */
const bolsas = {};
const sacar = k => {
  if (!bolsas[k] || !bolsas[k].length) {
    bolsas[k] = FRASES[k].map((t, i) => ({t, i})).sort(() => Math.random() - .5);
  }
  return bolsas[k].pop();
};
const OFFSET = {};
Object.keys(FRASES).reduce((n, k) => (OFFSET[k] = n, n + FRASES[k].length), 0);
const ruta = () => (location.hash.slice(1) || "inicio");
const elegir = k => {
  const propia = FRASES[k] && FRASES[k].length;
  const usar = propia && Math.random() < .7 ? k : "general";
  const f = sacar(usar);
  const total = OFFSET[usar] + f.i + 1;
  return {texto: f.t, n: String(total).padStart(2, "0")};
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
  tCerrar = setTimeout(callar, 5000 + f.texto.length * 60);
  pestaneo();
};
const callar = () => { if (estado === "habla") set("asomado"); };
const programar = (ms, k) => { clearTimeout(tAbrir); tAbrir = setTimeout(() => hablar(k), ms); };

$(".gato-cuerpo").addEventListener("click", () => estado === "habla" ? hablar() : hablar());
$(".gato-otra").addEventListener("click", () => hablar());
$(".gato-min").addEventListener("click", () => { clearTimeout(tCerrar); set("asomado"); });
$(".gato-x").addEventListener("click", () => {
  clearTimeout(tCerrar); clearTimeout(tAbrir); set("oculto");
  memo.set("gato-off", "1");
  setTimeout(() => el.remove(), 700);
});
/* Si lees la nube con el mouse encima, no se cierra */
nube.addEventListener("pointerenter", () => clearTimeout(tCerrar));
nube.addEventListener("pointerleave", () => { if (estado === "habla") tCerrar = setTimeout(callar, 3500); });
addEventListener("keydown", e => { if (e.key === "Escape" && estado === "habla") callar(); });

/* Primera aparición y cada cambio de página */
programar(reduce ? 1500 : 3200);
addEventListener("hashchange", () => {
  if (location.hash === "#pilares") return;
  if (estado === "habla") set("asomado");
  /* En celular es más discreto: al cambiar de página solo se asoma; habla si lo tocas */
  if (tactil) { clearTimeout(tAbrir); if (estado === "oculto" && !bloqueado) setTimeout(() => set("asomado"), 1400); }
  else programar(1400);
  setTimeout(vigilar, 600);
});

/* Por apartado: al llegar a un panel de pilar en la portada, comenta sobre él (máx. una vez cada 30 s) */
const vistos = new Set();
const ioPanel = "IntersectionObserver" in window && new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting || e.intersectionRatio < .6) return;
  const k = [...e.target.classList].find(c => c.startsWith("p-"))?.slice(2);
  if (!k || tactil || vistos.has(k) || Date.now() - ultimo < 30000 || estado === "oculto") return;
  vistos.add(k); hablar(k);
}), {threshold: [.6]});

/* No tapar formularios: si hay uno en pantalla, el gato se esconde */
const enVista = new Set();
const ioForm = "IntersectionObserver" in window && new IntersectionObserver(es => {
  es.forEach(e => e.isIntersecting ? enVista.add(e.target) : enVista.delete(e.target));
  const antes = bloqueado; bloqueado = enVista.size > 0;
  if (bloqueado && !antes) { clearTimeout(tCerrar); el.dataset.estado = "oculto"; }
  if (!bloqueado && antes) set(estado === "oculto" ? "asomado" : (estado === "habla" ? "asomado" : estado));
}, {rootMargin: "0px 0px -10% 0px"});
function vigilar() {
  if (!ioForm) return;
  ioForm.disconnect(); enVista.clear();
  if (bloqueado) { bloqueado = false; set(estado === "oculto" ? "oculto" : "asomado"); }
  document.querySelectorAll("main form, #form").forEach(f => ioForm.observe(f));
  if (ioPanel) { ioPanel.disconnect(); document.querySelectorAll("main .panel[class*='p-']").forEach(p => ioPanel.observe(p)); }
}
setTimeout(vigilar, 800);

/* Ojos que siguen al puntero */
const MAXX = 4.6, MAXY = 3;
let mx = innerWidth / 2, my = innerHeight / 2, act = [{x: 0, y: 0}, {x: 0, y: 0}], raf = 0;
const svg = $(".gato-ojos");
function mirar() {
  raf = 0;
  const r = svg.getBoundingClientRect();
  if (!r.width) return;
  const k = r.width / 415;
  let sigue = false;
  OJOS.forEach((o, i) => {
    const ex = r.left + o.ix * k, ey = r.top + o.iy * k;
    const dx = mx - ex, dy = my - ey, d = Math.hypot(dx, dy) || 1;
    const f = Math.min(d / 240, 1);
    const tx = dx / d * MAXX * f, ty = dy / d * MAXY * f;
    const a = act[i];
    a.x += (tx - a.x) * (reduce ? 1 : .35); a.y += (ty - a.y) * (reduce ? 1 : .35);
    if (Math.abs(tx - a.x) > .05 || Math.abs(ty - a.y) > .05) sigue = true;
    iris[i].setAttribute("transform", `translate(${a.x.toFixed(2)} ${a.y.toFixed(2)})`);
  });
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
  parpados.forEach(p => { p.classList.remove("on"); void p.getBBox(); p.classList.add("on"); });
}
if (!reduce) (function ciclo() {
  setTimeout(() => { if (estado !== "oculto" && !document.hidden) pestaneo(); ciclo(); }, 3500 + Math.random() * 4000);
})();
})();
