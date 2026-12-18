// Capturas para aprobación del cliente: PNG escritorio, PNG móvil y PDF de una sola página.
// Uso: npm run capture  (requiere el servidor local en :4321 y Google Chrome instalado)
// Opcional: node scripts/capture.mjs /ruta/ nombre
import { spawn } from 'node:child_process';
import { mkdir, readdir, writeFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const path = process.argv[2] || '/';
const name = process.argv[3] || 'home';
const BASE = 'http://localhost:4321';
const OUT = 'entregables';
const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find(existsSync);
if (!CHROME) throw new Error('No se encontró Chrome/Edge');

const PORT = 9333;
const profile = join(tmpdir(), `cesoft-capture-${Date.now()}`);
const chrome = spawn(CHROME, [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', 'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try {
    target = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === 'page');
  } catch {}
}
if (!target) throw new Error('Chrome no respondió');

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let seq = 0;
const pending = new Map();
ws.addEventListener('message', (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
  }
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++seq;
  pending.set(id, { resolve, reject });
  ws.send(JSON.stringify({ id, method, params }));
});
const evaluate = async (expression) =>
  (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;

async function load(width, height, mobile, scale) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile });
  // Movimiento reducido: los bloques con data-reveal se muestran sin esperar al scroll
  await send('Emulation.setEmulatedMedia', { media: 'screen', features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await send('Page.navigate', { url: BASE + path });
  await sleep(500);
  await evaluate(`(async () => {
    document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = 'eager'));
    document.querySelectorAll('details').forEach((d) => (d.open = true)); // FAQ abiertas para revisar todo el copy
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.complete || new Promise((r) => (i.onload = i.onerror = r))));
    return true;
  })()`);
  await sleep(400);
  return evaluate('Math.ceil(document.documentElement.scrollHeight)');
}

async function shot(file, width, mobile, scale) {
  const h = await load(width, 900, mobile, scale);
  // Chrome repite la imagen a partir de 16384 px reales: las páginas largas se parten en tramos (-1, -2, …)
  const max = Math.floor(16000 / scale);
  const parts = Math.ceil(h / max);
  const step = Math.ceil(h / parts);
  for (const old of await readdir(OUT)) {
    if (old === file || old.match(/^(.+)-\d+\.png$/)?.[1] === file.replace('.png', '')) await rm(join(OUT, old));
  }
  for (let i = 0; i < parts; i++) {
    const height = Math.min(step, h - i * step);
    const { data } = await send('Page.captureScreenshot', {
      format: 'png', captureBeyondViewport: true,
      clip: { x: 0, y: i * step, width, height, scale: 1 },
    });
    const name = parts > 1 ? file.replace('.png', `-${i + 1}.png`) : file;
    await writeFile(join(OUT, name), Buffer.from(data, 'base64'));
    console.log(`  ${name}  ${width}×${height}`);
  }
}

await mkdir(OUT, { recursive: true });
await send('Page.enable');
await send('Runtime.enable');

await shot(`${name}-escritorio.png`, 1440, false, 1);
await shot(`${name}-movil.png`, 390, true, 2);

// PDF de una sola página larga (sin cortes), con los colores de fondo
const h = await load(1440, 900, false, 1);
const { data } = await send('Page.printToPDF', {
  printBackground: true, preferCSSPageSize: false,
  paperWidth: 1440 / 96, paperHeight: (h + 2) / 96,
  marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0,
});
await writeFile(join(OUT, `${name}.pdf`), Buffer.from(data, 'base64'));
console.log(`  ${name}.pdf  1 página · 1440×${h}`);

ws.close();
chrome.kill();
await sleep(300);
await rm(profile, { recursive: true, force: true }).catch(() => {});
