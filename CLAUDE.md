# cesoft.co — reglas del proyecto

Rediseño de cesoft.co (Cliente: Fredy Trujillo, Cesoft Colombia · Agencia: Lemon Digital).
Prototipo estático → aprobación del cliente → migración a WordPress + Elementor vía MCP (solo tras aprobación).

## Regla nº 1: el copy NO se toca
- Los copys en Word se guardan en `content/copy/originales/` y se convierten con `scripts/docx-a-md.py` (comprueba que el texto sea idéntico).
- El copy vive en `content/copy/*.md` y es intocable: ni una palabra, tilde, signo o mayúscula.
- El diseño se adapta al copy, nunca al revés. Si algo no cabe, se resuelve con diseño o se pregunta.
- Se permite: envolver texto en etiquetas (`<strong>`, `<span>`), convertir tablas del copy en tarjetas, convertir los enlaces `http:///ruta/` del copy en rutas relativas `/ruta/`.
- Todo texto visible añadido fuera del copy (nav, footer, microtextos UI) se registra en `docs/pendientes.md`.
- `npm run check:copy` debe pasar antes de entregar cualquier cambio.

## Diseño
- Editorial, profesional y moderno; nada que se vea «hecho con IA»: sin blobs, pastillas pastel ni iconos tipo emoji.
- Usar los activos reales de marca (`content/media/`). Fotos reales antes que IA; si se usa IA, con estilo documental (ver `docs/imagenes-prompts.md`).
- Movimiento: red INN (`field.js`), aparición en cascada y microinteracciones (`motion.css`). Respetar siempre «reducir movimiento».

## Arquitectura
- `site.config.mjs` — mapa de páginas (fuente: `docs/mapa-navegacion-v7.md` §2). `status`: `aprobado` (se indexa), `revision` (maquetada con copy sin aprobar: noindex y fuera del sitemap) o `pendiente` (placeholder noindex).
- `src/pages/*.html` — una página por archivo. `<!-- @include x.html -->` para parciales; `<!-- @nav:main -->` / `<!-- @nav:footer -->` para menús.
- `src/assets/css/` — `tokens.css` (variables → globales de Elementor), `base`, `layout`, `components`, `motion`, `sections` (secciones compartidas por todas las landings) y un CSS por página (`metodologias.css`, `consultoria.css`, `landings.css` para las otras seis).
- Sin frameworks ni dependencias. HTML semántico, BEM ligero, sin selectores anidados profundos (para que cada clase mapee a una Clase global de Elementor).

## SEO / GEO por página
- `<title>` y meta description EXACTOS del copy. Canonical absoluto a https://cesoft.co.
- JSON-LD `@graph`: Organization + EducationalOrganization + WebSite + WebPage (+ FAQPage si hay FAQ). Textos del JSON-LD = texto literal del copy.
- Un solo H1. H2 en forma de pregunta tal como viene del copy. Bloque «Sobre los datos de esta página» con `<time datetime>`.
- Actualizar `src/static/llms.txt` y `lastmod` cuando una página pasa a aprobada.

## Comandos
- `npm run dev` → build + servidor en http://localhost:4321
- `npm run check:copy` → build + verificación de integridad del copy
