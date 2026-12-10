// Configuración central del sitio. Fuente: docs/mapa-navegacion-v7.md (§2).
// status: 'aprobado'  → la página tiene copy entregado y se publica/indexa.
//         'pendiente' → se genera una página provisional con noindex hasta recibir el copy.

export default {
  url: 'https://cesoft.co',
  lang: 'es-CO',
  name: 'Cesoft Colombia',
  lastmod: '2026-11-23',

  pages: [
    { path: '/', src: 'index.html', copy: 'content/copy/home.rev10.md', nav: 'Escuela', status: 'aprobado', priority: '1.0' },
    { path: '/talleres-emoactivos/', nav: 'Talleres EmoActivo', status: 'pendiente', priority: '0.9' },
    { path: '/metodologias/', nav: 'Metodologías', status: 'pendiente', priority: '0.8' },
    { path: '/productos/', nav: 'Productos', status: 'pendiente', priority: '0.7' },
    { path: '/gestion-conocimiento/', nav: 'Gestión del conocimiento', status: 'pendiente', priority: '0.8' },
    { path: '/consultoria/', nav: 'Consultoría', status: 'pendiente', priority: '0.9' },
    { path: '/nosotros/', nav: 'Nosotros', status: 'pendiente', priority: '0.6' },
    { path: '/contacto/', nav: 'Contacto', status: 'pendiente', priority: '0.5', cta: true },
  ],

  // Orden de concatenación de la hoja de estilos final (dist/assets/css/site.css).
  css: ['tokens.css', 'base.css', 'layout.css', 'components.css', 'motion.css', 'home.css'],
};
