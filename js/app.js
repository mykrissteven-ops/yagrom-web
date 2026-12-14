/* Yagrom Holdings · lógica del sitio (v2)
   Arma cada página a partir de config.js y contenido.js.
   Rutas: #inicio #nosotros #lab #store #academy #soluciones #digilab #pixelab #proyectos #contacto
   Animaciones: GSAP + ScrollTrigger (js/vendor). Si no cargan, todo se ve igual pero sin movimiento. */
{
const C = window.YAGROM_CONFIG, T = window.YAGROM_CONTENIDO, P = T.pilares, IC = window.YAGROM_ICONOS || {};
const ORDEN = ["lab", "store", "academy", "soluciones", "digilab", "pixelab"];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fono = n => String(n).replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3");
const M = C.mensajes || {};
const fill = (t, v = {}) => String(t || "").replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "").replace(/\s+/g, " ").trim();
const msgDe = k => M[k] || (P[k] && P[k].mensaje) || M.general;
const marca = k => k === "lab" ? "DAYAMIX 3D (Yagrom Lab)" : (P[k] ? P[k].nombre : "Yagrom Holdings");
const wa = msg => `https://wa.me/${C.codigoPais}${C.whatsapp}` + (msg ? `?text=${encodeURIComponent(msg)}` : "");
const iso = k => `assets/marca/${k}.webp`;
const isoS = k => `assets/marca/${k}-sm.webp`;
const abs = u => new URL(u, location.href).href;
/* Fondo animado (imagen isométrica de cada marca): se mueve lento, reacciona al mouse y al desplazamiento */
const fondo = k => `<div class="bgfx" aria-hidden="true" style="--img:url('${abs(`assets/fondos/${k}${innerWidth < 900 ? "-m" : ""}.webp`)}')"><i></i><div class="motes">${Array.from({length: innerWidth < 900 ? 7 : 12}, (_, i) => `<b style="--x:${(i * 53) % 100}%;--d:${9 + (i * 7) % 9}s;--t:-${(i * 3.1) % 12}s;--s:${4 + (i * 5) % 7}px"></b>`).join("")}</div></div>`;
const corto = k => P[k].nombre.replace("Yagrom ", "");
const ico = (k, cls = "ico") => IC[k] ? `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>` : "";
/* Logo con brillo metálico: la máscara usa la forma del mismo SVG */
const shiny = (src, alt = "", cls = "") => `<span class="sheen ${cls}" style="--m:url('${abs(src)}')"><img src="${src}" alt="${esc(alt)}"></span>`;

/* Ícono para cada servicio (mismo orden que en contenido.js) */
const SVC_ICO = {
  lab: ["cad", "printer", "box", "wrench", "package", "gift"],
  store: ["camera", "palette", "scan", "circuit", "kit"],
  academy: ["milk", "soda", "flask", "badge", "cpu", "chart"],
  soluciones: ["micro", "grad", "bars", "file", "shield", "clip", "landmark", "present", "sheet"],
  digilab: ["web", "headset", "warehouse", "route", "receipt", "dash"],
  pixelab: ["calendar", "megaphone", "target", "pen", "clapper", "trend"]
};
const VAL_ICO = ["cal", "ruler", "hand", "book", "scale"];

const SOCIAL = {
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16 3c.4 2.4 1.9 4 4.5 4.2v3.4a8 8 0 0 1-4.4-1.4v6.6A5.8 5.8 0 1 1 10.3 10v3.5a2.4 2.4 0 1 0 2.4 2.3V3H16z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm5 6h4v2c.6-1.1 2-2.2 4-2.2 4 0 4.5 2.6 4.5 6V21h-4v-5.5c0-1.4 0-3.1-2-3.1s-2.3 1.5-2.3 3V21h-4z"/></svg>'
};
const NOMBRE_RED = {instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok", linkedin: "LinkedIn"};
const redes = k => Object.entries(C.redes[k] || {}).filter(([, u]) => u)
  .map(([r, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${SOCIAL[r] || ""}${NOMBRE_RED[r] || r}</a>`).join("");

/* ---------- Bloques reutilizables ---------- */
const mv = (m, v, hz, alc) => `
  <div class="mv rv">
    <div><h3>Misión</h3><p>${esc(m)}</p></div>
    <div><h3>Visión</h3><p>${esc(v)}</p>${hz ? `<span class="hz">Meta ${hz}: ${esc(alc)}</span>` : ""}</div>
  </div>`;

const cta = (titulo, texto, boton, msg, k = "") => `
  <section class="cta ${k ? "p-" + k : ""}"><div class="wrap">
    <div class="cta-box rv"><div class="iso-bg"></div><div class="corners"></div>
      <img class="mark" src="${isoS(k || "holdings")}" alt="">
      <h2>${titulo}</h2><p class="lead">${texto}</p>
      <a class="btn ${k ? "btn-ac" : "btn-gold"}" href="${wa(msg)}" target="_blank" rel="noopener">${boton}${ico("arrow")}</a>
    </div>
  </div></section>`;

/* Trazos de circuito de la portada (viewBox 600×600). Salen de los 6 vértices del hexágono hacia cada pilar
   y de los 6 lados hacia afuera. Un pilar por vértice: los seis lados del logo. */
const pol = (a, r) => [300 + r * Math.cos(a * Math.PI / 180), 300 + r * Math.sin(a * Math.PI / 180)].map(n => Math.round(n));
const VERT = [-90, -30, 30, 90, 150, 210], LADO = [0, 60, 120, 180, 240, 300];
const TRAZOS = {
  main: VERT.map(a => `M${pol(a, 128)}L${pol(a, 176)}`),
  side: LADO.map((a, i) => `M${pol(a, 112)}L${pol(a, 168)}L${pol(a + (i % 2 ? -7 : 7), 205)}`),
  ends: LADO.map((a, i) => pol(a + (i % 2 ? -7 : 7), 205)),
  faint: ["M-40 120H120L160 97H250", "M640 480H480L440 503H360", "M40 640V560L80 537", "M560 -40V40L520 63", "M-40 470H40L70 452", "M640 130H560L530 113"]
};
const heroStage = () => `
  <div class="stage" id="stage">
    <svg class="traces" viewBox="0 0 600 600" aria-hidden="true">
      <defs><linearGradient id="tg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF4C4"/><stop offset=".5" stop-color="#D4AF37"/><stop offset="1" stop-color="#9C7718"/></linearGradient></defs>
      ${TRAZOS.faint.map(d => `<path class="faint" d="${d}"/>`).join("")}
      ${TRAZOS.side.map(d => `<path class="tr" d="${d}"/>`).join("")}
      ${TRAZOS.main.map((d, i) => `<path class="tr" id="tm${i}" d="${d}"/>`).join("")}
      ${TRAZOS.ends.map(([x, y]) => `<circle class="node" cx="${x}" cy="${y}" r="4"/>`).join("")}
      ${[...TRAZOS.side, ...TRAZOS.main].map((d, i) => `<circle class="pulse" r="2.4"><animateMotion dur="${2.6 + (i % 3) * .5}s" begin="${1.6 + i * .37}s" repeatCount="indefinite" path="${d}"/></circle>`).join("")}
    </svg>
    <span class="core float" id="core">${shiny(iso("holdings"), "Isotipo de Yagrom Holdings: cubo isométrico entrelazado en oro y plata dentro de un hexágono")}</span>
    ${ORDEN.map((k, i) => `<a class="orb o${i + 1} p-${k}" href="#${k}">${shiny(`assets/marca/${k}-md.webp`)}<span>${esc(corto(k))}</span></a>`).join("")}
  </div>`;

const TICKER = [["printer", "lab", "Impresión 3D"], ["scan", "store", "Visión artificial"], ["milk", "academy", "Cursos de lácteos"], ["shield", "soluciones", "Manuales BPM y HACCP"], ["warehouse", "digilab", "Control de almacén"], ["megaphone", "pixelab", "Anuncios en redes"],
  ["cad", "lab", "Diseño CAD"], ["palette", "store", "Sensores de color"], ["flask", "academy", "Análisis de alimentos"], ["grad", "soluciones", "Asesoría de tesis"], ["route", "digilab", "Trazabilidad"], ["target", "pixelab", "Campañas por negocio"],
  ["box", "lab", "Prototipos funcionales"], ["circuit", "store", "Arduino y ESP32"], ["cpu", "academy", "Instrumentación aplicada"], ["bars", "soluciones", "Análisis estadístico"], ["web", "digilab", "Páginas web"], ["clapper", "pixelab", "Video para redes"]];
const ticker = () => {
  const li = TICKER.map(([i, k, t]) => `<li class="p-${k}">${ico(i)}${t}</li>`).join("");
  return `<div class="ticker" aria-label="Algunos de nuestros servicios"><ul>${li}${li.replace(/<li /g, '<li aria-hidden="true" ')}</ul></div>`;
};

const ruta = pasos => pasos.map(([k, v, d], i) => `<a class="paso p-${k}" href="#${k}"><span class="hx">${i + 1}</span><small>${esc(P[k].nombre)}</small><b>${v}</b><p>${esc(d)}</p></a>`).join("");

const panel = (k, i) => {
  const p = P[k];
  return `
  <article class="panel p-${k}" data-bg="${abs(`assets/fondos/${k}-m.webp`)}">
    <div>
      <div class="num"><b>0${i + 1}</b>${esc(p.area)}</div>
      <h3>Yagrom <strong>${esc(corto(k))}</strong></h3>
      <p class="frase">${esc(p.frase)}</p>
      <ul>${p.servicios.slice(0, 4).map(([t], j) => `<li>${ico(SVC_ICO[k][j])}${esc(t)}</li>`).join("")}</ul>
      <a class="btn btn-ac" href="#${k}">Conoce ${esc(corto(k))}${ico("arrow")}</a>
    </div>
    <div class="art">${shiny(iso(k), "Isotipo de " + p.nombre)}</div>
  </article>`;
};

/* ---------- Páginas ---------- */
const PAGES = {};
const totalSvc = ORDEN.reduce((n, k) => n + P[k].servicios.length, 0);

PAGES.inicio = () => ({
  title: "Yagrom Holdings · Impresión 3D, instrumentación, cursos, asesoría, software y marketing en Juliaca, Puno",
  html: `
  <section class="hero" id="hero">${fondo("holdings")}<div class="wrap">
    <div>
      <span class="loc h-in">${ico("pin")}Juliaca, San Román, Puno</span>
      <h1 class="metal h-in" id="h1">Tecnología que se <em>aprende</em>, se <em>crea</em> y se <em>resuelve</em></h1>
      <p class="lead h-in">${esc(T.holding.quienes)}</p>
      <div class="acts h-in">
        <a class="btn btn-gold" href="#pilares" id="verPilares">Conoce los seis pilares${ico("arrow")}</a>
        <a class="btn btn-ghost" href="${wa(msgDe("general"))}" target="_blank" rel="noopener">${ico("msg")}Escríbenos</a>
      </div>
    </div>
    ${heroStage()}
  </div>
  </section>

  ${ticker()}

  <section class="pillars" id="pilares">
    <div class="wrap"><div class="sec-head rv">
      <span class="kick">Seis pilares, una sola corporación</span>
      <h2>Los seis lados de un <em>mismo hexágono</em></h2>
      <p class="lead">Cada pilar es un lado de nuestro logo: tiene su especialidad, pero todos trabajan juntos. Fabricamos, equipamos, enseñamos, asesoramos, digitalizamos y comunicamos. Elige por dónde empezar.</p>
    </div></div>
    <div class="hwrap" id="hwrap">
      <div class="htrack" id="htrack">${ORDEN.map(panel).join("")}</div>
      <div class="hprog" aria-hidden="true">${ORDEN.map(k => `<i style="--c:var(--${k})"><b></b></i>`).join("")}</div>
    </div>
  </section>

  <section class="claro"><div class="iso-bg"></div><div class="wrap">
    <span class="kick rv">Lo que nos diferencia</span>
    <div class="diff">
      <div class="rv">
        <p class="big-quote metal">${esc(T.holding.diferencial)}</p>
        <p class="mute">${esc(T.holding.origen)}</p>
        <a class="link" href="#nosotros">Conoce nuestra misión y visión${ico("arrowup")}</a>
      </div>
      <div class="stats rv">
        <div class="stat"><b data-count="${ORDEN.length}">${ORDEN.length}</b><span>pilares de negocio</span></div>
        <div class="stat"><b data-count="${totalSvc}">${totalSvc}</b><span>servicios especializados</span></div>
        <div class="stat"><b data-count="2028">2028</b><span>meta de Lab en Juliaca y Puno</span></div>
        <div class="stat"><b data-count="2032">2032</b><span>meta de la corporación en la región sur</span></div>
      </div>
    </div>
  </div></section>

  <section><div class="wrap">
    <div class="sec-head rv"><span class="kick">Una ruta completa</span>
    <h2>Del aula al prototipo, del prototipo <em>a la tesis</em></h2>
    <p class="lead">Un estudiante puede llevar un curso en Academy, fabricar su prototipo en Lab, comprar sus sensores en Store y recibir acompañamiento en su tesis con Soluciones. Todo con el mismo equipo.</p></div>
    <div class="ruta rv"><div class="rail"><b></b></div>
      ${ruta(T.holding.ruta)}
    </div>
    <div class="sec-head rv" style="margin-top:clamp(64px,8vw,110px)"><span class="kick">Para tu negocio de alimentos</span>
    <h2>Del manual BPM al <em>cliente que vuelve</em></h2>
    <p class="lead">Un restaurante, una pollería o un almacén puede ordenar su documentación sanitaria con Soluciones, digitalizar su gestión con Digi Lab, capacitar a su personal en Academy y atraer más clientes con Pixelab.</p></div>
    <div class="ruta rv"><div class="rail"><b style="background:linear-gradient(90deg,${T.holding.rutaNegocio.map(([k]) => `var(--${k})`).join(",")})"></b></div>
      ${ruta(T.holding.rutaNegocio)}
    </div>
  </div></section>

  <section class="band"><div class="wrap">
    <div class="sec-head rv"><span class="kick">Desde Juliaca para el sur del Perú</span>
      <h2>Cerca de ti, <em>en Puno</em></h2>
      <p class="lead">Impresión 3D en Juliaca, sensores para la industria alimentaria, cursos aplicados, asesoría de tesis, software para negocios de alimentos y marketing digital en Puno, con atención directa por WhatsApp. Así crecemos:</p>
    </div>
    <div class="horizon rv">
      ${[["2028", "Juliaca y región Puno", ["lab"]], ["2030", "Región sur del Perú", ["store", "academy", "soluciones", "digilab", "pixelab"]], ["2032", "Región sur del Perú", []]].map(([y, w, ks]) => `
        <div class="hz-col"><div class="yr">${y}</div><div class="where">${w}</div>
        <ul>${ks.length ? ks.map(k => `<li class="p-${k}">${esc(P[k].nombre)}</li>`).join("") : `<li>Yagrom Holdings, la corporación completa</li>`}</ul></div>`).join("")}
    </div>
  </div></section>

  ${cta("¿Tienes una idea, un proyecto o una tesis?", "Cuéntanos qué necesitas y te derivamos al pilar indicado.", "Escríbenos por WhatsApp", msgDe("idea"))}`
});

PAGES.nosotros = () => ({
  title: "Nosotros · Yagrom Holdings, Juliaca",
  html: `
  <section class="phero">${fondo("holdings")}<div class="corners"></div><div class="wrap">
    <div><span class="kick">Nosotros</span>
    <h1 class="metal">Ingeniería aplicada, <em>hecha en Juliaca</em></h1>
    <p class="lead">${esc(T.holding.quienes)}</p>
    <p class="mute">${esc(T.holding.origen)}</p></div>
    <div class="art">${shiny(iso("holdings"), "Isotipo de Yagrom Holdings")}</div>
  </div></section>

  <section class="claro"><div class="wrap">${mv(T.holding.mision, T.holding.vision, "2032", "región sur del Perú")}</div></section>

  <section class="claro"><div class="wrap">
    <div class="sec-head rv"><span class="kick">Valores</span><h2>Cómo <em>trabajamos</em></h2></div>
    <div class="values rv">${T.holding.valores.map(([v, d], i) => `<div class="val">${ico(VAL_ICO[i])}<h3>${esc(v)}</h3><p>${esc(d)}</p></div>`).join("")}</div>
  </div></section>

  ${(C.equipo || []).length ? `<section><div class="wrap">
    <div class="sec-head rv"><span class="kick">Equipo</span><h2>Socios fundadores</h2>
    <p class="lead">Ingenieros de industrias alimentarias de la Universidad Nacional de Juliaca.</p>
    </div>
    <div class="team rv">
      ${(C.equipo || []).map(m => `<div class="member"><div class="avatar">${m.foto ? `<img src="${esc(m.foto)}" alt="" style="width:100%;height:100%;object-fit:cover">` : `<img src="${iso(m.pilar || "holdings")}" alt="">`}</div><h3>${esc(m.nombre)}</h3><p class="mute" style="margin:0">${esc(m.cargo)}</p></div>`).join("")}
    </div>
  </div></section>` : ""}

  <section class="band"><div class="wrap">
    <div class="sec-head rv"><span class="kick">Organización</span><h2>Organigrama y <em>flujo de atención</em></h2>
    <p class="lead">Así se organiza la corporación y así recorre un pedido desde que llega por WhatsApp hasta la entrega.</p></div>
    <div class="tabs" role="tablist">
      <button role="tab" aria-selected="true" data-chart="organigrama">Organigrama</button>
      <button role="tab" aria-selected="false" data-chart="flujograma">Flujo de un pedido</button>
    </div>
    <div class="chart rv" id="chart" role="tabpanel"><p class="mute" style="padding:20px">Cargando…</p></div>
  </div></section>

  ${cta("¿Quieres trabajar con nosotros?", "Escríbenos y conversemos sobre tu proyecto.", "Escríbenos por WhatsApp", msgDe("nosotros"))}`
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
    <section class="band"><div class="wrap grid2">
      <div class="sec-head rv"><span class="kick">Así funciona un sensor de color</span>
        <h2>El color de la madurez, <em>en números</em></h2>
        <p class="lead">Nuestros sensores y sistemas de visión artificial traducen el color de un fruto a valores medibles en RGB, CIELAB y HSV. Mueve el control para ver cómo cambian.</p>
        <p class="mute" style="font-size:14px">Demostración ilustrativa: los valores se calculan en tu pantalla, no provienen de un equipo real.</p>
      </div>
      <div class="lab-demo rv">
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
    </div></section>`,
    academy: `<div class="note rv">${ico("book")}<span><b>Modalidad.</b> ${esc(p.nota)}</span></div>`,
    soluciones: `<div class="note rv">${ico("scale")}<span><b>Compromiso.</b> ${esc(p.nota)}</span></div>`,
    digilab: `<div class="note rv">${ico("chef")}<span><b>Hecho con tu equipo.</b> ${esc(p.nota)}</span></div>`,
    pixelab: `<div class="note rv">${ico("target")}<span><b>Método.</b> ${esc(p.nota)}</span></div>`
  }[k];
  const banda = k === "lab" || k === "store";
  const red = redes(k);
  return {
    title: p.seoTitulo, desc: p.seoDesc, cls: `p-${k}`,
    html: `
    <section class="phero">${fondo(k)}<div class="corners"></div><div class="wrap">
      <div>
        <span class="kick">${esc(p.nombre)}: ${esc(p.area.toLowerCase())}</span>
        <h1 class="metal">${esc(p.titular)}</h1>
        <p class="frase">${esc(p.frase)}</p>
        <p class="lead">${esc(p.descripcion)}</p>
        <div class="acts"><a class="btn btn-ac" href="${wa(msgDe(k))}" target="_blank" rel="noopener">${esc(p.cta)}${ico("arrow")}</a></div>
      </div>
      <div class="art">${shiny(iso(k), "Isotipo de " + p.nombre)}</div>
    </div></section>

    <section style="padding-top:clamp(40px,6vw,80px)"><div class="wrap">
      <div class="sec-head rv"><span class="kick">Servicios</span><h2>Qué hacemos en <em>${esc(corto(k))}</em></h2></div>
      <div class="svc-list rv">${p.servicios.map(([t, d], j) => `<div class="svc"><span class="ic">${ico(SVC_ICO[k][j])}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p><a class="link svc-wa" href="${wa(fill(M.servicio, {marca: marca(k), servicio: t}))}" target="_blank" rel="noopener">Consultar este servicio${ico("arrowup")}</a></div></div>`).join("")}</div>
      ${banda ? "" : extra}
    </div></section>

    ${banda ? extra : ""}

    <section class="claro"><div class="wrap">
      ${mv(p.mision, p.vision, p.horizonte, p.alcance)}
      <div class="rv" style="margin-top:44px">
        ${red ? `<h3>Síguenos</h3><div class="social">${red}</div>` : `<p class="mute">Redes sociales de ${esc(p.nombre)}: próximamente.</p>`}
        <h3 style="margin-top:32px">Los otros pilares</h3>
        <div class="otros">${ORDEN.filter(o => o !== k).map(o => `<a class="p-${o}" href="#${o}"><img src="${isoS(o)}" alt="">${esc(P[o].nombre)}</a>`).join("")}</div>
      </div>
    </div></section>

    ${cta(`Hablemos de tu ${{lab: "pieza", store: "equipo", academy: "formación", soluciones: "proyecto", digilab: "sistema", pixelab: "campaña"}[k]}`, "Respondemos por WhatsApp. Cuéntanos qué necesitas y te damos una propuesta.", esc(p.cta), msgDe(k), k)}`
  };
};
ORDEN.forEach(k => PAGES[k] = pilarPage(k));

PAGES.proyectos = () => ({
  title: "Proyectos · Yagrom Holdings",
  html: `
  <section class="phero simple">${fondo("holdings")}<div class="corners"></div><div class="wrap"><div>
    <span class="kick">Portafolio</span><h1 class="metal">Nuestros <em>proyectos</em></h1>
    <p class="lead">Lo que fabricamos, equipamos, enseñamos, documentamos, digitalizamos y comunicamos en los seis pilares. Muy pronto publicaremos aquí nuestros trabajos.</p>
  </div></div></section>
  <section style="padding-top:0"><div class="wrap">
    <div class="filters" role="group" aria-label="Filtrar por pilar">
      <button aria-pressed="true" data-f="todos">Todos</button>
      ${ORDEN.map(k => `<button class="p-${k}" aria-pressed="false" data-f="${k}">${esc(corto(k))}</button>`).join("")}
    </div>
    <div class="projs" id="projs">
      ${T.proyectos.map(([k, t]) => `<article class="proj p-${k} rv" data-k="${k}"><div class="ph"><em>Próximamente</em><img src="${isoS(k)}" alt=""></div><div class="t"><small>${esc(P[k].nombre)}</small><h3>${esc(t)}</h3></div></article>`).join("")}
    </div>
  </div></section>
  ${cta("¿Quieres que tu proyecto esté aquí?", "Cuéntanos tu idea y empecemos.", "Escríbenos por WhatsApp", msgDe("proyectos"))}`
});

PAGES.contacto = () => {
  const e = C.empresa;
  return {
    title: "Contacto · Yagrom Holdings, Juliaca, Puno",
    html: `
  <section class="phero simple">${fondo("holdings")}<div class="corners"></div><div class="wrap"><div>
    <span class="kick">Contacto</span><h1 class="metal"><em>Conversemos</em></h1>
    <p class="lead">Escríbenos y te derivamos al pilar indicado. La forma más rápida es WhatsApp.</p>
  </div></div></section>
  <section style="padding-top:0"><div class="wrap">
    <div class="contact">
      <form class="card rv" id="form" novalidate>
        <h2 style="font-size:28px">Envíanos tu consulta</h2>
        <p style="font-size:15px">Al presionar el botón se abre WhatsApp con tu mensaje listo para enviar.</p>
        <div class="f"><label for="fNom">Nombre</label><input id="fNom" autocomplete="name" required></div>
        <div class="f"><label for="fPil">¿Con qué te ayudamos?</label>
          <select id="fPil">${ORDEN.map(k => `<option value="${k}">${esc(P[k].nombre)}: ${esc(P[k].area.toLowerCase())}</option>`).join("")}<option value="holdings">Otro tema</option></select></div>
        <div class="f"><label for="fMsg">Mensaje</label><textarea id="fMsg" placeholder="Cuéntanos qué necesitas, para cuándo y en qué cantidad."></textarea></div>
        <a class="btn btn-gold" id="fSend" href="${wa(msgDe("general"))}" target="_blank" rel="noopener">Enviar por WhatsApp${ico("arrow")}</a>
      </form>
      <div style="display:grid;gap:20px">
        <div class="card rv">
          <h3>WhatsApp y llamadas</h3>
          <p class="big-num metal-gold">${fono(C.whatsapp)}</p>
          <a class="link" href="${wa(msgDe("general"))}" target="_blank" rel="noopener">Abrir chat${ico("arrowup")}</a>
        </div>
        <div class="card rv">
          <h3>Formas de pago</h3>
          <p>Válidas para todos los pilares.</p>
          <div class="pay"><div><small>Yape</small><b>${fono(C.pagos.yape.numero)}</b>${C.pagos.yape.titular ? `<small>${esc(C.pagos.yape.titular)}</small>` : ""}</div><button class="copy" data-copy="${esc(C.pagos.yape.numero)}">${ico("copy")}Copiar</button></div>
          <div class="pay"><div><small>Plin</small><b>${fono(C.pagos.plin.numero)}</b>${C.pagos.plin.titular ? `<small>${esc(C.pagos.plin.titular)}</small>` : ""}</div><button class="copy" data-copy="${esc(C.pagos.plin.numero)}">${ico("copy")}Copiar</button></div>
          ${C.pagos.cuentas.map(c => `<div class="pay"><div><small>${esc(c.banco)}, ${esc(c.tipo)}</small><b>${esc(c.numero)}</b>${c.cci ? `<small>CCI ${esc(c.cci)}</small>` : ""}</div><button class="copy" data-copy="${esc(c.numero)}">${ico("copy")}Copiar</button></div>`).join("")}
        </div>
        <div class="card rv">
          <h3>Datos de la empresa</h3>
          <dl class="data">
            <dt>Ubicación</dt><dd>${esc(e.ciudad)}, ${esc(e.provincia)}, ${esc(e.region)}</dd>
            <dt>Atención</dt><dd>WhatsApp ${fono(C.whatsapp)}</dd>
            ${e.direccion ? `<dt>Dirección</dt><dd>${esc(e.direccion)}</dd>` : ""}
            ${e.correo ? `<dt>Correo</dt><dd><a href="mailto:${esc(e.correo)}">${esc(e.correo)}</a></dd>` : ""}
            ${e.ruc ? `<dt>RUC</dt><dd>${esc(e.ruc)}</dd>` : ""}
            ${e.horario ? `<dt>Horario</dt><dd>${esc(e.horario)}</dd>` : ""}
          </dl>
        </div>
        <div class="card rv">
          <h3>Redes de DAYAMIX 3D</h3>
          <div class="social">${redes("dayamix")}</div>
          <p style="margin-top:14px;font-size:14px">Las redes de Holdings y de los demás pilares: próximamente.</p>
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
      <div><div class="brand foot"><img src="${isoS("holdings")}" alt="" width="52" height="60"><span class="bt"><b>YAGROM</b><small>HOLDINGS</small></span></div>
        <p class="mute">${esc(C.empresa.lema)}.<br>${esc(C.empresa.ciudad)}, ${esc(C.empresa.region)}, ${esc(C.empresa.pais)}.</p></div>
      <div><h4>Pilares</h4><ul>${ORDEN.map(k => `<li><a href="#${k}">${esc(P[k].nombre)}</a></li>`).join("")}</ul></div>
      <div><h4>Corporación</h4><ul><li><a href="#nosotros">Nosotros</a></li><li><a href="#proyectos">Proyectos</a></li><li><a href="#contacto">Contacto</a></li></ul></div>
      <div><h4>Contacto</h4><ul>
        <li><a href="${wa(msgDe("general"))}" target="_blank" rel="noopener">WhatsApp ${fono(C.whatsapp)}</a></li>
        <li><a href="#contacto">Yape ${fono(C.pagos.yape.numero)}</a></li>
        <li><a href="#contacto">Plin ${fono(C.pagos.plin.numero)}</a></li>
        ${Object.entries(C.redes.dayamix).filter(([, u]) => u).map(([r, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">DAYAMIX en ${NOMBRE_RED[r]}</a></li>`).join("")}
      </ul></div>
    </div>
    <div class="wordmark" aria-hidden="true">YAGROM</div>
    <div class="legal"><span>© ${new Date().getFullYear()} ${esc(C.empresa.razonSocial || C.empresa.nombre)}${C.empresa.ruc ? `. RUC ${esc(C.empresa.ruc)}` : ""}</span><span>Juliaca, Puno, Perú</span></div>
  </div>`;

/* ---------- Comportamiento ---------- */
const main = document.getElementById("contenido");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const G = window.gsap, ST = window.ScrollTrigger;
const anim = !!(G && ST) && !reduce;
if (anim) { G.registerPlugin(ST); document.documentElement.classList.add("gs"); }
const metaDesc = document.querySelector('meta[name="description"]');
const defDesc = metaDesc.content;
const toast = document.getElementById("toast");
const say = t => { toast.textContent = t; toast.classList.add("on"); setTimeout(() => toast.classList.remove("on"), 1800); };
const header = document.getElementById("top"), bar = document.getElementById("progress");

function countUp(el) {
  const to = +el.dataset.count, from = to > 1000 ? to - 30 : 0, t0 = performance.now(), d = 1400;
  if (!anim) { el.textContent = to; return; }
  const step = t => { const k = Math.min(1, (t - t0) / d), e = 1 - (1 - k) ** 3; el.textContent = Math.round(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* Conversión de color para la demo de Store */
function rgb2lab(r, g, b) {
  const f = c => { c /= 255; return c > .04045 ? ((c + .055) / 1.055) ** 2.4 : c / 12.92; };
  const R = f(r), Gc = f(g), B = f(b);
  let x = (R * .4124 + Gc * .3576 + B * .1805) / .95047, y = R * .2126 + Gc * .7152 + B * .0722, z = (R * .0193 + Gc * .1192 + B * .9505) / 1.08883;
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
    document.getElementById("oLAB").textContent = `L ${L.toFixed(0)}, a ${A.toFixed(0)}, b ${B.toFixed(0)}`;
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
        document.getElementById("fSend").href = wa(fill(M.formulario || "Hola, {marca}. {nombre}{mensaje}", {marca: marca(k), nombre: nom ? `Soy ${nom}. ` : "", mensaje: msg || "Me gustaría recibir información, por favor."}));
  };
  f.addEventListener("input", upd); f.addEventListener("submit", e => e.preventDefault()); upd();
}

/* ---------- Animaciones con GSAP ---------- */
/* Divide un título en palabras con máscara (sin librerías extra). Respeta <em> y demás etiquetas. */
function splitWords(el) {
  if (el.classList.contains("split")) return el.querySelectorAll(".w>span");
  const walk = n => [...n.childNodes].forEach(c => {
    if (c.nodeType === 3) {
      const frag = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(t => {
        if (!t) return;
        if (/^\s+$/.test(t)) { frag.append(" "); return; }
        const w = document.createElement("span"); w.className = "w";
        const i = document.createElement("span"); i.textContent = t; w.append(i); frag.append(w);
      });
      c.replaceWith(frag);
    } else if (c.nodeType === 1) walk(c);
  });
  walk(el); el.classList.add("split");
  return el.querySelectorAll(".w>span");
}

let mm = null;
function animate(id) {
  main.querySelectorAll("[data-count]").forEach(el => { if (!anim) countUp(el); });
  if (!anim) return;
  mm = G.matchMedia();
  const EASE = "expo.out";

  /* Títulos principales: las palabras suben desde su máscara */
  const h1 = main.querySelector("h1");
  if (h1) {
    const words = splitWords(h1);
    G.from(words, {yPercent: 115, rotate: 4, duration: 1.4, stagger: .055, ease: EASE, delay: .1, clearProps: "transform"});
  }

  /* Entrada de la portada: una sola secuencia orquestada, lenta y precisa */
  const stage = document.getElementById("stage");
  if (stage) {
    const tl = G.timeline({defaults: {ease: EASE}});
    tl.from(".hero .h-in:not(h1)", {y: 24, opacity: 0, duration: 1.3, stagger: .12}, .35)
      .from("#core", {scale: .82, opacity: 0, duration: 1.8}, .15);
    stage.querySelectorAll("path.tr").forEach(p => { const L = p.getTotalLength(); G.set(p, {strokeDasharray: L, strokeDashoffset: L}); });
    tl.to(stage.querySelectorAll("path.tr"), {strokeDashoffset: 0, duration: 1.6, stagger: .06, ease: "power2.inOut"}, .7)
      .from(stage.querySelectorAll(".node"), {scale: 0, transformOrigin: "50% 50%", duration: .7, stagger: .05}, 1.6)
      .from(".orb", {y: 18, opacity: 0, duration: 1.3, stagger: .09}, 1.1)
      .from(".traces .faint", {opacity: 0, duration: 2}, .8);
    /* Paralaje en capas: el logo baja lento y el texto se desvanece al salir */
    G.to("#core", {yPercent: 16, ease: "none", scrollTrigger: {trigger: "#hero", start: "top top", end: "bottom top", scrub: 1}});
    G.to(".hero .wrap>div:first-child", {yPercent: -10, opacity: .2, ease: "none", scrollTrigger: {trigger: "#hero", start: "top top", end: "bottom top", scrub: 1}});
  } else {
    const ph = main.querySelector(".phero .wrap>div:first-child");
    if (ph) G.from([...ph.children].filter(c => c.tagName !== "H1"), {y: 22, opacity: 0, duration: 1.3, stagger: .1, ease: EASE, delay: .3});
    const art = main.querySelector(".phero .art");
    if (art) G.from(art, {scale: .86, opacity: 0, duration: 1.8, ease: EASE, delay: .2});
  }

  /* Pilares: desplazamiento horizontal fijado en pantallas grandes */
  const track = document.getElementById("htrack");
  if (track) mm.add("(min-width: 1024px) and (min-height: 640px)", () => {
    document.body.classList.add("is-h");
    const dist = () => track.scrollWidth - innerWidth;
    const bars = main.querySelectorAll(".hprog b");
    const tw = G.to(track, {x: () => -dist(), ease: "none", scrollTrigger: {
      trigger: "#hwrap", pin: true, scrub: 1.2, start: "top top", end: () => "+=" + dist(), invalidateOnRefresh: true,
      onUpdate: s => bars.forEach((b, i) => G.set(b, {scaleX: Math.min(1, Math.max(0, s.progress * bars.length - i))}))
    }});
    main.querySelectorAll(".panel").forEach(pn => {
      const st = {trigger: pn, containerAnimation: tw, scrub: true};
      /* El panel que entra se ilumina; el isotipo gira hasta asentarse y el texto llega un poco después */
      G.fromTo(pn, {opacity: .45}, {opacity: 1, ease: "none", scrollTrigger: {...st, start: "left 95%", end: "left 45%"}});
      G.fromTo(pn.querySelector(".art"), {rotate: -6, scale: .88, xPercent: 18}, {rotate: 0, scale: 1, xPercent: 0, ease: "none", scrollTrigger: {...st, start: "left right", end: "center center"}});
      G.fromTo(pn.firstElementChild, {xPercent: 10}, {xPercent: 0, ease: "none", scrollTrigger: {...st, start: "left right", end: "left 30%"}});
    });
    return () => document.body.classList.remove("is-h");
  });

  /* Títulos de sección: palabras con máscara cuando entran en pantalla */
  main.querySelectorAll(".sec-head h2, .cta-box h2, .dmx h2").forEach(h => {
    const words = splitWords(h);
    G.from(words, {yPercent: 115, rotate: 3, duration: 1.3, stagger: .045, ease: EASE, clearProps: "transform",
      scrollTrigger: {trigger: h, start: "top 88%", once: true}});
  });

  /* Apariciones por grupos (no elemento por elemento) */
  ST.batch(main.querySelectorAll(".rv"), {start: "top 88%", once: true,
    onEnter: els => G.to(els, {opacity: 1, y: 0, duration: 1.3, stagger: .1, ease: EASE,
      onStart: () => els.forEach(el => el.querySelectorAll("[data-count]").forEach(countUp))})});

  /* Ruta: la línea se llena al avanzar */
  main.querySelectorAll(".ruta").forEach(r => G.fromTo(r.querySelector(".rail b"), {scaleX: 0}, {scaleX: 1, ease: "none", scrollTrigger: {trigger: r, start: "top 75%", end: "bottom 55%", scrub: 1}}));

  /* Fondo: baja más lento que el contenido (paralaje) */
  const bg = main.querySelector(".bgfx");
  if (bg) G.to(bg, {yPercent: 22, ease: "none", scrollTrigger: {trigger: bg.parentElement, start: "top top", end: "bottom top", scrub: 1}});

  /* Isotipo de las páginas de pilar: baja lento al desplazarse */
  const art = main.querySelector(".phero .art");
  if (art) G.to(art, {yPercent: 14, ease: "none", scrollTrigger: {trigger: ".phero", start: "top top", end: "bottom top", scrub: 1}});

  /* Botones principales con atracción magnética sutil (solo mouse) */
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) main.querySelectorAll(".btn-gold, .btn-ac").forEach(b => {
    const qx = G.quickTo(b, "x", {duration: .8, ease: "power3"}), qy = G.quickTo(b, "y", {duration: .8, ease: "power3"});
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * .18); qy((e.clientY - r.top - r.height / 2) * .28); });
    b.addEventListener("pointerleave", () => { qx(0); qy(0); });
  });

  ST.refresh();
}

function render() {
  if (mm) { mm.revert(); mm = null; }
  if (ST) ST.getAll().forEach(t => t.kill());
  let id = location.hash.slice(1) || "inicio";
  if (id === "pilares") { id = "inicio"; }
  if (!PAGES[id]) id = "inicio";
  const pg = PAGES[id]();
  main.innerHTML = pg.html;
  document.title = pg.title;
  metaDesc.content = pg.desc || defDesc;
  document.body.className = pg.cls || "";
  document.querySelectorAll("nav a").forEach(a => a.getAttribute("href") === "#" + id ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  document.getElementById("wa").href = wa(msgDe(ORDEN.includes(id) ? id : "general"));
  nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false");
  window.scrollTo({top: 0, behavior: "instant"});
  initDemo(); wireForm();
  if (id === "nosotros") showChart("organigrama");
  main.querySelectorAll('a[href="#pilares"]').forEach(a => a.addEventListener("click", e => {
    e.preventDefault(); document.getElementById("pilares").scrollIntoView({behavior: reduce ? "auto" : "smooth"});
  }));
  lazyBg();
  animate(id);
  onScroll();
}
/* Fondos de los paneles: se descargan solo cuando el panel está por aparecer (ahorra datos en celulares) */
function lazyBg() {
  const els = main.querySelectorAll("[data-bg]");
  const set = el => { el.style.setProperty("--bg", `url('${el.dataset.bg}')`); el.removeAttribute("data-bg"); };
  if (!("IntersectionObserver" in window)) return els.forEach(set);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { set(e.target); io.unobserve(e.target); } }), {rootMargin: "600px 1200px"});
  els.forEach(el => io.observe(el));
}
const go = () => document.startViewTransition && !reduce ? document.startViewTransition(render) : render();

const nav = document.getElementById("nav"), menuBtn = document.getElementById("menuBtn");
menuBtn.addEventListener("click", () => { const o = nav.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", o); header.classList.toggle("solid", o || scrollY > 30); });

main.addEventListener("click", async e => {
  const c = e.target.closest("[data-copy]");
  if (c) { try { await navigator.clipboard.writeText(c.dataset.copy); say("Número copiado"); } catch { say(c.dataset.copy); } }
  const t = e.target.closest("[data-chart]"); if (t) showChart(t.dataset.chart);
  const f = e.target.closest("[data-f]");
  if (f) {
    const k = f.dataset.f;
    document.querySelectorAll("[data-f]").forEach(b => b.setAttribute("aria-pressed", b === f));
    document.querySelectorAll("#projs .proj").forEach(p => p.hidden = !(k === "todos" || p.dataset.k === k));
    if (ST) ST.refresh();
  }
});

/* Paralaje de los fondos con el mouse */
addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse" || reduce) return;
  document.documentElement.style.setProperty("--px", (e.clientX / innerWidth - .5).toFixed(3));
  document.documentElement.style.setProperty("--py", (e.clientY / innerHeight - .5).toFixed(3));
}, {passive: true});

/* Luz dorada que sigue al cursor en la portada */
main.addEventListener("pointermove", e => {
  const h = e.target.closest(".hero"); if (!h || e.pointerType !== "mouse") return;
  const r = h.getBoundingClientRect();
  h.style.setProperty("--mx", (e.clientX - r.left) + "px"); h.style.setProperty("--my", (e.clientY - r.top) + "px");
});

let lastY = 0;
function onScroll() {
  const y = scrollY, open = nav.classList.contains("open");
  header.classList.toggle("solid", y > 30 || open);
  if (!reduce) header.classList.toggle("hide", y > lastY && y > 400 && !open && !header.contains(document.activeElement));
  lastY = y;
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}
addEventListener("scroll", onScroll, {passive: true});
addEventListener("hashchange", e => { if (location.hash === "#pilares") return; go(); });
render();
}
