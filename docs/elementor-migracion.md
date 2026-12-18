# Migración a WordPress + Elementor (solo después de la aprobación del cliente)

## Ruta 1 — Paquete HTML (montaje inmediato, idéntico al prototipo)

`npm run build:elementor` genera `elementor/` desde el build aprobado:
- `cesoft-child.zip`: child theme de Hello Elementor con el CSS, el JS, las imágenes, el header y el footer.
- `paginas/*.html`: una por página aprobada, para pegar en **un widget HTML** (incluye su JSON-LD).
- `raiz/`: robots.txt, llms.txt y las redirecciones 301 del mapa v7 §8.1 en CSV (separadas en activables ya / pendientes).
- `00-LEEME.md`: pasos de montaje y title / meta description de cada página para Rank Math.

Nada se edita a mano en WordPress: se cambia el prototipo y se regenera el paquete. El contenido no es editable
con widgets nativos; si el cliente necesita editar textos él mismo, pasar a la Ruta 2 página por página.

## Ruta 2 — Widgets nativos vía MCP de Elementor

Este apartado fija cómo se traduce el prototipo para que el paso sea mecánico.

## 1. Globales primero
| Prototipo (`tokens.css`) | Elementor |
| --- | --- |
| `--c-blue` #006699, `--c-sky` #0888BA, `--c-navy` #0A2E45 | Colores globales Cesoft (primario, acento, fondo oscuro) |
| `--c-green` #45A933, `--c-green-text` #23701F, `--c-purple` #60256D, `--c-star` #F4FA20 | Colores globales INN |
| `--c-ink`, `--c-text`, `--c-muted`, `--c-line`, `--c-surface-2` | Colores globales de texto y superficies |
| `--ff-sans` Schibsted Grotesk | Tipografía global: títulos, menú, botones, etiquetas (700–800, tracking negativo) |
| `--ff-serif` Source Serif 4 | Tipografía global «Lectura»: párrafos largos |
| `--fs-h1…--fs-2xs` (clamp) | Tamaños tipográficos globales responsive |
| `--container` 1240px, `--radius` 4px | Ancho de contenido y radio de borde |

## 2. Clases → Clases globales
Cada componente de `components.css` es una clase reutilizable: `.btn--primary`, `.btn--outline`, `.btn--light`, `.link-arrow`, `.eyebrow`, `.block-label`, `.chapter__num`, `.hl` (resaltador), `.photo`, `.data-table`, `.accordion`. Las animaciones `data-reveal` equivalen a la animación de entrada «Fade In Up» de Elementor.

## 3. Secciones → Contenedores
Cada `<section>` del HTML = un Contenedor raíz con su ID (ancla) y su fondo (`section--alt`, `section--dark`). Grids internos = Contenedor Grid. El orden y los IDs se mantienen.

| Sección Home | Widget(s) |
| --- | --- |
| Hero | Título H1, Editor de texto, Botones, Imagen SVG |
| Franja de credibilidad | Contadores o Encabezado + texto (4 columnas) |
| Formatos y duración | HTML (tabla semántica) |
| Cuatro momentos | HTML (barra proporcional) |
| FAQ | Acordeón/Toggle nativo con títulos H3 |
| Fuentes | Editor de texto |

## 4. SEO en WordPress
- Title y meta description → plugin SEO (Rank Math / Yoast), copiados literalmente del copy.
- JSON-LD del `<head>` → desactivar el schema duplicado del plugin para Organization/FAQ, o pegar el `@graph` en Rank Math → Schema personalizado.
- `robots.txt` y `llms.txt` → subir a la raíz (Rank Math permite editar robots.txt).
- Redirecciones 301 del mapa v7 §8 → plugin Redirection / Rank Math.
- Fuentes: alojar localmente en Elementor (Ajustes → Rendimiento) para no depender de Google Fonts.

## 5. Movimiento
| Prototipo | Elementor |
| --- | --- |
| Red INN (`field.js` + `data-field="light|dark|blue"`) | Widget HTML con un `<canvas>` o un snippet global (WPCode) que carga `field.js` y lo aplica a los contenedores con el atributo `data-field` (Avanzado → Atributos) |
| `data-reveal` y la cascada (`--i`) | Animación de entrada «Fade In Up», con un retraso creciente de 110 ms por elemento |
| Conteo de cifras (`data-count`) | Widget Contador nativo (de 0 al valor, con separador de miles «.») |
| Resaltador que se pinta (`.hl`), hexágono que se dibuja, barra del webinar | CSS personalizado de la página (copiar de `motion.css` y del bloque «Movimiento del Home» de `sections.css`) |
| Reducir movimiento | Ya está incluido en el CSS y en `field.js`; no requiere configuración |

## Montaje realizado (2026-12-18)
- Tema `cesoft-child` activo en cesoft.co. Cada página usa la plantilla **«Cesoft — página del prototipo»** (`page-templates/cesoft.php`), que muestra `paginas/<slug>.html` desde el propio tema (portada: `inicio.html`). En WordPress solo hay que crear la página con su slug y esa plantilla.
- En esas páginas el tema anula el Theme Builder de Elementor Pro (cabecera, pie, «Página individual»), quita sus estilos y scripts y oculta sus popups.
- Títulos y descripciones: filtros de SEOPress desde `paginas/paginas.json`. Páginas con estado `revision`: `noindex`.
- Google Ads `AW-18380240518` (antes lo ponía Google for WooCommerce) va en el `<head>` para visitantes no logueados.
- Páginas: portada = «Home» (1815) y «Contacto» (4370) reutilizadas (su contenido viejo sigue guardado); las otras 7 creadas nuevas.
- Para actualizar: `npm run build:elementor` → Apariencia → Temas → Añadir → Subir `cesoft-child.zip` → «Reemplazar el instalado con el subido».
