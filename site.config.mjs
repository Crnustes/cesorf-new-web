// Configuración central del sitio. Fuente: docs/mapa-navegacion-v7.md (§2).
// status: 'aprobado'  → la página tiene copy entregado y se publica/indexa.
//         'pendiente' → se genera una página provisional con noindex hasta recibir el copy.
// nav:      texto del menú (sin nav = página fuera del menú).
// copySkip: líneas del documento de copy que son metadatos (versión, firma) y no van en la página.

export default {
  url: 'https://cesoft.co',
  lang: 'es-CO',
  name: 'Cesoft Colombia',
  lastmod: '2026-11-23',

  pages: [
    { path: '/', src: 'index.html', copy: 'content/copy/home.rev10.md', nav: 'Escuela', status: 'aprobado', priority: '1.0' },
    { path: '/talleres-emoactivos/', nav: 'Talleres EmoActivo', status: 'pendiente', priority: '0.9' },
    {
      path: '/metodologias/', src: 'metodologias.html', copy: 'content/copy/metodologias.aprobado.md',
      nav: 'Metodologías', status: 'aprobado', priority: '0.8', lastmod: '2026-12-05',
    },
    { path: '/productos/', nav: 'Productos', status: 'pendiente', priority: '0.7' },
    { path: '/gestion-conocimiento/', nav: 'Gestión del conocimiento', status: 'pendiente', priority: '0.8' },
    {
      path: '/consultoria/', src: 'consultoria.html', copy: 'content/copy/consultoria.v5.md',
      nav: 'Consultoría', status: 'aprobado', priority: '0.9', lastmod: '2026-12-07',
      copySkip: ['Consultoría — Opción 2', 'Lemon Digital · Cesoft Colombia · 7 de diciembre', 'Versión: v5 aprobada', 'lemon.digital · diana@lemon.digital'],
    },
    { path: '/nosotros/', nav: 'Nosotros', status: 'pendiente', priority: '0.6' },
    { path: '/contacto/', nav: 'Contacto', status: 'pendiente', priority: '0.5', cta: true },
    // Enlazada desde el copy de Metodologías; no figura en el mapa v7 (ver docs/pendientes.md)
    { path: '/unidades-de-aprendizaje/', label: 'Unidades de aprendizaje', status: 'pendiente', priority: '0.6' },
  ],

  // Orden de concatenación de la hoja de estilos final (dist/assets/css/site.css).
  // sections.css = secciones compartidas por todas las landings (hero, cifras, índice, capítulos, CTA, fuentes).
  css: ['tokens.css', 'base.css', 'layout.css', 'components.css', 'motion.css', 'sections.css', 'metodologias.css', 'consultoria.css'],
};
