// Build sin dependencias: parciales, navegación, CSS concatenado, sitemap.
import { readFile, writeFile, mkdir, rm, cp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import site from '../site.config.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(root, 'src');
const DIST = join(root, 'dist');
// BASE_PATH=/cesorf-new-web → vista previa en GitHub Pages (subcarpeta). Vacío en local y en producción.
const BASE = (process.env.BASE_PATH ?? '').replace(/\/+$/, '');

const read = (p) => readFile(p, 'utf8');
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function navItems(currentPath, { includeCta }) {
  return site.pages
    .filter((p) => (p.nav && (includeCta || !p.cta)) || (includeCta && p.footer))
    .map((p) => {
      const current = p.path === currentPath ? ' aria-current="page"' : '';
      return `<li><a href="${p.path}"${current}>${escapeHtml(p.nav ?? p.label)}</a></li>`;
    })
    .join('\n');
}

async function render(html, page) {
  // <!-- @include nombre.html -->
  const includeRe = /<!--\s*@include\s+([\w.-]+)\s*-->/g;
  while (includeRe.test(html)) {
    html = await replaceAsync(html, includeRe, async (_, name) => read(join(SRC, 'partials', name)));
  }
  return html
    .replace(/<!--\s*@nav:main\s*-->/g, navItems(page.path, { includeCta: false }))
    .replace(/<!--\s*@nav:footer\s*-->/g, navItems(page.path, { includeCta: true }))
    .replace(/\{\{(\w+)\}\}/g, (_, k) => escapeHtml(String(page[k] ?? '')))
    .replace(/\{\{site\.(\w+)\}\}/g, (_, k) => escapeHtml(String(site[k] ?? '')));
}

async function replaceAsync(str, re, fn) {
  const jobs = [];
  str.replace(re, (...args) => jobs.push(fn(...args)));
  const results = await Promise.all(jobs);
  let i = 0;
  return str.replace(re, () => results[i++]);
}

// Prefija las rutas absolutas del sitio (/assets/…, /metodologias/) con BASE y marca la vista previa como noindex.
// Las URL completas (https://cesoft.co/… del canonical y el JSON-LD) no se tocan.
function withBase(html, page) {
  if (!BASE) return page.status === 'aprobado' ? html : noindex(html);
  html = html
    .replace(/\b(href|src|action)="\/(?!\/)/g, `$1="${BASE}/`)
    .replace(/\bsrcset="([^"]*)"/g, (_, set) => `srcset="${set.replace(/(^|,\s*)\/(?!\/)/g, `$1${BASE}/`)}"`);
  return noindex(html);
}

function noindex(html) {
  const tag = '<meta name="robots" content="noindex, nofollow">';
  return /<meta\s+name="robots"[^>]*>/i.test(html)
    ? html.replace(/<meta\s+name="robots"[^>]*>/gi, tag)
    : html.replace(/<head>/i, `<head>\n    ${tag}`);
}

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}

async function build() {
  await rm(DIST, { recursive: true, force: true });
  await mkdir(join(DIST, 'assets', 'css'), { recursive: true });

  // Recursos estáticos
  await cp(join(SRC, 'assets', 'js'), join(DIST, 'assets', 'js'), { recursive: true });
  await cp(join(SRC, 'assets', 'img'), join(DIST, 'assets', 'img'), { recursive: true });
  await cp(join(SRC, 'static'), DIST, { recursive: true });

  // CSS
  const css = (await Promise.all(site.css.map((f) => read(join(SRC, 'assets', 'css', f))))).join('\n');
  await writeFile(join(DIST, 'assets', 'css', 'site.css'), minifyCss(css));

  // Páginas
  const pendingTpl = await read(join(SRC, 'templates', 'pending.html'));
  for (const page of site.pages) {
    const srcFile = page.src && join(SRC, 'pages', page.src);
    const tpl = srcFile && existsSync(srcFile) ? await read(srcFile) : pendingTpl;
    const out = join(DIST, page.path, 'index.html');
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, withBase(await render(tpl, { ...page, label: page.label ?? page.nav }), page));
  }

  // Sitemap (solo páginas aprobadas)
  const urls = site.pages
    .filter((p) => p.status === 'aprobado')
    .map((p) => `  <url>\n    <loc>${site.url}${p.path}</loc>\n    <lastmod>${p.lastmod ?? site.lastmod}</lastmod>\n    <priority>${p.priority}</priority>\n  </url>`)
    .join('\n');
  await writeFile(
    join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );

  console.log(`✓ Build listo en dist/ — ${site.pages.length} páginas (${site.pages.filter((p) => p.status === 'aprobado').length} aprobadas)${BASE ? ` · base ${BASE}` : ''}`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
