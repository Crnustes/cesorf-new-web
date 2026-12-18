# cesoft.co — Rediseño

Prototipo estático del nuevo sitio de Cesoft Colombia / INN, Escuela de Innovación.
Se usa para la aprobación del cliente y como fuente para montarlo en WordPress + Elementor.

## Uso

```bash
npm run dev          # build + servidor local → http://localhost:4321
npm run build        # genera dist/
npm run check:copy   # verifica que el copy del cliente está íntegro (sin omisiones ni textos añadidos)
npm run capture      # PNG escritorio + PNG móvil + PDF de una página en entregables/ (con el servidor corriendo)
npm run build:elementor  # paquete para WordPress + Elementor en elementor/ (ver elementor/00-LEEME.md)
```

Requiere Node 20+. Sin dependencias: después de clonar, `npm run dev` funciona directamente.

`dist/`, `entregables/` y `elementor/` no se suben al repositorio; se regeneran con `npm run build`, `npm run capture` y `npm run build:elementor`.

## Vista previa para el cliente (GitHub Pages)

Cada push a `main` publica el sitio en **https://crnustes.github.io/cesorf-new-web/** (`.github/workflows/pages.yml`).
El workflow corre `check:copy` primero: si el copy no está íntegro, no se publica.
La vista previa sale con `noindex` para no competir con cesoft.co. Requisito único en el repo: *Settings → Pages → Source: GitHub Actions*.

`BASE_PATH=/cesorf-new-web npm run build` reproduce localmente el build de Pages (rutas con el prefijo de la subcarpeta).

## Estructura

```
content/copy/        Copy aprobado por el cliente (fuente de verdad, intocable)
content/media/       Originales: marca/ · metodologias/ (logos MAe, MTCi, KMi, mIGI, TiE…) · editorial/libros/ · eventos/ · fotos/
docs/                Mapa de navegación v7, prompts de imágenes, migración a Elementor, pendientes
site.config.mjs      Las 8 landings, su estado y orden del CSS
src/pages/           Una página HTML por landing
src/partials/        head, header, footer
src/templates/       Placeholder para páginas sin copy (noindex)
src/assets/css/      tokens → base → layout → components → motion → sections → <página>
src/assets/js/       main.js (menú, progreso, aparición, cifras) · field.js (red INN animada)
src/assets/img/      brand/ (logos optimizados) · editorial/ (WebP) · fotos/ (pendientes)
src/static/          robots.txt, llms.txt, favicon
scripts/             build, servidor local, verificador de copy
dist/                Salida (no editar a mano)
entregables/         Capturas y PDF para aprobación del cliente
```

## Estado de las páginas

| Ruta | Estado | Copy |
| --- | --- | --- |
| / | Maquetada, en revisión (2.ª ronda) | home.rev10 |
| /talleres-emoactivos/ | Maquetada, copy sin aprobar (noindex) | webinars-emoactivos.v1 |
| /metodologias/ | Maquetada, en revisión | metodologias.aprobado |
| /productos/ | Maquetada, copy sin aprobar (noindex) | productos.v1 |
| /gestion-conocimiento/ | Maquetada, copy sin aprobar (noindex) | gestion-conocimiento.v2 |
| /consultoria/ | Maquetada, en revisión | consultoria.v5 |
| /nosotros/ | Maquetada, copy sin aprobar (noindex) | nosotros.v1 |
| /contacto/ | Maquetada, copy sin aprobar (noindex) | contacto.v1 |
| /unidades-de-aprendizaje/ | Maquetada, copy sin aprobar (noindex) | unidades-de-aprendizaje.v1 |
