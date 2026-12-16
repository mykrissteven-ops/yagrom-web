/* Yagrom · Contador de vistas escondido
   Cuenta visitas y páginas vistas con Abacus (servicio gratuito de contadores, sin cookies ni datos personales:
   solo suma números). El panel está escondido: en cualquier página, baja hasta el final y haz 5 clics seguidos
   sobre el texto «© 2026 Yagrom Holdings» (abajo a la izquierda). Se abre una ventanita: escribe el código y Enter.
   (También funciona con 5 clics en la etiqueta «Contacto» sobre el título de la página Contacto.)
   - Para no contar tus propias visitas, marca la casilla dentro del panel (vale para ese navegador).
   - El código no distingue mayúsculas. No se guarda en texto plano: aquí solo está su huella SHA-256. Para cambiarlo, pídeselo a Claude.
   - Ojo: los números en sí no son secretos para alguien que lea el código del sitio; el panel solo los esconde. */
(() => {
"use strict";
const API = "https://abacus.jasoncameron.dev", NS = "yagrom-holdings-web";
const HUELLA = "72f818ffe755dc1a79b060a0fea2b8ffd050dd9bf7f06528203cf9704df77803";
const PAGINAS = [["inicio", "Inicio"], ["nosotros", "Nosotros"], ["lab", "Lab"], ["store", "Store"], ["academy", "Academy"],
  ["soluciones", "Soluciones"], ["digilab", "Digi Lab"], ["pixelab", "Pixelab"], ["proyectos", "Proyectos"], ["contacto", "Contacto"]];

const ls = {get: k => { try { return localStorage.getItem(k); } catch { return null; } },
            set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} }};
const ss = {get: k => { try { return sessionStorage.getItem(k); } catch { return null; } },
            set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} }};
const p2 = n => String(n).padStart(2, "0");
const dia = d => `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}`;
const mes = d => `${d.getFullYear()}${p2(d.getMonth() + 1)}`;
const ruta = () => { const r = location.hash.slice(1) || "inicio"; return PAGINAS.some(p => p[0] === r) ? r : "inicio"; };

/* --- Contar --- */
const hit = k => fetch(`${API}/hit/${NS}/${k}`, {mode: "cors", keepalive: true}).catch(() => {});
const noContar = () => ls.get("yagrom-no-contar") === "1";
function contarVista() {
  if (noContar()) return;
  hit("vistas"); hit("pag-" + ruta());
}
if (!noContar() && !ss.get("yagrom-visita")) {
  ss.set("yagrom-visita", "1");
  const hoy = new Date();
  hit("visitas"); hit("dia-" + dia(hoy)); hit("mes-" + mes(hoy));
}
contarVista();
addEventListener("hashchange", () => { if (location.hash !== "#pilares") contarVista(); });

/* --- Entrada escondida: 5 clics seguidos en el © del pie de página (o en la etiqueta «Contacto») --- */
let toques = 0, tToques = 0;
document.addEventListener("click", e => {
  const enPie = e.target.closest("#pie .legal span:first-child");
  const enKick = ruta() === "contacto" && e.target.closest("main .phero .kick");
  if (!enPie && !enKick) return;
  toques++; clearTimeout(tToques); tToques = setTimeout(() => toques = 0, 6000);
  if (toques >= 5) { toques = 0; pedirCodigo(); }
});

async function sha(t) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
}

const caja = document.createElement("div");
caja.className = "cnt";
caja.hidden = true;
caja.innerHTML = `<div class="cnt-in" role="dialog" aria-modal="true" aria-labelledby="cntT"><button type="button" class="cnt-x" aria-label="Cerrar">×</button><div class="cnt-body"></div></div>`;
document.body.appendChild(caja);
const cuerpo = caja.querySelector(".cnt-body");
const cerrar = () => { caja.hidden = true; };
caja.addEventListener("click", e => { if (e.target === caja || e.target.closest(".cnt-x")) cerrar(); });
addEventListener("keydown", e => { if (e.key === "Escape" && !caja.hidden) cerrar(); });

function pedirCodigo() {
  if (ss.get("yagrom-panel") === "1") return mostrarPanel();
  cuerpo.innerHTML = `<h2 id="cntT">Acceso privado</h2><form class="cnt-pin"><label for="cntPin">Código</label>
    <input id="cntPin" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="40"><button class="btn btn-gold" type="submit">Entrar</button>
    <p class="cnt-err" aria-live="polite"></p></form>`;
  caja.hidden = false;
  const f = cuerpo.querySelector("form"), i = f.querySelector("input");
  i.focus();
  f.addEventListener("submit", async e => {
    e.preventDefault();
    if (await sha("yagrom:" + i.value.trim().toLowerCase()) === HUELLA) { ss.set("yagrom-panel", "1"); mostrarPanel(); }
    else { f.querySelector(".cnt-err").textContent = "Código incorrecto."; i.select(); }
  });
}

const leer = k => fetch(`${API}/get/${NS}/${k}`, {mode: "cors"}).then(r => r.ok ? r.json() : {value: 0}).then(j => +j.value || 0).catch(() => null);
const num = n => n == null ? "—" : n.toLocaleString("es-PE");
const barras = filas => {
  const max = Math.max(1, ...filas.map(f => f[1] || 0));
  return filas.map(([t, v]) => `<div class="cnt-fila"><span>${t}</span><i><b style="width:${((v || 0) / max * 100).toFixed(1)}%"></b></i><em>${num(v)}</em></div>`).join("");
};

async function mostrarPanel() {
  caja.hidden = false;
  cuerpo.innerHTML = `<h2 id="cntT">Estadísticas del sitio</h2><p class="cnt-sub">Cargando…</p>`;
  const hoy = new Date(), dias = [];
  for (let i = 6; i >= 0; i--) { const d = new Date(hoy); d.setDate(hoy.getDate() - i); dias.push(d); }
  const nomDia = d => d.toLocaleDateString("es-PE", {weekday: "short", day: "numeric"});
  const [visitas, vistas, mesN, ...resto] = await Promise.all([
    leer("visitas"), leer("vistas"), leer("mes-" + mes(hoy)),
    ...dias.map(d => leer("dia-" + dia(d))), ...PAGINAS.map(p => leer("pag-" + p[0]))
  ]);
  const porDia = resto.slice(0, 7), porPag = resto.slice(7);
  const caido = visitas == null && vistas == null;
  cuerpo.innerHTML = `<h2 id="cntT">Estadísticas del sitio</h2>
    ${caido ? `<p class="cnt-err">No se pudo conectar con el servicio de conteo. Prueba otra vez en unos minutos.</p>` : ""}
    <div class="cnt-kpis">
      <div><b>${num(visitas)}</b><span>visitas</span></div>
      <div><b>${num(vistas)}</b><span>páginas vistas</span></div>
      <div><b>${num(porDia[6])}</b><span>visitas hoy</span></div>
      <div><b>${num(mesN)}</b><span>visitas este mes</span></div>
    </div>
    <h3>Últimos 7 días</h3>${barras(dias.map((d, i) => [nomDia(d), porDia[i]]))}
    <h3>Páginas más vistas</h3>${barras(PAGINAS.map((p, i) => [p[1], porPag[i]]).sort((a, b) => (b[1] || 0) - (a[1] || 0)))}
    <label class="cnt-chk"><input type="checkbox" ${noContar() ? "checked" : ""}> No contar mis visitas en este navegador</label>
    <p class="cnt-sub">Una visita es una persona que entra (se cuenta una vez por sesión). Los días usan la fecha del visitante.</p>`;
  cuerpo.querySelector(".cnt-chk input").addEventListener("change", e => ls.set("yagrom-no-contar", e.target.checked ? "1" : null));
  cuerpo.querySelector(".cnt-x, h2")?.focus?.();
}
})();
