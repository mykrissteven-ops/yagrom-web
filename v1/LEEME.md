# Web de Yagrom Holdings · versión 1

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
