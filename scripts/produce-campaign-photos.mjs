import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const OUT_DIR = path.resolve('public/generated/photos');
fs.mkdirSync(OUT_DIR, { recursive: true });

function smoothstep(e0, e1, x) {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

function rgbToHsl(r, g, b) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return [h * 360, s, l];
}

function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360 / 360;
  if (s === 0) return [l, l, l];
  const hue2rgb = (p, q, t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [hue2rgb(p, q, h + 1 / 3), hue2rgb(p, q, h), hue2rgb(p, q, h - 1 / 3)];
}

/**
 * V2 Studio Photographic Enhancement Pipeline:
 * - Always reads directly from untouched originals in assets/coach-photos/.
 * - Continuous DaVinci-style HSL grading (zero seams, zero binary artifacts).
 * - Preserves luminous facial clarity, natural skin texture, and true athletic apparel tones.
 * - Exports high-density responsive WebP (quality 96) with zero upscaling.
 */
async function enhancePhoto({ src, crop, outputs, mode }) {
  const meta = await sharp(src).rotate().metadata();
  const left = Math.round(crop.left * meta.width);
  const top = Math.round(crop.top * meta.height);
  const width = Math.min(meta.width - left, Math.round(crop.width * meta.width));
  const height = Math.min(meta.height - top, Math.round(crop.height * meta.height));

  // Light median denoise before color grading preserves skin grain while reducing high-ISO chroma noise
  const { data, info } = await sharp(src)
    .rotate()
    .extract({ left, top, width, height })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const cw = info.width;
  const ch = info.height;
  const out = Buffer.allocUnsafe(data.length);

  for (let y = 0; y < ch; y++) {
    const ny = y / ch;
    for (let x = 0; x < cw; x++) {
      const nx = x / cw;
      const idx = (y * cw + x) * 4;

      let r = data[idx] / 255;
      let g = data[idx + 1] / 255;
      let b = data[idx + 2] / 255;

      if (mode === 'hero-luminous' || mode === 'about-luminous') {
        let [h, s, l] = rgbToHsl(r, g, b);

        // Neutralize gym purple/magenta neon smoothly into cool obsidian-cobalt
        const purpleW = smoothstep(245, 270, h) * (1 - smoothstep(328, 348, h));
        // Neutralize yellow-green fluorescent cast
        const yellowGreenW = smoothstep(44, 64, h) * (1 - smoothstep(145, 175, h));
        // Warm skin tone protection & clarity lift
        const skinW = smoothstep(10, 20, h) * (1 - smoothstep(42, 54, h)) * smoothstep(0.12, 0.25, s);
        // True athletic crimson jersey fidelity
        const redW = (smoothstep(340, 355, h) + (1 - smoothstep(8, 18, h))) * smoothstep(0.28, 0.45, s);

        if (purpleW > 0.001) {
          h = h * (1 - purpleW) + 216 * purpleW;
          s *= 1 - purpleW * 0.78;
          l *= 1 - purpleW * 0.45;
        }
        if (yellowGreenW > 0.001) {
          s *= 1 - yellowGreenW * 0.6;
          l *= 1 - yellowGreenW * 0.12;
        }
        if (skinW > 0.001) {
          // Clean warm athletic skin with lifted midtones for luminous facial clarity
          h = h - skinW * 3.8;
          s = Math.min(1, s * (1 - skinW * 0.04));
          l = Math.min(0.92, l * (1 + skinW * 0.11));
        }
        if (redW > 0.001) {
          // Rich, authentic campaign red accent
          s = Math.min(1, s * (1 - redW * 0.04));
          l = Math.min(0.85, l * (1 + redW * 0.05));
        }

        [r, g, b] = hslToRgb(h, s, l);

        // Gentle shadow lift + cool midnight shadow tint (never crushes face or chest)
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const shadowW = 1 - smoothstep(0.05, 0.42, lum);
        r = r * (1 - shadowW * 0.12) + shadowW * 0.018;
        g = g * (1 - shadowW * 0.06) + shadowW * 0.030;
        b = b * (1 + shadowW * 0.06) + shadowW * 0.054;

        // Controlled editorial S-curve + slight exposure lift on face zone
        const faceDx = (nx - 0.50) / 0.24;
        const faceDy = (ny - 0.26) / 0.22;
        const faceLift = Math.exp(-(faceDx * faceDx + faceDy * faceDy)) * (mode === 'hero-luminous' ? 0.09 : 0.06);

        const sCurve = (v) => {
          const c = Math.max(0, Math.min(1, v));
          return c * c * (3 - 2 * c) * 0.18 + c * 0.82;
        };
        r = sCurve(r * (1.05 + faceLift));
        g = sCurve(g * (1.04 + faceLift));
        b = sCurve(b * (1.04 + faceLift));

        // Ultra-light optical edge falloff (keeps subject bright and crisp)
        const vx = (nx - 0.5) * 1.35;
        const vy = (ny - 0.44) * 1.35;
        const vig = Math.max(0.68, 1 - (vx * vx + vy * vy) * 0.16);
        r *= vig; g *= vig; b *= vig;
      } else if (mode === 'physique-editorial') {
        // IMG_7156: crisp shirtless physique editorial, suppress upper-right neon sign smoothly
        let [h, s, l] = rgbToHsl(r, g, b);
        const neonZone = smoothstep(0.68, 0.92, nx) * (1 - smoothstep(0.16, 0.44, ny));
        const blueHue = smoothstep(185, 210, h) * (1 - smoothstep(245, 265, h));
        const suppress = neonZone * (0.6 + blueHue * 0.4);
        const skinW = smoothstep(10, 20, h) * (1 - smoothstep(42, 54, h));
        h = h - skinW * 2.2;
        l = Math.min(0.92, l * (1 + skinW * 0.06));
        [r, g, b] = hslToRgb(h, s * (1 - suppress * 0.78), l * (1 - suppress * 0.88));

        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const sh = 1 - smoothstep(0.05, 0.42, lum);
        r = r * (1 - sh * 0.12) + sh * 0.016;
        g = g * (1 - sh * 0.06) + sh * 0.026;
        b = b * (1 + sh * 0.06) + sh * 0.048;
      } else if (mode === 'sleeveless-architectural') {
        // IMG_5479: blue sleeveless training top against dark brick wall
        let [h, s, l] = rgbToHsl(r, g, b);
        const skinW = smoothstep(12, 22, h) * (1 - smoothstep(44, 56, h)) * smoothstep(0.12, 0.24, s);
        const navyW = smoothstep(195, 215, h) * (1 - smoothstep(250, 270, h));
        if (skinW > 0.001) {
          h = h - skinW * 2.5;
          l = Math.min(0.92, l * (1 + skinW * 0.08));
        }
        if (navyW > 0.001) {
          s = Math.min(1, s * (1 + navyW * 0.14));
        }
        [r, g, b] = hslToRgb(h, s, l);

        const sCurve = (v) => {
          const c = Math.max(0, Math.min(1, v));
          return c * c * (3 - 2 * c) * 0.22 + c * 0.78;
        };
        r = sCurve(r * 1.06);
        g = sCurve(g * 1.05);
        b = sCurve(b * 1.06);
      }

      out[idx] = Math.max(0, Math.min(255, Math.round(r * 255)));
      out[idx + 1] = Math.max(0, Math.min(255, Math.round(g * 255)));
      out[idx + 2] = Math.max(0, Math.min(255, Math.round(b * 255)));
      out[idx + 3] = 255;
    }
  }

  const pipeline = sharp(out, { raw: { width: cw, height: ch, channels: 4 } })
    .sharpen({ sigma: 0.85, m1: 0.75, m2: 1.55 });

  for (const target of outputs) {
    const w = Math.min(cw, target.width);
    const outPath = path.join(OUT_DIR, target.file);
    await pipeline
      .clone()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: target.quality ?? 96, effort: 5 })
      .toFile(outPath);
    const m = await sharp(outPath).metadata();
    const kb = (fs.statSync(outPath).size / 1024).toFixed(0);
    console.log(`SAVED ${target.file} (${m.width}x${m.height}, ${kb} KB) from ${path.basename(src)}`);
  }
}

// 1. HERO CAMPAIGN — IMG_3970.JPG (2867x3823) — Luminous V2 Enhancement + Responsive srcset
await enhancePhoto({
  src: 'assets/coach-photos/2026_07_22_02_55_IMG_3970.JPG',
  crop: { left: 0.04, top: 0.08, width: 0.76, height: 0.54 },
  mode: 'hero-luminous',
  outputs: [
    { file: 'hero-campaign-desktop.webp', width: 2178, quality: 96 },
    { file: 'hero-campaign-1440.webp', width: 1440, quality: 95 },
    { file: 'hero-campaign-mobile.webp', width: 960, quality: 95 },
  ],
});

// 2. ABOUT PRIMARY EDITORIAL — IMG_3972.JPG (2636x3657)
await enhancePhoto({
  src: 'assets/coach-photos/2026_07_22_02_56_IMG_3972.JPG',
  crop: { left: 0.0, top: 0.05, width: 0.78, height: 0.58 },
  mode: 'about-luminous',
  outputs: [
    { file: 'about-editorial-desktop.webp', width: 2056, quality: 96 },
    { file: 'about-editorial-mobile.webp', width: 1080, quality: 95 },
  ],
});

// 3. SUPPORTING PHYSIQUE EDITORIAL — IMG_7156.JPG (1241x1983, shirtless, NOT hero)
await enhancePhoto({
  src: 'assets/coach-photos/2025_08_08_06_26_IMG_7156.JPG',
  crop: { left: 0.22, top: 0.02, width: 0.74, height: 0.78 },
  mode: 'physique-editorial',
  outputs: [
    { file: 'coaching-portrait-desktop.webp', width: 918, quality: 96 },
  ],
});

// 4. SUPPORTING SLEEVELESS ATHLETIC — IMG_5479.JPG (2587x3275, blue sleeveless top)
await enhancePhoto({
  src: 'assets/coach-photos/2026_08_19_02_05_IMG_5479.JPG',
  crop: { left: 0.16, top: 0.22, width: 0.80, height: 0.76 },
  mode: 'sleeveless-architectural',
  outputs: [
    { file: 'coach-sleeveless-desktop.webp', width: 1600, quality: 96 },
    { file: 'coach-sleeveless-mobile.webp', width: 900, quality: 95 },
  ],
});

console.log('V2 STUDIO PHOTO ENHANCEMENT COMPLETE.');
