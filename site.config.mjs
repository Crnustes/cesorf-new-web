// Configuración central del sitio. Fuente: docs/mapa-navegacion-v7.md (§2).
// status: 'aprobado'  → la página tiene copy entregado y se publica/indexa.
//         'revision'  → copy entregado pero sin aprobar: se maqueta y se verifica, con noindex y fuera del sitemap.
//         'pendiente' → se genera una página provisional con noindex hasta recibir el copy.
// footer:   true = solo en el menú del pie (usa label).
// nav:      texto del menú (sin nav = página fuera del menú).
// copySkip: líneas del documento de copy que son metadatos (versión, firma) y no van en la página.

export default {
  url: 'https://cesoft.co',
  lang: 'es-CO',
  name: 'Cesoft Colombia',
  lastmod: '2026-11-23',

  pages: [
    { path: '/', src: 'index.html', copy: 'content/copy/home.rev10.md', nav: 'Escuela', status: 'aprobado', priority: '1.0' },
    {
      path: '/talleres-emoactivos/', src: 'talleres-emoactivos.html', copy: 'content/copy/webinars-emoactivos.v1.md',
      nav: 'Talleres EmoActivo', status: 'revision', priority: '0.9', lastmod: '2026-12-17',
      copySkip: ['lemon.digital · diana@lemon.digital'],
    },
    {
      path: '/metodologias/', src: 'metodologias.html', copy: 'content/copy/metodologias.aprobado.md',
      nav: 'Metodologías', status: 'aprobado', priority: '0.8', lastmod: '2026-12-05',
    },
    {
      path: '/productos/', src: 'productos.html', copy: 'content/copy/productos.v1.md',
      nav: 'Productos', status: 'revision', priority: '0.7', lastmod: '2026-12-17',
      copySkip: ['lemon.digital · diana@lemon.digital'],
    },
    {
      path: '/gestion-conocimiento/', src: 'gestion-conocimiento.html', copy: 'content/copy/gestion-conocimiento.v2.md',
      nav: 'Gestión del conocimiento', status: 'revision', priority: '0.8', lastmod: '2026-12-17',
      copySkip: ['lemon.digital · diana@lemon.digital'],
    },
    {
      path: '/consultoria/', src: 'consultoria.html', copy: 'content/copy/consultoria.v5.md',
      nav: 'Consultoría', status: 'aprobado', priority: '0.9', lastmod: '2026-12-07',
      copySkip: ['Consultoría — Opción 2', 'Lemon Digital · Cesoft Colombia · 7 de diciembre', 'Versión: v5 aprobada', 'lemon.digital · diana@lemon.digital'],
    },
    {
      path: '/nosotros/', src: 'nosotros.html', copy: 'content/copy/nosotros.v1.md',
      nav: 'Nosotros', status: 'revision', priority: '0.6', lastmod: '2026-12-17',
      copySkip: ['lemon.digital · diana@lemon.digital'],
    },
    {
      path: '/contacto/', src: 'contacto.html', copy: 'content/copy/contacto.v1.md',
      nav: 'Contacto', cta: true, status: 'revision', priority: '0.5', lastmod: '2026-12-17',
      copySkip: ['lemon.digital · diana@lemon.digital'],
    },
    // Enlazada desde el copy de Metodologías; no figura en el mapa v7 (ver docs/pendientes.md)
    {
      path: '/unidades-de-aprendizaje/', src: 'unidades-de-aprendizaje.html', copy: 'content/copy/unidades-de-aprendizaje.v1.md',
      label: 'Unidades de aprendizaje', footer: true, status: 'revision', priority: '0.6', lastmod: '2026-12-17',
      copySkip: ['lemon.digital · diana@lemon.digital'],
    },
  ],

  // Orden de concatenación de la hoja de estilos final (dist/assets/css/site.css).
  // sections.css = secciones compartidas por todas las landings (hero, cifras, índice, capítulos, CTA, fuentes).
  css: ['tokens.css', 'base.css', 'layout.css', 'components.css', 'motion.css', 'sections.css', 'metodologias.css', 'consultoria.css', 'landings.css'],
};
