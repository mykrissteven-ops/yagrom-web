# Web de Yagrom Holdings · versión 2 (rediseño visual)

## Qué cambió en la v2 (diciembre 2026)
- Portada con trazos de circuito dorados animados que conectan el isotipo con los seis pilares (un pilar por vértice del hexágono).
- Logos con brillo metálico que los recorre (efecto CSS con máscara, sin imágenes extra).
- Pilares en paneles grandes que se desplazan de lado al bajar (solo en computadoras; en celular se apilan).
- Íconos de línea para cada servicio (Lucide, licencia ISC, en `js/iconos.js`).
- Animaciones con GSAP + ScrollTrigger (gratuitas, guardadas en `js/vendor/`). Si no cargan, la web se ve completa sin movimiento.
- Transición suave entre páginas (View Transitions, función nativa del navegador).
- Logos nuevos (generados por Kris con Gemini) recortados en hexágono con fondo transparente en `assets/marca/` (normal y `-sm` para menú e íconos). Favicon a partir del logo de Holdings.
- Fondos isométricos de cada marca en `assets/fondos/` (`-m` = versión liviana para celular). Se mueven lento, reaccionan al mouse y bajan más lento que el texto (paralaje), con destellos de color flotando.
- La versión anterior sigue disponible en la carpeta `v1/` para comparar.


## Cómo verla en tu computadora
Abre la carpeta `web` en Visual Studio Code y usa la extensión "Live Server",
o súbela tal cual a Vercel, Netlify o Cloudflare Pages (no necesita instalar nada).
Si abres `index.html` con doble clic, el organigrama no carga (el navegador lo bloquea
fuera de un servidor); todo lo demás funciona.

## Dónde cambiar los datos (UN SOLO LUGAR)
`js/config.js` → WhatsApp, Yape, Plin, cuentas bancarias, correo, RUC, dirección,
horario y redes sociales de cada pilar. Lo que dejes vacío ("") se oculta o aparece
como "Por confirmar".

## Dónde cambiar los textos
`js/contenido.js` → misión, visión, valores, servicios de cada pilar y la lista de proyectos.

## Estructura
- `index.html` — cabecera, pie, SEO (título, descripción, datos estructurados para Google)
- `css/estilos.css` — colores y diseño (azul marino, dorado y el acento de cada pilar)
- `js/app.js` — arma las páginas: #inicio #nosotros #lab #store #academy #soluciones #proyectos #contacto
- `assets/logos/` — logos v2 del manual de marca
- `assets/organigrama/` — organigrama y flujograma

## Pendientes marcados en la web
RUC, razón social, dirección, correo, horario, titulares de Yape/Plin, nombres y fotos
del equipo, fotos reales de proyectos y redes de Holdings/Lab/Store/Academy/Soluciones.

## Paso a Astro + Vercel (cuando tengan GitHub y Vercel)
Cada página de `app.js` se vuelve un archivo en `src/pages/` (index, nosotros, lab, store,
academy, soluciones, proyectos, contacto), `config.js` y `contenido.js` pasan a
`src/data/` o a Sanity, y `estilos.css` se conserva. Así cada página tendrá su propia
dirección (yagrom.pe/lab) y Google las indexará por separado.
