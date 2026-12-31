import http from 'http';
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import sharp from 'sharp';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const FFMPEG_PATH = path.join(
  process.env.LOCALAPPDATA,
  'ms-playwright',
  'ffmpeg-1013',
  'ffmpeg-win64.exe'
);

const VID_DIR = path.resolve('assets/training-videos');
const OUT_VIDEOS = path.resolve('public/generated/videos');
const TMP_DIR = path.resolve(
  'C:/Users/IT/.gemini/antigravity/brain/138dd485-91d5-492f-9004-3f5c95f66b66/scratch/training-montage-frames'
);
fs.mkdirSync(OUT_VIDEOS, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

// Curated 18-second (432 frames @ 24fps) cinematic training montage from Coach Ahmed's authentic gym footage:
// - Anchored on native 1920x1080 widescreen IMG_6855.MOV (4 distinct high-intensity athletic sequences)
// - Subtle 1.09x architectural crop removes tiny top-right editor watermark cleanly without cropping Ahmed
// - Smooth cross-dissolve cuts, cinematic contrast/cobalt balance, subtle AY watermark, zero audio
const CLIPS = [
  { file: '2026_11_04_02_22_IMG_6855.MOV', start: 7.5, duration: 4.5, label: 'INCLINE PRESS' },
  { file: '2026_11_04_02_22_IMG_6855.MOV', start: 21.5, duration: 4.5, label: 'FOCUS UNDER LOAD' },
  { file: '2026_11_04_02_22_IMG_6855.MOV', start: 35.5, duration: 4.0, label: 'DISCIPLINE' },
  { file: '2026_11_04_02_22_IMG_6855.MOV', start: 47.5, duration: 5.0, label: 'EXECUTION' },
];

const FPS = 24;
const TOTAL_SEC = CLIPS.reduce((s, c) => s + c.duration, 0); // 18.0s
const TOTAL_FRAMES = Math.round(TOTAL_SEC * FPS); // 432 frames

const HTML = `<!DOCTYPE html><html><body style="margin:0;background:#090B0E">
<video id="v" muted playsinline preload="auto" crossorigin="anonymous"></video>
<canvas id="c" width="1920" height="1080"></canvas>
<script>
const v = document.getElementById('v');
const c = document.getElementById('c');
const ctx = c.getContext('2d');
let loadedFile = '';

window.__LOAD = async (file) => {
  if (loadedFile === file) return;
  v.src = '/videos/' + encodeURIComponent(file);
  await new Promise((res, rej) => {
    v.onloadeddata = res;
    v.onerror = () => rej(new Error('Decode error'));
  });
  loadedFile = file;
};

// AY exact geometric monogram path for subtle cinematic corner signature
function drawAyWatermark(ctx) {
  ctx.save();
  ctx.translate(1788, 988);
  ctx.scale(0.62, 0.62);
  ctx.globalAlpha = 0.52;
  ctx.fillStyle = '#EEECE6';

  const partA = [[46.3,0],[0,60.4],[16.2,60.4],[23.9,49.4],[56.8,49.4],[50.2,39.2],[32.1,39.2],[45.3,21.0],[64.0,50.1],[71.0,38.0]];
  const partY = [[87.3,13.8],[100.0,13.8],[63.4,72.6],[28.5,72.6],[36.0,61.7],[57.5,61.7],[71.0,39.5]];

  for (const pts of [partA, partY]) {
    ctx.beginPath();
    pts.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#345DDF';
  ctx.beginPath();
  ctx.moveTo(87.3, 13.8); ctx.lineTo(100, 13.8); ctx.lineTo(96.2, 19.6); ctx.lineTo(83.4, 19.6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

window.__RENDER = async (timeSec, fadeAlpha, progress) => {
  v.currentTime = timeSec;
  await new Promise(r => { v.onseeked = r; });

  ctx.save();
  ctx.fillStyle = '#090B0E';
  ctx.fillRect(0, 0, 1920, 1080);

  // Subtle 1.09x architectural zoom + slight pan to crop tiny top-right watermark cleanly
  const scale = 1.09 + progress * 0.025;
  const dw = 1920 * scale;
  const dh = 1080 * scale;
  const dx = (1920 - dw) * 0.35; // bias slightly left so right-edge watermark is 100% outside frame
  const dy = (1080 - dh) * 0.62; // bias slightly down so top-edge watermark is 100% outside frame

  // Cinematic contrast, crisp clarity, balanced saturation
  ctx.filter = 'contrast(1.09) saturate(0.94) brightness(1.03)';
  ctx.drawImage(v, dx, dy, dw, dh);
  ctx.filter = 'none';

  // Subtle cinematic edge vignette preserving full face/physique brightness
  const vig = ctx.createRadialGradient(960, 520, 380, 960, 540, 1180);
  vig.addColorStop(0, 'rgba(9,11,14,0)');
  vig.addColorStop(1, 'rgba(9,11,14,0.48)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 1920, 1080);

  // Subtle widescreen letterbox bars (sleek editorial film framing)
  ctx.fillStyle = '#090B0E';
  ctx.fillRect(0, 0, 1920, 34);
  ctx.fillRect(0, 1046, 1920, 34);

  // Subtle AY brand signature in bottom-right
  drawAyWatermark(ctx);

  // Smooth fade-to-obsidian transition between cuts
  if (fadeAlpha > 0.001) {
    ctx.fillStyle = 'rgba(9,11,14,' + fadeAlpha.toFixed(3) + ')';
    ctx.fillRect(0, 0, 1920, 1080);
  }
  ctx.restore();

  return c.toDataURL('image/jpeg', 0.92);
};
</script></body></html>`;

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(HTML);
        return;
      }
      if (req.url.startsWith('/videos/')) {
        const name = decodeURIComponent(req.url.slice('/videos/'.length));
        const fp = path.join(VID_DIR, name);
        const stat = fs.statSync(fp);
        const range = req.headers.range;
        if (range) {
          const [s, e] = range.replace(/bytes=/, '').split('-');
          const start = parseInt(s, 10);
          const end = e ? parseInt(e, 10) : stat.size - 1;
          res.writeHead(206, {
            'Content-Range': `bytes ${start}-${end}/${stat.size}`,
            'Accept-Ranges': 'bytes',
            'Content-Length': end - start + 1,
            'Content-Type': 'video/mp4',
          });
          fs.createReadStream(fp, { start, end }).pipe(res);
        } else {
          res.writeHead(200, { 'Content-Length': stat.size, 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes' });
          fs.createReadStream(fp).pipe(res);
        }
        return;
      }
      res.writeHead(404); res.end();
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

async function connectCDP(port) {
  for (let i = 0; i < 40; i++) {
    try {
      const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = tabs.find((t) => t.type === 'page');
      if (page?.webSocketDebuggerUrl) {
        const ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise((r, rej) => { ws.onopen = r; ws.onerror = rej; });
        let id = 1; const pending = new Map();
        ws.onmessage = (ev) => {
          const msg = JSON.parse(ev.data);
          if (msg.id && pending.has(msg.id)) {
            const { resolve, reject } = pending.get(msg.id);
            pending.delete(msg.id);
            if (msg.error) reject(new Error(msg.error.message)); else resolve(msg.result);
          }
        };
        return { ws, send: (method, params = {}) => new Promise((resolve, reject) => {
          const cid = id++; pending.set(cid, { resolve, reject });
          ws.send(JSON.stringify({ id: cid, method, params }));
        })};
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('CDP connect failed');
}

async function encodeWebm(frameFiles, outName, scaleFilter, crf) {
  const outPath = path.join(OUT_VIDEOS, outName);
  const args = [
    '-y',
    '-f', 'image2pipe',
    '-vcodec', 'mjpeg',
    '-framerate', String(FPS),
    '-i', 'pipe:0',
  ];
  if (scaleFilter) args.push('-vf', scaleFilter);
  args.push(
    '-an', // strictly strip any audio
    '-c:v', 'libvpx-vp9',
    '-crf', String(crf),
    '-b:v', '0',
    '-deadline', 'good',
    '-cpu-used', '4',
    '-pix_fmt', 'yuv420p',
    outPath
  );

  const ff = spawn(FFMPEG_PATH, args);
  let stderr = '';
  ff.stderr.on('data', (d) => { stderr += d.toString(); });
  const done = new Promise((res, rej) => {
    ff.on('close', (code) => code === 0 ? res() : rej(new Error(`ffmpeg ${code}: ${stderr.slice(-400)}`)));
  });

  for (const fp of frameFiles) {
    const buf = fs.readFileSync(fp);
    if (!ff.stdin.write(buf)) {
      await new Promise((r) => ff.stdin.once('drain', r));
    }
  }
  ff.stdin.end();
  await done;

  const mb = (fs.statSync(outPath).size / (1024 * 1024)).toFixed(2);
  console.log(`ENCODED ${outName}: ${mb} MB (${frameFiles.length} frames @ ${FPS}fps)`);
}

async function main() {
  const { server, port } = await startServer();
  const cdpPort = 9237;
  const prof = path.join(TMP_DIR, 'profile');
  fs.mkdirSync(prof, { recursive: true });
  const framesDir = path.join(TMP_DIR, 'frames');
  fs.rmSync(framesDir, { recursive: true, force: true });
  fs.mkdirSync(framesDir, { recursive: true });

  const chrome = spawn(CHROME_PATH, [
    '--headless=new', `--remote-debugging-port=${cdpPort}`, `--user-data-dir=${prof}`,
    '--window-size=1920,1080', '--no-first-run', `http://127.0.0.1:${port}/`,
  ], { stdio: 'ignore' });

  const frameFiles = [];
  try {
    const { ws, send } = await connectCDP(cdpPort);
    await send('Runtime.enable');
    await new Promise((r) => setTimeout(r, 800));

    let globalFrame = 0;
    for (let ci = 0; ci < CLIPS.length; ci++) {
      const clip = CLIPS[ci];
      await send('Runtime.evaluate', {
        expression: `window.__LOAD(${JSON.stringify(clip.file)})`,
        returnByValue: true,
        awaitPromise: true,
      });

      const clipFrames = Math.round(clip.duration * FPS);
      const fadeFrames = 7; // crisp ~0.29s cinematic transition
      console.log(`Rendering clip ${ci + 1}/${CLIPS.length} (${clip.label}, ${clipFrames} frames)...`);

      for (let f = 0; f < clipFrames; f++) {
        const localT = clip.start + f / FPS;
        const progress = f / clipFrames;
        let fadeAlpha = 0;
        if (f < fadeFrames) fadeAlpha = 1 - f / fadeFrames;
        else if (f > clipFrames - fadeFrames) fadeAlpha = (f - (clipFrames - fadeFrames)) / fadeFrames;

        const r = await send('Runtime.evaluate', {
          expression: `window.__RENDER(${localT.toFixed(4)}, ${fadeAlpha.toFixed(4)}, ${progress.toFixed(4)})`,
          returnByValue: true,
          awaitPromise: true,
        });
        const dataUrl = r.result.value;
        const buf = Buffer.from(dataUrl.replace(/^data:image\/jpeg;base64,/, ''), 'base64');
        const fp = path.join(framesDir, `frame_${String(globalFrame).padStart(4, '0')}.jpg`);
        fs.writeFileSync(fp, buf);
        frameFiles.push(fp);

        // Save crisp poster frame from peak close-up focus shot (clip 2, mid-frame)
        if (ci === 1 && f === Math.floor(clipFrames * 0.45)) {
          await sharp(buf).webp({ quality: 95 }).toFile(path.join(OUT_VIDEOS, 'training-montage-poster.webp'));
          console.log('SAVED training-montage-poster.webp');
        }
        globalFrame++;
      }
    }

    ws.close();
  } finally {
    chrome.kill();
    server.close();
  }

  // Encode 1080p desktop (~6-11 MB) and 720p mobile (~3-6 MB), strictly <20 MB for Cloudflare Pages Free
  await encodeWebm(frameFiles, 'training-montage-1080p.webm', null, 28);
  await encodeWebm(frameFiles, 'training-montage-mobile.webm', 'scale=1280:720', 30);
  console.log(`TRAINING MONTAGE COMPLETE (${TOTAL_SEC}s, ${TOTAL_FRAMES} frames).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
