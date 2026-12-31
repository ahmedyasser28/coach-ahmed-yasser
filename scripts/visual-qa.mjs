import http from 'http';
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const DIST_DIR = path.resolve('dist');
const QA_DIR = path.resolve(
  'C:/Users/IT/.gemini/antigravity/brain/138dd485-91d5-492f-9004-3f5c95f66b66/scratch/qa-shots'
);
fs.mkdirSync(QA_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webm': 'video/webm',
  '.mp4': 'video/mp4',
  '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
};

function startDistServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = (req.url || '/').split('?')[0];
      let filePath = path.join(DIST_DIR, cleanUrl === '/' ? 'index.html' : cleanUrl);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(DIST_DIR, 'index.html');
      }
      const ext = path.extname(filePath).toLowerCase();
      const stat = fs.statSync(filePath);
      const range = req.headers.range;

      if (range && (ext === '.webm' || ext === '.mp4')) {
        const [s, e] = range.replace(/bytes=/, '').split('-');
        const start = parseInt(s, 10);
        const end = e ? parseInt(e, 10) : stat.size - 1;
        res.writeHead(206, {
          'Content-Range': `bytes ${start}-${end}/${stat.size}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': end - start + 1,
          'Content-Type': MIME[ext] || 'application/octet-stream',
        });
        fs.createReadStream(filePath, { start, end }).pipe(res);
      } else {
        res.writeHead(200, {
          'Content-Type': MIME[ext] || 'application/octet-stream',
          'Content-Length': stat.size,
          'Accept-Ranges': 'bytes',
        });
        fs.createReadStream(filePath).pipe(res);
      }
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

async function connectCDP(port) {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const tabs = await res.json();
      const page = tabs.find((t) => t.type === 'page');
      if (page?.webSocketDebuggerUrl) {
        const ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise((r, rej) => { ws.onopen = r; ws.onerror = rej; });
        let id = 1;
        const pending = new Map();
        const errors = [];
        ws.onmessage = (ev) => {
          const msg = JSON.parse(ev.data);
          if (msg.method === 'Runtime.exceptionThrown') {
            errors.push(msg.params.exceptionDetails?.text || 'Runtime exception');
          }
          if (msg.id && pending.has(msg.id)) {
            const { resolve, reject } = pending.get(msg.id);
            pending.delete(msg.id);
            if (msg.error) reject(new Error(msg.error.message));
            else resolve(msg.result);
          }
        };
        const send = (method, params = {}) =>
          new Promise((resolve, reject) => {
            const cid = id++;
            pending.set(cid, { resolve, reject });
            ws.send(JSON.stringify({ id: cid, method, params }));
          });
        return { ws, send, errors };
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Could not connect to Chrome CDP');
}

async function snap(send, fileName) {
  const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 88 });
  fs.writeFileSync(path.join(QA_DIR, fileName), Buffer.from(data, 'base64'));
  console.log(`SHOT: ${fileName}`);
}

async function evalJs(send, expression) {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  return r.result?.value;
}

async function main() {
  const { server, port } = await startDistServer();
  const cdpPort = 9231;
  const userDataDir = path.join(QA_DIR, 'chrome-qa-profile');
  fs.mkdirSync(userDataDir, { recursive: true });

  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    `--user-data-dir=${userDataDir}`,
    '--window-size=1440,900',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    '--no-first-run',
    `http://127.0.0.1:${port}/`,
  ], { stdio: 'ignore' });

  try {
    const { ws, send, errors } = await connectCDP(cdpPort);
    await send('Page.enable');
    await send('Runtime.enable');

    // === 1. DESKTOP EN (1440x900) ===
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1440, height: 900, deviceScaleFactor: 1, mobile: false,
    });
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/?lang=en` });
    await new Promise((r) => setTimeout(r, 3200));
    await snap(send, '01-desktop-en-hero.jpg');

    // Scroll through page to trigger lazy images & videos
    const metricsEn = await evalJs(send, `(async () => {
      const h = document.body.scrollHeight;
      for (let y = 0; y <= h; y += 700) {
        window.scrollTo(0, y);
        await new Promise(r => setTimeout(r, 280));
      }
      await new Promise(r => setTimeout(r, 900));
      const imgs = Array.from(document.querySelectorAll('img')).filter(i => i.offsetParent !== null);
      const brokenImgs = imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src);
      const videos = Array.from(document.querySelectorAll('video')).map(v => ({
        src: v.currentSrc || v.querySelector('source')?.getAttribute('src'),
        readyState: v.readyState,
        w: v.videoWidth,
        h: v.videoHeight,
      }));
      const wa = document.querySelector('a[href*="wa.me/201093660368"]')?.getAttribute('href');
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        scrollHeight: document.body.scrollHeight,
        lang: document.documentElement.lang,
        dir: document.documentElement.dir,
        imgCount: imgs.length,
        brokenImgs,
        videos,
        waFound: Boolean(wa),
      };
    })()`);
    console.log('DESKTOP_EN_METRICS:', JSON.stringify(metricsEn, null, 2));

    // Capture key chapter views on Desktop EN
    await evalJs(send, `document.getElementById('brand-film')?.scrollIntoView({behavior:'instant'})`);
    await new Promise((r) => setTimeout(r, 700));
    await snap(send, '02-desktop-en-brandfilm.jpg');

    await evalJs(send, `document.getElementById('coaching')?.scrollIntoView({behavior:'instant'})`);
    await new Promise((r) => setTimeout(r, 700));
    await snap(send, '03-desktop-en-coaching.jpg');

    await evalJs(send, `document.getElementById('transformations')?.scrollIntoView({behavior:'instant'})`);
    await new Promise((r) => setTimeout(r, 700));
    await snap(send, '04-desktop-en-transformations.jpg');

    await evalJs(send, `document.getElementById('about')?.scrollIntoView({behavior:'instant'})`);
    await new Promise((r) => setTimeout(r, 600));
    await snap(send, '05-desktop-en-about.jpg');

    await evalJs(send, `document.getElementById('discipline')?.scrollIntoView({behavior:'instant'})`);
    await new Promise((r) => setTimeout(r, 1200));
    await snap(send, '05b-desktop-en-discipline.jpg');

    const quranCheck = await evalJs(send, `(async () => {
      const a = new Audio('/audio/yasser-aldosari-an-najm-39-41.mp3');
      await new Promise((res, rej) => { a.onloadedmetadata = res; a.onerror = rej; setTimeout(() => rej('timeout'), 6000); });
      return { ok: true, duration: Number(a.duration.toFixed(2)) };
    })().catch(e => ({ ok: false, error: String(e) }))`);
    console.log('QURAN_AUDIO_CHECK:', JSON.stringify(quranCheck));

    const fontsLoaded = await evalJs(send, `Array.from(document.fonts).filter(f => f.status === 'loaded').map(f => f.family + ':' + f.weight)`);
    console.log('LOADED_FONTS_COUNT:', fontsLoaded?.length, 'FAMILIES:', [...new Set((fontsLoaded || []).map(x => x.split(':')[0]))]);

    // === 2. DESKTOP AR (1440x900) ===
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/?lang=ar` });
    await new Promise((r) => setTimeout(r, 3000));
    await snap(send, '06-desktop-ar-hero.jpg');
    const metricsAr = await evalJs(send, `({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      lang: document.documentElement.lang,
      dir: document.documentElement.dir,
      waHref: document.querySelector('a[href*="wa.me/201093660368"]')?.getAttribute('href'),
    })`);
    console.log('DESKTOP_AR_METRICS:', JSON.stringify(metricsAr, null, 2));

    // === 3. MOBILE EN & AR (390x844) ===
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390, height: 844, deviceScaleFactor: 2, mobile: true,
    });
    await send('Page.navigate', { url: `http://127.0.0.1:${port}/?lang=en` });
    await new Promise((r) => setTimeout(r, 3000));
    await snap(send, '07-mobile-en-hero.jpg');
    const mobEn = await evalJs(send, `({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    })`);
    console.log('MOBILE_EN_METRICS:', JSON.stringify(mobEn));

    await send('Page.navigate', { url: `http://127.0.0.1:${port}/?lang=ar` });
    await new Promise((r) => setTimeout(r, 3000));
    await snap(send, '08-mobile-ar-hero.jpg');
    const mobAr = await evalJs(send, `({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      dir: document.documentElement.dir,
    })`);
    console.log('MOBILE_AR_METRICS:', JSON.stringify(mobAr));

    console.log('RUNTIME_ERRORS:', JSON.stringify(errors));
    ws.close();
  } finally {
    chrome.kill();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
