/* Yagrom Holdings · lógica del sitio
   Arma cada página a partir de config.js y contenido.js.
   Rutas: #inicio #nosotros #lab #store #academy #soluciones #proyectos #contacto */
{
const C = window.YAGROM_CONFIG, T = window.YAGROM_CONTENIDO, P = T.pilares;
const ORDEN = ["lab", "store", "academy", "soluciones"];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fono = n => String(n).replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3");
const wa = msg => `https://wa.me/${C.codigoPais}${C.whatsapp}` + (msg ? `?text=${encodeURIComponent(msg)}` : "");
const tbd = (v, txt = "Por confirmar") => v ? esc(v) : `<span class="tbd">${txt}</span>`;
const iso = k => `assets/logos/${k}-isotipo.svg`;

const ICON = {
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16 3c.4 2.4 1.9 4 4.5 4.2v3.4a8 8 0 0 1-4.4-1.4v6.6A5.8 5.8 0 1 1 10.3 10v3.5a2.4 2.4 0 1 0 2.4 2.3V3H16z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm5 6h4v2c.6-1.1 2-2.2 4-2.2 4 0 4.5 2.6 4.5 6V21h-4v-5.5c0-1.4 0-3.1-2-3.1s-2.3 1.5-2.3 3V21h-4z"/></svg>'
};
const NOMBRE_RED = {instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok", linkedin: "LinkedIn"};
const redes = k => Object.entries(C.redes[k] || {}).filter(([, u]) => u)
  .map(([r, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${ICON[r] || ""}${NOMBRE_RED[r] || r}</a>`).join("");

/* ---------- Bloques reutilizables ---------- */
const mv = (m, v, hz, alc) => `
  <div class="grid g2">
    <div class="mv rv"><h3>Misión</h3><p>${esc(m)}</p></div>
    <div class="mv rv"><h3>Visión</h3><p>${esc(v)}</p>${hz ? `<span class="hz">Meta ${hz} · ${esc(alc)}</span>` : ""}</div>
  </div>`;

const cta = (titulo, texto, boton, msg, cls = "btn-gold") => `
  <section class="cta"><div class="wrap rv">
    <h2>${titulo}</h2><p class="lead">${texto}</p>
    <a class="btn ${cls}" href="${wa(msg)}" target="_blank" rel="noopener">${boton}</a>
  </div></section>`;

const pcard = k => `
  <a class="pcard p-${k} rv" href="#${k}">
    <img src="${iso(k)}" alt="" width="72" height="80">
    <span class="area">${esc(P[k].area)}</span>
    <h3>${esc(P[k].nombre)}</h3>
    <p>${esc(P[k].frase)}</p>
    <span class="go">Ver ${esc(P[k].nombre.replace("Yagrom ", ""))} →</span>
  </a>`;

/* ---------- Páginas ---------- */
const PAGES = {};

PAGES.inicio = () => ({
  title: "Yagrom Holdings · Impresión 3D, instrumentación, cursos y asesoría en Juliaca, Puno",
  html: `
  <section class="hero"><div class="iso-bg"></div><div class="wrap">
    <div>
      <span class="loc">Juliaca · San Román · Puno</span>
      <h1>Tecnología que se aprende, <span>se crea</span> y se resuelve</h1>
      <p class="lead">${esc(T.holding.quienes)}</p>
      <div class="acts">
        <a class="btn btn-gold" href="#lab" id="verPilares">Conoce los cuatro pilares</a>
      </div>
    </div>
    <div class="stage">
      <div class="ring"></div><div class="ring ring2"></div>
      <img class="core" src="${iso("holdings")}" alt="Isotipo de Yagrom Holdings: una Y dentro de un cubo isométrico">
      ${ORDEN.map((k, i) => `<a class="orb o${i + 1} p-${k}" href="#${k}"><img src="${iso(k)}" alt=""><span>${esc(P[k].nombre.replace("Yagrom ", ""))}</span></a>`).join("")}
    </div>
  </div></section>

  <section id="pilares"><div class="wrap">
    <div class="rv"><span class="kick">Cuatro pilares, una sola corporación</span>
    <h2>Diseñamos, equipamos, enseñamos y acompañamos</h2>
    <p class="lead">Cada pilar tiene su especialidad, pero trabajan juntos. Elige por dónde empezar.</p></div>
    <div class="grid g4" style="margin-top:36px">${ORDEN.map(pcard).join("")}</div>
  </div></section>

  <section class="band"><div class="wrap">
    <div class="grid g2" style="align-items:center">
      <div class="rv"><span class="kick">Lo que nos diferencia</span>
        <h2>Ingenieros de alimentos que hacen tecnología</h2>
        <p class="lead">${esc(T.holding.diferencial)}</p>
        <p class="mute">${esc(T.holding.origen)}</p>
        <a class="link" href="#nosotros">Conoce nuestra misión y visión →</a>
      </div>
      <div class="rv">
        <div class="stats">
          <div class="stat"><b data-count="4">4</b><span>pilares de negocio</span></div>
          <div class="stat"><b data-count="${ORDEN.reduce((n, k) => n + P[k].servicios.length, 0)}">${ORDEN.reduce((n, k) => n + P[k].servicios.length, 0)}</b><span>servicios especializados</span></div>
        </div>
        <div class="stats" style="border-top:0">
          <div class="stat"><b data-count="2028">2028</b><span>meta de Lab en Juliaca y Puno</span></div>
          <div class="stat"><b data-count="2032">2032</b><span>meta de la corporación en la región sur</span></div>
        </div>
      </div>
    </div>
  </div></section>

  <section><div class="wrap">
    <div class="rv"><span class="kick">Una ruta completa</span>
    <h2>Del aula al prototipo, del prototipo a la tesis</h2>
    <p class="lead">Un estudiante puede llevar un curso en Academy, fabricar su prototipo en Lab, comprar sus sensores en Store y recibir acompañamiento en su tesis con Soluciones. Todo con el mismo equipo.</p></div>
    <div class="ruta rv">${T.holding.ruta.map(([k, v, d]) => `<a class="p-${k}" href="#${k}"><small>${esc(P[k].nombre)}</small><b>${v}</b><p>${esc(d)}</p></a>`).join("")}</div>
  </div></section>

  <section class="band"><div class="wrap grid g2" style="align-items:center">
    <div class="rv"><span class="kick">Desde Juliaca para el sur del Perú</span>
      <h2>Cerca de ti, en Puno</h2>
      <p class="lead">Impresión 3D en Juliaca, sensores para la industria alimentaria, cursos aplicados y asesoría de tesis en Puno, con atención directa por WhatsApp.</p>
    </div>
    <div class="grid g2 rv">
      ${ORDEN.map(k => `<div class="card p-${k}" style="border-left:3px solid var(--ac)"><h3 style="color:var(--ac);font-size:15px">${esc(P[k].nombre)}</h3><p>Meta ${P[k].horizonte}: ${esc(P[k].alcance)}</p></div>`).join("")}
    </div>
  </div></section>

  ${cta("¿Tienes una idea, un proyecto o una tesis?", "Cuéntanos qué necesitas y te derivamos al pilar indicado.", "Escríbenos por WhatsApp", "Hola Yagrom Holdings, quiero hacer una consulta.")}`
});

PAGES.nosotros = () => ({
  title: "Nosotros · Yagrom Holdings, Juliaca",
  html: `
  <section class="hero" style="padding-bottom:56px"><div class="iso-bg"></div><div class="wrap" style="grid-template-columns:1fr">
    <div><span class="kick">Nosotros</span>
    <h1>Ingeniería aplicada, hecha en Juliaca</h1>
    <p class="lead">${esc(T.holding.quienes)}</p>
    <p class="mute">${esc(T.holding.origen)}</p></div>
  </div></section>

  <section><div class="wrap">${mv(T.holding.mision, T.holding.vision, "2032", "Región sur del Perú")}</div></section>

  <section class="band"><div class="wrap">
    <div class="rv"><span class="kick">Valores</span><h2>Cómo trabajamos</h2></div>
    <div class="grid g3" style="margin-top:28px">${T.holding.valores.map(([v, d]) => `<div class="card rv"><h3 style="color:var(--gold2)">${esc(v)}</h3><p>${esc(d)}</p></div>`).join("")}</div>
  </div></section>

  <section><div class="wrap">
    <div class="rv"><span class="kick">Equipo</span><h2>Socios fundadores</h2>
    <p class="lead">Ingenieros de industrias alimentarias de la Universidad Nacional de Juliaca.</p>
    <p><span class="tbd">Por confirmar: nombres, cargos y fotos reales del equipo</span></p></div>
    <div class="team" style="margin-top:24px">
      ${["Gerencia General", "Yagrom Lab", "Yagrom Store", "Yagrom Academy", "Yagrom Soluciones"].map(r => `<div class="member rv"><div class="avatar"><img src="${iso("holdings")}" alt=""></div><h3>Nombre por confirmar</h3><p class="mute" style="margin:0">${r}</p></div>`).join("")}
    </div>
  </div></section>

  <section class="band"><div class="wrap">
    <div class="rv"><span class="kick">Organización</span><h2>Organigrama y flujo de atención</h2>
    <p class="lead">Así se organiza la corporación y así recorre un pedido desde que llega por WhatsApp hasta la entrega.</p></div>
    <div class="tabs" role="tablist">
      <button role="tab" aria-selected="true" data-chart="organigrama">Organigrama</button>
      <button role="tab" aria-selected="false" data-chart="flujograma">Flujo de un pedido</button>
    </div>
    <div class="chart rv" id="chart" role="tabpanel"><p class="mute" style="padding:20px">Cargando…</p></div>
  </div></section>

  ${cta("¿Quieres trabajar con nosotros?", "Escríbenos y conversemos sobre tu proyecto.", "Escríbenos por WhatsApp", "Hola Yagrom Holdings, quiero conversar sobre un proyecto.")}`
});

const pilarPage = k => () => {
  const p = P[k];
  const extra = {
    lab: `
    <section class="band"><div class="wrap dmx">
      <div class="logo rv"><img src="assets/logos/dayamix-endoso.webp" alt="DAYAMIX 3D, una marca de Yagrom Lab" width="1024" height="613" loading="lazy"></div>
      <div class="rv"><span class="kick">Nuestra marca comercial</span>
        <h2>DAYAMIX 3D</h2>
        <p class="lead">Tu idea, en todos los colores. DAYAMIX 3D es la cara de Yagrom Lab ante el público: juguetes, recordatorios, regalos personalizados y piezas a medida, impresos en Juliaca.</p>
        <div class="social">${redes("dayamix")}</div>
      </div>
    </div></section>`,
    store: `
    <section class="band"><div class="wrap grid g2" style="align-items:center">
      <div class="rv"><span class="kick">Así funciona un sensor de color</span>
        <h2>El color de la madurez, en números</h2>
        <p class="lead">Nuestros sensores y sistemas de visión artificial traducen el color de un fruto a valores medibles en RGB, CIELAB y HSV. Mueve el control para ver cómo cambian.</p>
        <p class="mute" style="font-size:14px">Demostración ilustrativa: los valores se calculan en tu pantalla, no provienen de un equipo real.</p>
      </div>
      <div class="card rv">
        <div class="lab-demo">
          <div class="fruit" id="fruit" role="img" aria-label="Fruto que cambia de color"></div>
          <div>
            <label for="mad" style="font-weight:700">Grado de maduración: <span id="madTxt">verde</span></label>
            <input type="range" id="mad" min="0" max="100" value="15">
            <div class="readout">
              <div><small>RGB</small><output id="oRGB"></output></div>
              <div><small>CIELAB</small><output id="oLAB"></output></div>
              <div><small>HSV</small><output id="oHSV"></output></div>
            </div>
          </div>
        </div>
      </div>
    </div></section>`,
    academy: `<div class="wrap"><div class="note rv"><b>Modalidad</b><span>${esc(p.nota)}</span></div></div>`,
    soluciones: `<div class="wrap"><div class="note rv"><b>Compromiso</b><span>${esc(p.nota)}</span></div></div>`
  }[k];
  const red = redes(k);
  return {
    title: p.seoTitulo, desc: p.seoDesc, cls: `p-${k}`,
    html: `
    <section class="phero"><div class="iso-bg"></div><div class="wrap">
      <div>
        <span class="kick">${esc(p.nombre)} · ${esc(p.area)}</span>
        <h1>${esc(p.titular)}</h1>
        <p class="frase">${esc(p.frase)}</p>
        <p class="lead">${esc(p.descripcion)}</p>
        <div class="acts" style="margin-top:24px"><a class="btn btn-ac" href="${wa(p.mensaje)}" target="_blank" rel="noopener">${esc(p.cta)}</a></div>
      </div>
      <img class="logo" src="${iso(k)}" alt="Isotipo de ${esc(p.nombre)}">
    </div></section>

    <section><div class="wrap">
      <div class="rv"><span class="kick">Servicios</span><h2>Qué hacemos en ${esc(p.nombre.replace("Yagrom ", ""))}</h2></div>
      <div class="grid g3" style="margin-top:28px">${p.servicios.map(([t, d]) => `<div class="card svc rv"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div>
    </div>
    ${k === "academy" || k === "soluciones" ? extra : ""}
    </section>

    ${k === "lab" || k === "store" ? extra : ""}

    <section${k === "lab" || k === "store" ? "" : ' class="band"'}><div class="wrap">
      ${mv(p.mision, p.vision, p.horizonte, p.alcance)}
      <div class="rv" style="margin-top:36px">
        ${red ? `<h3>Síguenos</h3><div class="social">${red}</div>` : `<p class="mute">Redes sociales de ${esc(p.nombre)}: <span class="tbd">próximamente</span></p>`}
        <h3 style="margin-top:28px">Los otros pilares</h3>
        <div class="otros">${ORDEN.filter(o => o !== k).map(o => `<a class="p-${o}" href="#${o}"><img src="${iso(o)}" alt="">${esc(P[o].nombre)}</a>`).join("")}</div>
      </div>
    </div></section>

    ${cta(`Hablemos de tu ${{lab: "pieza", store: "equipo", academy: "formación", soluciones: "proyecto"}[k]}`, "Respondemos por WhatsApp. Cuéntanos qué necesitas y te damos una propuesta.", esc(p.cta), p.mensaje, "btn-ac")}`
  };
};
ORDEN.forEach(k => PAGES[k] = pilarPage(k));

PAGES.proyectos = () => ({
  title: "Proyectos · Yagrom Holdings",
  html: `
  <section><div class="wrap">
    <span class="kick">Portafolio</span><h1>Proyectos</h1>
    <p class="lead">Trabajos de los cuatro pilares. Filtra por área.</p>
    <p><span class="tbd">Espacios reservados: aquí irán las fotos y descripciones de trabajos reales</span></p>
    <div class="filters" role="group" aria-label="Filtrar por pilar">
      <button aria-pressed="true" data-f="todos">Todos</button>
      ${ORDEN.map(k => `<button class="p-${k}" aria-pressed="false" data-f="${k}">${esc(P[k].nombre.replace("Yagrom ", ""))}</button>`).join("")}
    </div>
    <div class="grid g3" id="projs">
      ${T.proyectos.map(([k, t]) => `<article class="proj p-${k}" data-k="${k}"><div class="ph"><em>Foto por publicar</em><img src="${iso(k)}" alt=""></div><div class="t"><small>${esc(P[k].nombre)}</small><h3>${esc(t)}</h3></div></article>`).join("")}
    </div>
  </div></section>
  ${cta("¿Quieres que tu proyecto esté aquí?", "Cuéntanos tu idea y empecemos.", "Escríbenos por WhatsApp", "Hola Yagrom Holdings, tengo un proyecto.")}`
});

PAGES.contacto = () => {
  const e = C.empresa;
  return {
    title: "Contacto · Yagrom Holdings, Juliaca, Puno",
    html: `
  <section><div class="wrap">
    <span class="kick">Contacto</span><h1>Conversemos</h1>
    <p class="lead">Escríbenos y te derivamos al pilar indicado. La forma más rápida es WhatsApp.</p>
    <div class="contact" style="margin-top:32px">
      <form class="card" id="form" novalidate>
        <h2 style="font-size:24px">Envíanos tu consulta</h2>
        <p class="mute" style="font-size:15px">Al presionar el botón se abre WhatsApp con tu mensaje listo para enviar.</p>
        <div class="f"><label for="fNom">Nombre</label><input id="fNom" autocomplete="name" required></div>
        <div class="f"><label for="fPil">¿Con qué te ayudamos?</label>
          <select id="fPil">${ORDEN.map(k => `<option value="${k}">${esc(P[k].nombre)} · ${esc(P[k].area)}</option>`).join("")}<option value="holdings">Otro tema</option></select></div>
        <div class="f"><label for="fMsg">Mensaje</label><textarea id="fMsg" placeholder="Cuéntanos qué necesitas, para cuándo y en qué cantidad."></textarea></div>
        <a class="btn btn-gold" id="fSend" href="${wa()}" target="_blank" rel="noopener">Enviar por WhatsApp</a>
      </form>
      <div class="grid" style="gap:20px">
        <div class="card">
          <h3>WhatsApp y llamadas</h3>
          <p style="font-size:24px;font-weight:800;color:var(--ink);margin:6px 0 12px">${fono(C.whatsapp)}</p>
          <a class="link" href="${wa("Hola Yagrom Holdings")}" target="_blank" rel="noopener">Abrir chat →</a>
        </div>
        <div class="card">
          <h3>Formas de pago</h3>
          <p>Válidas para los cuatro pilares.</p>
          <div class="pay"><div><small>Yape</small><b>${fono(C.pagos.yape.numero)}</b>${C.pagos.yape.titular ? `<small>${esc(C.pagos.yape.titular)}</small>` : ""}</div><button class="copy" data-copy="${esc(C.pagos.yape.numero)}">Copiar</button></div>
          <div class="pay"><div><small>Plin</small><b>${fono(C.pagos.plin.numero)}</b>${C.pagos.plin.titular ? `<small>${esc(C.pagos.plin.titular)}</small>` : ""}</div><button class="copy" data-copy="${esc(C.pagos.plin.numero)}">Copiar</button></div>
          ${C.pagos.cuentas.map(c => `<div class="pay"><div><small>${esc(c.banco)} · ${esc(c.tipo)}</small><b>${esc(c.numero)}</b>${c.cci ? `<small>CCI ${esc(c.cci)}</small>` : ""}</div><button class="copy" data-copy="${esc(c.numero)}">Copiar</button></div>`).join("")}
        </div>
        <div class="card">
          <h3>Datos de la empresa</h3>
          <dl class="data">
            <dt>Ubicación</dt><dd>${esc(e.ciudad)}, ${esc(e.provincia)}, ${esc(e.region)}</dd>
            <dt>Dirección</dt><dd>${tbd(e.direccion)}</dd>
            <dt>Correo</dt><dd>${e.correo ? `<a href="mailto:${esc(e.correo)}">${esc(e.correo)}</a>` : tbd("")}</dd>
            <dt>RUC</dt><dd>${tbd(e.ruc)}</dd>
            <dt>Horario</dt><dd>${tbd(e.horario)}</dd>
          </dl>
        </div>
        <div class="card">
          <h3>Redes de DAYAMIX 3D</h3>
          <div class="social">${redes("dayamix")}</div>
          <p style="margin-top:14px;font-size:14px">Las redes de Holdings, Store, Academy y Soluciones: <span class="tbd">próximamente</span></p>
        </div>
      </div>
    </div>
  </div></section>`
  };
};

/* ---------- Pie de página ---------- */
document.getElementById("pie").innerHTML = `
  <div class="wrap">
    <div class="fgrid">
      <div><img src="assets/logos/holdings-horizontal.svg" alt="Yagrom Holdings" style="height:56px;width:auto;margin-bottom:14px">
        <p class="mute">${esc(C.empresa.lema)}.<br>${esc(C.empresa.ciudad)}, ${esc(C.empresa.region)}, ${esc(C.empresa.pais)}.</p></div>
      <div><h4>Pilares</h4><ul>${ORDEN.map(k => `<li><a href="#${k}">${esc(P[k].nombre)}</a></li>`).join("")}</ul></div>
      <div><h4>Corporación</h4><ul><li><a href="#nosotros">Nosotros</a></li><li><a href="#proyectos">Proyectos</a></li><li><a href="#contacto">Contacto</a></li></ul></div>
      <div><h4>Contacto</h4><ul>
        <li><a href="${wa()}" target="_blank" rel="noopener">WhatsApp ${fono(C.whatsapp)}</a></li>
        <li><a href="#contacto">Yape ${fono(C.pagos.yape.numero)}</a></li>
        <li><a href="#contacto">Plin ${fono(C.pagos.plin.numero)}</a></li>
        ${Object.entries(C.redes.dayamix).filter(([, u]) => u).map(([r, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">DAYAMIX en ${NOMBRE_RED[r]}</a></li>`).join("")}
      </ul></div>
    </div>
    <div class="legal"><span>© ${new Date().getFullYear()} ${esc(C.empresa.razonSocial || C.empresa.nombre)} · RUC ${C.empresa.ruc ? esc(C.empresa.ruc) : "por confirmar"}</span><span>Juliaca · Puno · Perú</span></div>
  </div>`;

/* ---------- Comportamiento ---------- */
const main = document.getElementById("contenido");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const metaDesc = document.querySelector('meta[name="description"]');
const defDesc = metaDesc.content;
const toast = document.getElementById("toast");
const say = t => { toast.textContent = t; toast.classList.add("on"); setTimeout(() => toast.classList.remove("on"), 1800); };

const revealObs = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in"); revealObs.unobserve(e.target);
  e.target.querySelectorAll("[data-count]").forEach(countUp);
}), {threshold: .12});

function countUp(el) {
  const to = +el.dataset.count, from = to > 1000 ? to - 30 : 0, t0 = performance.now(), d = 1400;
  if (reduce) { el.textContent = to; return; }
  const step = t => { const k = Math.min(1, (t - t0) / d), e = 1 - (1 - k) ** 3; el.textContent = Math.round(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* Conversión de color para la demo de Store */
function rgb2lab(r, g, b) {
  const f = c => { c /= 255; return c > .04045 ? ((c + .055) / 1.055) ** 2.4 : c / 12.92; };
  const R = f(r), G = f(g), B = f(b);
  let x = (R * .4124 + G * .3576 + B * .1805) / .95047, y = R * .2126 + G * .7152 + B * .0722, z = (R * .0193 + G * .1192 + B * .9505) / 1.08883;
  const h = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  x = h(x); y = h(y); z = h(z);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
function rgb2hsv(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = Math.round(h * 60); if (h < 0) h += 360;
  return [h, mx ? d / mx * 100 : 0, mx * 100];
}
function initDemo() {
  const s = document.getElementById("mad"); if (!s) return;
  const stops = [[86, 160, 60], [170, 190, 50], [235, 170, 40], [225, 90, 35], [190, 30, 30]];
  const names = ["verde", "pintón", "amarillo", "naranja", "maduro"];
  const upd = () => {
    const v = s.value / 100 * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(v)), t = v - i;
    const [r, g, b] = stops[i].map((c, j) => Math.round(c + (stops[i + 1][j] - c) * t));
    document.getElementById("fruit").style.background = `radial-gradient(circle at 35% 30%, rgb(${Math.min(255, r + 50)},${Math.min(255, g + 50)},${Math.min(255, b + 40)}), rgb(${r},${g},${b}) 55%)`;
    const [L, A, B] = rgb2lab(r, g, b), [H, S, V] = rgb2hsv(r, g, b);
    document.getElementById("oRGB").textContent = `${r}, ${g}, ${b}`;
    document.getElementById("oLAB").textContent = `L ${L.toFixed(0)} · a ${A.toFixed(0)} · b ${B.toFixed(0)}`;
    document.getElementById("oHSV").textContent = `${H}°, ${S.toFixed(0)}%, ${V.toFixed(0)}%`;
    document.getElementById("madTxt").textContent = names[Math.round(v)];
  };
  s.addEventListener("input", upd); upd();
}

const chartCache = {};
async function showChart(name) {
  const box = document.getElementById("chart"); if (!box) return;
  document.querySelectorAll(".tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.chart === name));
  try {
    chartCache[name] = chartCache[name] || await (await fetch(`assets/organigrama/${name}.svg`)).text();
    box.innerHTML = chartCache[name].replace(/^<\?xml[^>]*>\s*/, "");
  } catch (e) { box.innerHTML = '<p class="mute" style="padding:20px">No se pudo cargar el diagrama.</p>'; }
}

function wireForm() {
  const f = document.getElementById("form"); if (!f) return;
  const upd = () => {
    const k = f.fPil.value, nom = f.fNom.value.trim(), msg = f.fMsg.value.trim();
    const dest = k === "holdings" ? "Yagrom Holdings" : P[k].nombre;
    document.getElementById("fSend").href = wa(`Hola ${dest}${nom ? `, soy ${nom}` : ""}.${msg ? " " + msg : ""}`);
  };
  f.addEventListener("input", upd); f.addEventListener("submit", e => e.preventDefault()); upd();
}

function render() {
  let id = location.hash.slice(1) || "inicio";
  if (!PAGES[id]) id = "inicio";
  const pg = PAGES[id]();
  main.innerHTML = pg.html;
  document.title = pg.title;
  metaDesc.content = pg.desc || defDesc;
  document.body.className = pg.cls || "";
  document.querySelectorAll("nav a").forEach(a => a.getAttribute("href") === "#" + id ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  const fl = document.getElementById("wa");
  fl.href = wa(ORDEN.includes(id) ? P[id].mensaje : "Hola Yagrom Holdings, quiero hacer una consulta.");
  nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false");
  window.scrollTo({top: 0, behavior: "instant"});
  main.querySelectorAll(".rv").forEach(el => reduce ? el.classList.add("in") : revealObs.observe(el));
  if (reduce) main.querySelectorAll("[data-count]").forEach(countUp);
  initDemo(); wireForm();
  if (id === "nosotros") showChart("organigrama");
  const vp = document.getElementById("verPilares");
  if (vp) vp.addEventListener("click", e => { e.preventDefault(); document.getElementById("pilares").scrollIntoView({behavior: reduce ? "auto" : "smooth"}); });
}

const nav = document.getElementById("nav"), menuBtn = document.getElementById("menuBtn");
menuBtn.addEventListener("click", () => { const o = nav.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", o); });

main.addEventListener("click", async e => {
  const c = e.target.closest("[data-copy]");
  if (c) { try { await navigator.clipboard.writeText(c.dataset.copy); say("Número copiado"); } catch { say(c.dataset.copy); } }
  const t = e.target.closest("[data-chart]"); if (t) showChart(t.dataset.chart);
  const f = e.target.closest("[data-f]");
  if (f) {
    const k = f.dataset.f;
    document.querySelectorAll("[data-f]").forEach(b => b.setAttribute("aria-pressed", b === f));
    document.querySelectorAll("#projs .proj").forEach(p => p.hidden = !(k === "todos" || p.dataset.k === k));
  }
});

/* Inclinación suave de las tarjetas de pilar con el mouse */
main.addEventListener("pointermove", e => {
  const c = e.target.closest(".pcard"); if (!c || reduce || e.pointerType !== "mouse") return;
  const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  c.style.transform = `translateY(-6px) perspective(700px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg)`;
});
main.addEventListener("pointerout", e => { const c = e.target.closest(".pcard"); if (c && !c.contains(e.relatedTarget)) c.style.transform = ""; });

addEventListener("hashchange", render);
render();
}
