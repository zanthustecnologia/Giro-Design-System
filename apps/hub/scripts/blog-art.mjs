/**
 * Renderiza uma ilustração do blog: blog-art/<nome>.html → public/images/blog/<nome>.webp.
 *
 *   pnpm --filter hub blog-art <nome>        uma imagem
 *   pnpm --filter hub blog-art --all         todas
 *
 * Abre o HTML num Edge ou Chrome sem janela, espera as fontes e recorta o elemento `.art`
 * em densidade 2 (o diagrama de 1200 px sai com 2400; a capa de 1600, com 3200).
 * O navegador vem de BROWSER; sem ela, usa o Edge no caminho padrão do Windows.
 */
/* global process, setTimeout, fetch, WebSocket, Buffer, console */
import { spawn } from 'node:child_process';
import { mkdtempSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HUB = join(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCES = join(HUB, 'blog-art');
const OUT = join(HUB, 'public/images/blog');
const BROWSER = process.env.BROWSER ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const PORT = 9471;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function openBrowser() {
  const profile = mkdtempSync(join(tmpdir(), 'blog-art-'));
  const browser = spawn(BROWSER, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank']);
  let page;
  for (let i = 0; i < 50 && !page; i++) {
    try {
      const targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
      page = targets.find((target) => target.type === 'page');
    } catch {
      /* o navegador ainda está subindo */
    }
    if (!page) await sleep(200);
  }
  if (!page) throw new Error(`Não foi possível abrir o navegador em ${BROWSER}. Defina BROWSER com o caminho do Edge ou do Chrome.`);

  const socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve) => (socket.onopen = resolve));
  let lastId = 0;
  const pending = new Map();
  socket.onmessage = (message) => {
    const data = JSON.parse(message.data);
    pending.get(data.id)?.(data.result);
  };
  const send = (method, params = {}) =>
    new Promise((resolve) => {
      const id = ++lastId;
      pending.set(id, resolve);
      socket.send(JSON.stringify({ id, method, params }));
    });
  const evaluate = async (expression) =>
    (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;
  const close = async () => {
    await send('Browser.close').catch(() => {});
    socket.close();
    browser.kill();
  };
  return { send, evaluate, close };
}

async function render(browser, name) {
  await browser.send('Page.navigate', { url: pathToFileURL(join(SOURCES, `${name}.html`)).href });
  await sleep(2500);
  await browser.evaluate('document.fonts.ready.then(() => true)');
  const box = await browser.evaluate(
    `(() => { const r = document.querySelector('.art').getBoundingClientRect(); return { x: r.left, y: r.top, width: r.width, height: r.height }; })()`,
  );
  const shot = await browser.send('Page.captureScreenshot', { format: 'webp', quality: 92, clip: { ...box, scale: 1 } });
  writeFileSync(join(OUT, `${name}.webp`), Buffer.from(shot.data, 'base64'));
  console.log(`${name}.webp  ${box.width * 2}×${Math.round(box.height * 2)}`);
}

const args = process.argv.slice(2);
const names = args.includes('--all')
  ? readdirSync(SOURCES).filter((file) => file.endsWith('.html')).map((file) => file.replace(/\.html$/, ''))
  : args;
if (!names.length) {
  console.error('Use: pnpm --filter hub blog-art <nome> | --all');
  process.exit(1);
}

const browser = await openBrowser();
await browser.send('Page.enable');
await browser.send('Emulation.setDeviceMetricsOverride', { width: 1700, height: 1200, deviceScaleFactor: 2, mobile: false });
try {
  for (const name of names) await render(browser, name);
} finally {
  await browser.close();
}
