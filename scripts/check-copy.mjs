// Verificador de copy. Para cada página con copy aprobado:
//  1. Cada fragmento del .md debe aparecer literal en el HTML generado (title, meta description o <body>).
//  2. Cada texto visible dentro de <main> debe existir en el .md (nada de copy inventado).
// Sale con código 1 si algo no cuadra.
import { readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import site from '../site.config.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// Etiquetas estructurales del documento de copy: no son texto visible.
const LABEL_PREFIXES = ['Title:', 'Meta description:', 'Eyebrow:', 'H1:', 'Subheadline:', 'CTA principal:', 'Microcopy:', 'CTA secundario:', 'Botón:', 'Microcopy legal:'];
const SKIP_LINES = new Set(['META', 'HERO', 'Franja de credibilidad', '---']);

const norm = (s) => s.normalize('NFC').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();

function cleanMd(s) {
  return s
    .replace(/^>\s?/, '') // citas
    .replace(/`/g, '') // código en línea (algunos copys marcan así los textos)
    .replace(/\\([|\-.#*_\[\]()!])/g, '$1') // escapes de markdown
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') // enlaces → texto
    .replace(/\*\*|\*|__/g, '') // énfasis
    .replace(/^#{1,6}\s*/, '') // encabezados
    .replace(/^\s*(?:[*—-]|\d+\.)\s+/, ''); // viñetas
}

function copySegments(md, skip = []) {
  const segments = [];
  // Copys en Word: la portada y el índice del documento (todo lo anterior a META) no van en la página
  if (/^# Contenido$/m.test(md)) md = md.slice(md.indexOf('## META'));
  for (const raw of md.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || /^\|\s*:?-{2,}/.test(line)) continue;
    const cells = line.startsWith('|') ? line.split(/(?<!\\)\|/).slice(1, -1) : [line];
    for (const cell of cells) {
      let text = norm(cleanMd(cell.trim()));
      for (const label of LABEL_PREFIXES) if (text.startsWith(label)) text = norm(text.slice(label.length));
      // skip: líneas de metadatos del documento de copy (encabezado de versión, firma), definidas por página
      if (text && !SKIP_LINES.has(text) && !skip.some((s) => text.startsWith(s))) segments.push(...text.split(' · '));
    }
  }
  return segments;
}

const decode = (s) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n));

const stripTags = (s) => norm(decode(s.replace(/<(script|style)[\s\S]*?<\/\1>/gi, '').replace(/<[^>]+>/g, '')));

function htmlTexts(html) {
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '';
  const desc = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] ?? '';
  const body = html.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? '';
  const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/i)?.[1] ?? '';
  // Bloques de texto visibles dentro de <main> (excluye aria-hidden y .visually-hidden)
  const cleanMain = main
    .replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi, '')
    .replace(/<([a-z0-9]+)[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/\1>/gi, '')
    // data-ui = microtexto de interfaz no proveniente del copy (registrado en docs/pendientes.md)
    .replace(/<([a-z0-9]+)[^>]*\sdata-ui\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  const blocks = [...cleanMain.matchAll(/<(h[1-6]|p|li|td|th|summary|figcaption|dt|dd|a)\b[^>]*>([\s\S]*?)<\/\1>/gi)]
    .filter((m) => !/<(p|li|h[1-6]|td|th|ul|ol|div|article)\b/i.test(m[2])) // solo bloques hoja
    .map((m) => stripTags(m[2]))
    .filter(Boolean);
  return { haystack: [stripTags(title), stripTags(desc), stripTags(body)].join(' \u0000 '), blocks };
}

let failures = 0;
for (const page of site.pages.filter((p) => p.copy && p.status !== 'pendiente')) {
  const md = await readFile(join(root, page.copy), 'utf8');
  const html = await readFile(join(root, 'dist', page.path, 'index.html'), 'utf8');
  const segments = copySegments(md, page.copySkip);
  const { haystack, blocks } = htmlTexts(html);
  const copyText = norm(segments.join(' '));

  const missing = segments.filter((s) => !haystack.includes(s));
  const invented = [...new Set(blocks)].filter((b) => !copyText.includes(b.replaceAll(' · ', ' ')));

  console.log(`\n${page.path}  (${page.copy})`);
  console.log(`  ${segments.length - missing.length}/${segments.length} fragmentos del copy presentes`);
  missing.forEach((s) => console.log(`  ✗ FALTA: «${s}»`));
  invented.forEach((s) => console.log(`  ✗ NO ESTÁ EN EL COPY: «${s}»`));
  if (!missing.length && !invented.length) console.log('  ✓ Copy íntegro: sin omisiones ni textos añadidos en <main>');
  failures += missing.length + invented.length;
}

process.exit(failures ? 1 : 0);
