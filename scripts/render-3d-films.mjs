import http from 'http';
import fs from 'fs';
import path from 'path';
import { spawn, execFileSync } from 'child_process';
import sharp from 'sharp';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const FFMPEG_PATH = path.join(
  process.env.LOCALAPPDATA,
  'ms-playwright',
  'ffmpeg-1013',
  'ffmpeg-win64.exe'
);

const OUT_VIDEOS = path.resolve('public/generated/videos');
const OUT_3D = path.resolve('public/generated/3d');
const TMP_FRAMES = path.resolve(
  'C:/Users/IT/.gemini/antigravity/brain/138dd485-91d5-492f-9004-3f5c95f66b66/scratch/video-frames'
);
fs.mkdirSync(OUT_VIDEOS, { recursive: true });
fs.mkdirSync(OUT_3D, { recursive: true });
fs.mkdirSync(TMP_FRAMES, { recursive: true });

// Exact approved interlocking AY monogram coordinates
const AY_A = [
  [46.3, 0], [0, 60.4], [16.2, 60.4], [23.9, 49.4], [56.8, 49.4],
  [50.2, 39.2], [32.1, 39.2], [45.3, 21.0], [64.0, 50.1], [71.0, 38.0],
];
const AY_Y = [
  [87.3, 13.8], [100.0, 13.8], [63.4, 72.6], [28.5, 72.6],
  [36.0, 61.7], [57.5, 61.7], [71.0, 39.5],
];

const RENDERER_HTML = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<style>
  html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #090B0E; }
  canvas { display: block; width: 100%; height: 100%; }
</style>
<script type="importmap">
{
  "imports": {
    "three": "/node_modules/three/build/three.module.js",
    "three/addons/": "/node_modules/three/examples/jsm/"
  }
}
</script>
</head>
<body>
<script type="module">
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const AY_A = ${JSON.stringify(AY_A)};
const AY_Y = ${JSON.stringify(AY_Y)};

const W = 1920, H = 1080;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setSize(W, H, false);
renderer.setPixelRatio(1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.28;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);

const pmrem = new THREE.PMREMGenerator(renderer);
const envRT = pmrem.fromScene(new RoomEnvironment(), 0.035);

function createBrushedTitanium(size = 1024) {
  const aC = document.createElement('canvas'); aC.width = aC.height = size;
  const aCtx = aC.getContext('2d');
  const g = aCtx.createLinearGradient(0, 0, size, size);
  g.addColorStop(0, '#cfd7e2'); g.addColorStop(0.35, '#8994a3');
  g.addColorStop(0.65, '#bcc6d4'); g.addColorStop(1, '#505b6b');
  aCtx.fillStyle = g; aCtx.fillRect(0, 0, size, size);

  const bC = document.createElement('canvas'); bC.width = bC.height = size;
  const bCtx = bC.getContext('2d'); bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, size, size);

  const rC = document.createElement('canvas'); rC.width = rC.height = size;
  const rCtx = rC.getContext('2d'); rCtx.fillStyle = '#484848'; rCtx.fillRect(0, 0, size, size);

  let seed = 42;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  for (let i = -size; i < size * 2; i += 2) {
    const s = rand();
    const alpha = 0.05 + s * 0.16;
    aCtx.strokeStyle = s > 0.5 ? \`rgba(255,255,255,\${alpha})\` : \`rgba(16,24,36,\${alpha})\`;
    aCtx.lineWidth = rand() * 1.6 + 0.5;
    aCtx.beginPath(); aCtx.moveTo(i, 0); aCtx.lineTo(i - size * 0.72, size); aCtx.stroke();

    const bv = Math.floor(96 + s * 68);
    bCtx.strokeStyle = \`rgb(\${bv},\${bv},\${bv})\`; bCtx.lineWidth = 1.1;
    bCtx.beginPath(); bCtx.moveTo(i, 0); bCtx.lineTo(i - size * 0.72, size); bCtx.stroke();

    const rv = Math.floor(38 + s * 78);
    rCtx.strokeStyle = \`rgb(\${rv},\${rv},\${rv})\`; rCtx.lineWidth = 1.2;
    rCtx.beginPath(); rCtx.moveTo(i, 0); rCtx.lineTo(i - size * 0.72, size); rCtx.stroke();
  }
  const albedo = new THREE.CanvasTexture(aC); albedo.colorSpace = THREE.SRGBColorSpace;
  const bump = new THREE.CanvasTexture(bC);
  const rough = new THREE.CanvasTexture(rC);
  [albedo, bump, rough].forEach(t => {
    t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping;
    t.repeat.set(0.15, 0.15); t.offset.set(0.5, 0.5); t.needsUpdate = true;
  });
  return { albedo, bump, rough };
}

function makeAyShape(pts) {
  const s = new THREE.Shape();
  pts.forEach(([x, y], i) => {
    const sx = (x - 50) * 0.072;
    const sy = -(y - 36.3) * 0.072;
    if (i === 0) s.moveTo(sx, sy); else s.lineTo(sx, sy);
  });
  s.closePath();
  return s;
}

const maps = createBrushedTitanium(1024);

// ==================== FILM A: AY BRAND SIGNATURE ====================
function buildFilmA() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x07090d);
  scene.fog = new THREE.FogExp2(0x07090d, 0.045);
  scene.environment = envRT.texture;

  const camera = new THREE.PerspectiveCamera(34, W / H, 0.1, 100);

  const faceMat = new THREE.MeshStandardMaterial({
    color: 0xdce3ed, metalness: 0.97, roughness: 0.26,
    map: maps.albedo, bumpMap: maps.bump, bumpScale: 0.028, roughnessMap: maps.rough, envMapIntensity: 1.7,
  });
  const bevelMat = new THREE.MeshStandardMaterial({
    color: 0x111e3c, metalness: 0.95, roughness: 0.18,
    emissive: new THREE.Color(0x2854e8), emissiveIntensity: 0.85, envMapIntensity: 1.4,
  });

  const opts = { depth: 0.68, bevelEnabled: true, bevelThickness: 0.11, bevelSize: 0.085, bevelSegments: 8, steps: 1 };
  const geoA = new THREE.ExtrudeGeometry(makeAyShape(AY_A), opts);
  const geoY = new THREE.ExtrudeGeometry(makeAyShape(AY_Y), opts);
  geoY.translate(0, 0, 0.1);

  const sculpture = new THREE.Group();
  sculpture.add(new THREE.Mesh(geoA, [faceMat, bevelMat]), new THREE.Mesh(geoY, [faceMat, bevelMat]));
  const box = new THREE.Box3().setFromObject(sculpture);
  sculpture.position.sub(box.getCenter(new THREE.Vector3()));

  const edgeMat = new THREE.LineBasicMaterial({ color: 0x7ba1ff, transparent: true, opacity: 0.35 });
  sculpture.add(
    new THREE.LineSegments(new THREE.EdgesGeometry(geoA, 26), edgeMat),
    new THREE.LineSegments(new THREE.EdgesGeometry(geoY, 26), edgeMat)
  );
  scene.add(sculpture);

  // Obsidian studio pedestal floor with subtle cobalt reflection sheen
  const floorGeo = new THREE.PlaneGeometry(40, 40);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x090c12, metalness: 0.85, roughness: 0.22, envMapIntensity: 0.5,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -2.85;
  scene.add(floor);

  // Architectural background monolith slabs
  const slabMat = new THREE.MeshStandardMaterial({ color: 0x0d131d, metalness: 0.78, roughness: 0.42 });
  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    const slab = new THREE.Mesh(new THREE.BoxGeometry(1.1, 14, 0.4), slabMat);
    slab.position.set(i * 3.1, 0, -6.5 - Math.abs(i) * 1.1);
    slab.rotation.y = i * 0.08;
    scene.add(slab);
  }

  // Sweeping studio lighting rig
  const keyLight = new THREE.DirectionalLight(0xf6f9ff, 3.2);
  keyLight.position.set(-6, 7, 8);
  scene.add(keyLight);

  const sweepLight = new THREE.PointLight(0x4b7bff, 85, 26, 1.5);
  scene.add(sweepLight);

  const rimRight = new THREE.DirectionalLight(0x345ddf, 6.8);
  rimRight.position.set(7, -1.5, 1.5);
  scene.add(rimRight);

  const underGlow = new THREE.PointLight(0x2d58e6, 38, 14, 1.6);
  underGlow.position.set(0.4, -2.5, 0.8);
  scene.add(underGlow);

  // Subtle metallic motes
  const pCount = 140;
  const pPos = new Float32Array(pCount * 3);
  let s2 = 1337;
  const r2 = () => { s2 = (s2 * 16807) % 2147483647; return (s2 - 1) / 2147483646; };
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (r2() - 0.5) * 16;
    pPos[i * 3 + 1] = (r2() - 0.5) * 8;
    pPos[i * 3 + 2] = (r2() - 0.5) * 9;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
    color: 0x8fb0ff, size: 0.038, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  scene.add(particles);

  return (t) => {
    // t in [0..1] over 5.0 seconds
    const easeOutCubic = x => 1 - Math.pow(1 - x, 3);
    const easeInOut = x => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

    if (t < 0.36) {
      // Phase 1: Macro brushed titanium bevel glide
      const p = easeInOut(t / 0.36);
      camera.position.set(
        THREE.MathUtils.lerp(-2.4, 1.4, p),
        THREE.MathUtils.lerp(1.4, -0.4, p),
        THREE.MathUtils.lerp(3.2, 4.6, p)
      );
      camera.lookAt(THREE.MathUtils.lerp(-0.5, 0.3, p), THREE.MathUtils.lerp(0.6, -0.2, p), 0);
    } else {
      // Phase 2: Sweeping crane reveal into sculptural hero composition
      const p = easeOutCubic((t - 0.36) / 0.64);
      camera.position.set(
        THREE.MathUtils.lerp(1.4, -0.35, p),
        THREE.MathUtils.lerp(-0.4, 0.25, p),
        THREE.MathUtils.lerp(4.6, 8.9, p)
      );
      camera.lookAt(0, -0.1, 0);
    }

    sculpture.rotation.y = THREE.MathUtils.lerp(-0.58, -0.18, easeInOut(t)) + Math.sin(t * Math.PI * 2) * 0.04;
    sculpture.rotation.x = THREE.MathUtils.lerp(0.16, 0.05, easeInOut(t));

    // Dramatic studio light sweep across brushed titanium face
    const sweepX = THREE.MathUtils.lerp(-8, 8, easeInOut(t));
    sweepLight.position.set(sweepX, 2.2 + Math.sin(t * Math.PI) * 2.5, 3.6);
    bevelMat.emissiveIntensity = 0.65 + Math.sin(t * Math.PI * 2) * 0.35;
    particles.rotation.y = t * 0.25;

    renderer.render(scene, camera);
  };
}

// ==================== FILM B: ATHLETIC MOMENTUM ====================
function buildFilmB() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x080b10);
  scene.fog = new THREE.FogExp2(0x080b10, 0.058);
  scene.environment = envRT.texture;

  const camera = new THREE.PerspectiveCamera(44, W / H, 0.1, 100);

  const finMat = new THREE.MeshStandardMaterial({
    color: 0x1b2636, metalness: 0.94, roughness: 0.24,
    map: maps.albedo, bumpMap: maps.bump, bumpScale: 0.02, envMapIntensity: 1.5,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x345ddf, metalness: 0.6, roughness: 0.15,
    emissive: new THREE.Color(0x345ddf), emissiveIntensity: 2.2,
  });

  // Seamless looping tunnel of angular AY-inspired architectural titanium portals
  const count = 24;
  const spacing = 3.2;
  const totalLen = count * spacing;
  const portals = [];

  for (let i = 0; i < count; i++) {
    const g = new THREE.Group();
    const z = -i * spacing;

    // Left & right 54-degree angled brushed titanium monolith fins
    const leftFin = new THREE.Mesh(new THREE.BoxGeometry(0.42, 7.5, 1.3), finMat);
    leftFin.position.set(-4.2, 0, 0);
    leftFin.rotation.z = -0.32;
    g.add(leftFin);

    const rightFin = new THREE.Mesh(new THREE.BoxGeometry(0.42, 7.5, 1.3), finMat);
    rightFin.position.set(4.2, 0, 0);
    rightFin.rotation.z = 0.32;
    g.add(rightFin);

    // Overhead precision titanium beam
    const topBeam = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.24, 0.9), finMat);
    topBeam.position.set(0, 3.6, 0);
    g.add(topBeam);

    // Crisp cobalt laser edge accent on alternating fins
    if (i % 2 === 0) {
      const stripL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 6.2, 0.06), accentMat);
      stripL.position.set(-3.92, 0, 0.66);
      stripL.rotation.z = -0.32;
      g.add(stripL);

      const stripR = new THREE.Mesh(new THREE.BoxGeometry(0.04, 6.2, 0.06), accentMat);
      stripR.position.set(3.92, 0, 0.66);
      stripR.rotation.z = 0.32;
      g.add(stripR);
    }

    g.position.z = z;
    scene.add(g);
    portals.push({ group: g, baseZ: z });
  }

  // Reflective dark track floor
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 160),
    new THREE.MeshStandardMaterial({ color: 0x0b1018, metalness: 0.88, roughness: 0.25 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -3.2, -40);
  scene.add(floor);

  const l1 = new THREE.PointLight(0x4f7dff, 110, 28, 1.4);
  const l2 = new THREE.PointLight(0xeef3ff, 55, 24, 1.5);
  scene.add(l1, l2);

  return (t) => {
    // Seamless loop: advance exactly 4 portal spacings over t in [0..1)
    const travel = t * spacing * 4;
    for (const p of portals) {
      let z = p.baseZ + travel;
      while (z > 4) z -= totalLen;
      p.group.position.z = z;
    }

    camera.position.set(
      Math.sin(t * Math.PI * 2) * 0.45,
      -0.35 + Math.cos(t * Math.PI * 2) * 0.18,
      2.4
    );
    camera.lookAt(Math.sin(t * Math.PI * 2) * 0.15, -0.1, -18);

    l1.position.set(Math.sin(t * Math.PI * 2) * 2.4, 1.6, -6 - Math.cos(t * Math.PI * 2) * 4);
    l2.position.set(-Math.sin(t * Math.PI * 2) * 2.2, -1.2, -14);

    renderer.render(scene, camera);
  };
}

// ==================== FILM C: COACHING SYSTEM VISUALIZATION ====================
function makeCardTexture(title, badge, lines, accentPct) {
  const c = document.createElement('canvas');
  c.width = 768; c.height = 512;
  const ctx = c.getContext('2d');

  // Obsidian architectural glass panel
  const grad = ctx.createLinearGradient(0, 0, 768, 512);
  grad.addColorStop(0, '#121a26');
  grad.addColorStop(1, '#090d14');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 512);

  // Subtle top cobalt highlight bar
  ctx.fillStyle = '#345DDF';
  ctx.fillRect(0, 0, 768, 6);

  // Border
  ctx.strokeStyle = 'rgba(146, 155, 165, 0.28)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, 765, 509);

  // Badge
  ctx.fillStyle = 'rgba(52, 93, 223, 0.2)';
  ctx.fillRect(42, 38, 220, 38);
  ctx.fillStyle = '#7ea3ff';
  ctx.font = 'bold 18px Arial, sans-serif';
  ctx.fillText(badge, 56, 63);

  // Illustrative tag
  ctx.fillStyle = 'rgba(146, 155, 165, 0.65)';
  ctx.font = '14px Arial, sans-serif';
  ctx.fillText('ILLUSTRATIVE SYSTEM', 540, 62);

  // Title
  ctx.fillStyle = '#EEECE6';
  ctx.font = 'bold 38px Arial, sans-serif';
  ctx.fillText(title, 42, 134);

  // Structured rows
  lines.forEach(([k, v], i) => {
    const y = 186 + i * 86;
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.fillRect(42, y, 684, 68);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(42, y, 684, 68);

    ctx.fillStyle = '#929BA5';
    ctx.font = 'bold 17px Arial, sans-serif';
    ctx.fillText(k, 64, y + 30);

    ctx.fillStyle = '#EEECE6';
    ctx.font = '20px Arial, sans-serif';
    ctx.fillText(v, 64, y + 56);

    // Mini cobalt indicator bar
    ctx.fillStyle = 'rgba(52,93,223,0.22)';
    ctx.fillRect(540, y + 26, 160, 12);
    ctx.fillStyle = '#345DDF';
    ctx.fillRect(540, y + 26, 160 * (accentPct[i] || 0.75), 12);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function buildFilmC() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x090c12);
  scene.fog = new THREE.FogExp2(0x090c12, 0.042);
  scene.environment = envRT.texture;

  const camera = new THREE.PerspectiveCamera(36, W / H, 0.1, 100);

  const specs = [
    {
      title: '01 · TRAINING STRUCTURE',
      badge: 'CUSTOM PROGRAM',
      lines: [
        ['SPLIT & VOLUME', 'Built around your schedule & recovery'],
        ['EXERCISE SELECTION', 'Matched to your gym or home setup'],
        ['PROGRESSION', 'Structured load & performance tracking'],
      ],
      pct: [0.88, 0.78, 0.92],
      pos: [-3.4, 0.45, 0.6],
      rotY: 0.24,
    },
    {
      title: '02 · NUTRITION FRAMEWORK',
      badge: 'SUSTAINABLE FUEL',
      lines: [
        ['DAILY TARGETS', 'Calibrated calories & protein structure'],
        ['FLEXIBLE SWAPS', 'Real foods that fit your daily routine'],
        ['RECOVERY HABITS', 'Hydration, sleep & energy alignment'],
      ],
      pct: [0.84, 0.90, 0.76],
      pos: [0, 0, -0.4],
      rotY: 0,
    },
    {
      title: '03 · CHECK-IN & ADJUST',
      badge: 'ONGOING LOOP',
      lines: [
        ['PROGRESS REVIEW', 'Photos, training logs & energy feedback'],
        ['SMART ADJUSTMENTS', 'Updated proactively before plateaus'],
        ['DIRECT COACHING', '1-on-1 WhatsApp & strategy calls'],
      ],
      pct: [0.94, 0.86, 0.98],
      pos: [3.4, -0.45, 0.6],
      rotY: -0.24,
    },
  ];

  const cards = specs.map((sp) => {
    const tex = makeCardTexture(sp.title, sp.badge, sp.lines, sp.pct);
    const mat = new THREE.MeshStandardMaterial({
      map: tex, metalness: 0.35, roughness: 0.28, envMapIntensity: 0.9,
    });
    const sideMat = new THREE.MeshStandardMaterial({
      color: 0x1d2d4a, metalness: 0.9, roughness: 0.2, emissive: 0x1a3899, emissiveIntensity: 0.45,
    });
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 2.13, 0.08),
      [sideMat, sideMat, sideMat, sideMat, mat, sideMat]
    );
    mesh.position.set(...sp.pos);
    mesh.rotation.y = sp.rotY;
    scene.add(mesh);
    return { mesh, base: sp };
  });

  // Subtle architectural grid floor
  const grid = new THREE.GridHelper(32, 32, 0x345ddf, 0x18232e);
  grid.position.y = -2.3;
  grid.material.transparent = true;
  grid.material.opacity = 0.32;
  scene.add(grid);

  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(-4, 6, 8);
  const rim = new THREE.PointLight(0x345ddf, 65, 24, 1.5);
  rim.position.set(0, 2.5, 4.5);
  scene.add(key, rim);

  return (t) => {
    const angle = t * Math.PI * 2;
    camera.position.set(
      Math.sin(angle) * 2.2,
      0.35 + Math.cos(angle) * 0.28,
      7.4 + Math.sin(angle) * 0.4
    );
    camera.lookAt(0, 0, 0);

    cards.forEach((c, idx) => {
      c.mesh.position.y = c.base.pos[1] + Math.sin(angle + idx * 2.1) * 0.14;
      c.mesh.rotation.y = c.base.rotY + Math.sin(angle + idx) * 0.05;
    });
    rim.position.x = Math.sin(angle) * 4.5;

    renderer.render(scene, camera);
  };
}

window.__SCENES = {
  A: buildFilmA(),
  B: buildFilmB(),
  C: buildFilmC(),
};
window.__RENDER_FRAME = (film, t) => {
  window.__SCENES[film](t);
  return renderer.domElement.toDataURL('image/png');
};
window.__READY = true;
</script>
</body>
</html>`;

// Minimal local HTTP server serving node_modules + renderer HTML
function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      if (req.url === '/' || req.url === '/index.html') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(RENDERER_HTML);
        return;
      }
      const filePath = path.join(process.cwd(), req.url.split('?')[0]);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        const ext = path.extname(filePath);
        const mime = ext === '.js' ? 'application/javascript' : 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': mime });
        fs.createReadStream(filePath).pipe(res);
      } else {
        res.writeHead(404);
        res.end('Not found');
      }
    });
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
  });
}

async function connectCDP(port) {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const tabs = await res.json();
      const page = tabs.find((t) => t.type === 'page');
      if (page && page.webSocketDebuggerUrl) {
        const ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise((r, rej) => {
          ws.onopen = r;
          ws.onerror = rej;
        });
        let id = 1;
        const pending = new Map();
        ws.onmessage = (ev) => {
          const msg = JSON.parse(ev.data);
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
        return { ws, send };
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Could not connect to Chrome CDP');
}

async function encodeFilmWebm(frameDir, outBaseName, fps = 30) {
  const webmPath = path.join(OUT_VIDEOS, `${outBaseName}.webm`);
  const files = fs
    .readdirSync(frameDir)
    .filter((f) => f.endsWith('.png') || f.endsWith('.jpg'))
    .sort();

  const ff = spawn(FFMPEG_PATH, [
    '-y',
    '-f', 'image2pipe',
    '-vcodec', 'mjpeg',
    '-framerate', String(fps),
    '-i', 'pipe:0',
    '-c:v', 'libvpx-vp9',
    '-crf', '24',
    '-b:v', '0',
    '-deadline', 'good',
    '-cpu-used', '4',
    '-pix_fmt', 'yuv420p',
    webmPath,
  ]);

  let stderr = '';
  ff.stderr.on('data', (d) => { stderr += d.toString(); });

  const done = new Promise((resolve, reject) => {
    ff.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exited ${code}: ${stderr.slice(-500)}`));
    });
  });

  for (const f of files) {
    const full = path.join(frameDir, f);
    const jpgBuf = f.endsWith('.jpg')
      ? fs.readFileSync(full)
      : await sharp(full).jpeg({ quality: 94 }).toBuffer();
    if (!ff.stdin.write(jpgBuf)) {
      await new Promise((r) => ff.stdin.once('drain', r));
    }
  }
  ff.stdin.end();
  await done;

  const webmSize = (fs.statSync(webmPath).size / 1024).toFixed(0);
  console.log(`ENCODED ${outBaseName}.webm (${webmSize} KB, ${files.length} frames @ ${fps}fps)`);
}

async function main() {
  const { server, port } = await startServer();
  const cdpPort = 9229;
  const userDataDir = path.join(TMP_FRAMES, 'chrome-profile');
  fs.mkdirSync(userDataDir, { recursive: true });

  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${cdpPort}`,
    `--user-data-dir=${userDataDir}`,
    '--window-size=1920,1080',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    '--use-gl=angle',
    '--disable-gpu-sandbox',
    '--no-first-run',
    `http://127.0.0.1:${port}/`,
  ], { stdio: 'ignore' });

  try {
    const { ws, send } = await connectCDP(cdpPort);
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false,
    });

    // Wait for Three.js scenes to initialize
    for (let i = 0; i < 60; i++) {
      const r = await send('Runtime.evaluate', { expression: 'Boolean(window.__READY)', returnByValue: true });
      if (r.result?.value) break;
      await new Promise((res) => setTimeout(res, 200));
    }

    const films = [
      { key: 'A', name: 'ay-brand-signature', frames: 150, fps: 30, posterFrame: 132 },
      { key: 'B', name: 'athletic-momentum', frames: 144, fps: 24, posterFrame: 36 },
      { key: 'C', name: 'coaching-system', frames: 144, fps: 24, posterFrame: 18 },
    ];

    for (const film of films) {
      const dir = path.join(TMP_FRAMES, film.name);
      fs.mkdirSync(dir, { recursive: true });
      const existing = fs.readdirSync(dir).filter((f) => f.endsWith('.png') || f.endsWith('.jpg'));

      if (existing.length >= film.frames) {
        console.log(`Reusing ${existing.length} already-rendered frames for ${film.name}...`);
      } else {
        fs.rmSync(dir, { recursive: true, force: true });
        fs.mkdirSync(dir, { recursive: true });
        console.log(`Rendering Film ${film.key} (${film.name}, ${film.frames} frames @ 1920x1080)...`);
        for (let f = 0; f < film.frames; f++) {
          const t = f / film.frames;
          const evalRes = await send('Runtime.evaluate', {
            expression: `window.__RENDER_FRAME("${film.key}", ${t.toFixed(6)})`,
            returnByValue: true,
          });
          const dataUrl = evalRes.result.value;
          const base64 = dataUrl.replace(/^data:image\/png;base64,/, '');
          const framePath = path.join(dir, `frame_${String(f).padStart(4, '0')}.png`);
          fs.writeFileSync(framePath, Buffer.from(base64, 'base64'));

          if (f === film.posterFrame) {
            await sharp(framePath).webp({ quality: 94 }).toFile(path.join(OUT_VIDEOS, `${film.name}-poster.webp`));
          }
          if (film.key === 'A' && f === 138) {
            await sharp(framePath).webp({ quality: 96 }).toFile(path.join(OUT_3D, 'ay-monogram-hero-render.webp'));
          }
          if (film.key === 'A' && f === 24) {
            await sharp(framePath).webp({ quality: 96 }).toFile(path.join(OUT_3D, 'ay-monogram-macro.webp'));
          }
        }
      }

      await encodeFilmWebm(dir, film.name, film.fps);
    }

    ws.close();
  } finally {
    chrome.kill();
    server.close();
  }
  console.log('ALL 3D FILMS & RENDERS COMPLETE.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
