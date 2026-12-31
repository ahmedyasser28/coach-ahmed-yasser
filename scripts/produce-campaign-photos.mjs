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
 * Continuous DaVinci-style HSL editorial color grading (zero binary masks, zero seams, zero artifacts).
 * Neutralizes gym purple/magenta neon and yellow-green casts into cohesive obsidian/midnight-steel campaign plates
 * while keeping skin texture, facial clarity, and athletic apparel 100% authentic and sharp.
 */
async function gradeCampaignPhoto({
  src,
  crop,
  outDesktop,
  outMobile,
  desktopWidth,
  mobileWidth,
  mode,
}) {
  const meta = await sharp(src).rotate().metadata();
  const left = Math.round(crop.left * meta.width);
  const top = Math.round(crop.top * meta.height);
  const width = Math.min(meta.width - left, Math.round(crop.width * meta.width));
  const height = Math.min(meta.height - top, Math.round(crop.height * meta.height));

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

      if (mode === 'campaign-editorial') {
        // 1. Continuous HSL selective color grading (like Lightroom HSL panel)
        let [h, s, l] = rgbToHsl(r, g, b);

        // Smooth weight for purple/magenta gym lights (hue 255..338)
        const purpleW =
          smoothstep(245, 270, h) * (1 - smoothstep(328, 348, h));
        // Smooth weight for yellow-green overhead cast (hue 45..165)
        const yellowGreenW =
          smoothstep(42, 62, h) * (1 - smoothstep(145, 175, h));
        // Smooth weight for warm skin tones (hue 14..46)
        const skinW =
          smoothstep(10, 20, h) * (1 - smoothstep(42, 54, h)) * smoothstep(0.12, 0.25, s);
        // Smooth weight for athletic crimson jersey (hue 345..360 or 0..14)
        const redW =
          (smoothstep(340, 355, h) + (1 - smoothstep(8, 18, h))) * smoothstep(0.25, 0.45, s);

        // Eliminate purple/magenta gym neon smoothly -> shift to deep midnight cobalt & desaturate
        if (purpleW > 0.001) {
          h = h * (1 - purpleW) + 218 * purpleW;
          s *= 1 - purpleW * 0.72;
          l *= 1 - purpleW * 0.42;
        }

        // Neutralize yellow-green cast -> shift slightly cool/neutral
        if (yellowGreenW > 0.001) {
          s *= 1 - yellowGreenW * 0.58;
          l *= 1 - yellowGreenW * 0.14;
        }

        // Refine skin tones: slightly cleaner warm bronze, zero yellow cast
        if (skinW > 0.001) {
          h = h - skinW * 3.5; // shift away from yellow-green toward clean warm bronze
          s = Math.min(1, s * (1 - skinW * 0.06));
          l = Math.min(1, l * (1 + skinW * 0.04));
        }

        // Refine crimson jersey: deep luxury campaign crimson
        if (redW > 0.001) {
          s = Math.min(1, s * (1 - redW * 0.12));
          l *= 1 - redW * 0.06;
        }

        [r, g, b] = hslToRgb(h, s, l);

        // 2. Split-toning: cool obsidian-cobalt shadows, crisp neutral-warm highlights
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const shadowW = 1 - smoothstep(0.05, 0.48, lum);
        r = r * (1 - shadowW * 0.18) + shadowW * 0.014;
        g = g * (1 - shadowW * 0.10) + shadowW * 0.026;
        b = b * (1 + shadowW * 0.08) + shadowW * 0.052;

        // 3. Filmic S-curve for magazine contrast (preserves highlight & shadow detail)
        const sCurve = (v) => {
          const c = Math.max(0, Math.min(1, v));
          return c * c * (3 - 2 * c) * 0.22 + c * 0.78;
        };
        r = sCurve(r * 1.03);
        g = sCurve(g * 1.02);
        b = sCurve(b * 1.03);

        // 4. Gentle natural optical vignette (wide, ultra-smooth, never touches subject edges)
        const vx = (nx - 0.5) * 1.45;
        const vy = (ny - 0.46) * 1.45;
        const vig = Math.max(0.45, 1 - (vx * vx + vy * vy) * 0.28);
        const bottomFade = smoothstep(0.82, 1.0, ny) * 0.45;
        const f = vig * (1 - bottomFade);
        r *= f;
        g *= f;
        b *= f;
      } else if (mode === 'studio-portrait') {
        // IMG_7156: smooth continuous grade, suppress blue neon on top-right smoothly
        let [h, s, l] = rgbToHsl(r, g, b);
        const blueNeonZone = smoothstep(0.66, 0.90, nx) * (1 - smoothstep(0.18, 0.45, ny));
        const blueHue = smoothstep(185, 210, h) * (1 - smoothstep(245, 265, h));
        const suppress = blueNeonZone * (0.55 + blueHue * 0.45);

        // Warm natural skin balance
        const skinW = smoothstep(10, 20, h) * (1 - smoothstep(42, 54, h));
        h = h - skinW * 2.0;
        [r, g, b] = hslToRgb(h, s * (1 - suppress * 0.7), l * (1 - suppress * 0.82));

        // Cool midnight-slate shadows
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const sh = 1 - smoothstep(0.06, 0.45, lum);
        r = r * (1 - sh * 0.16) + sh * 0.015;
        g = g * (1 - sh * 0.08) + sh * 0.025;
        b = b * (1 + sh * 0.08) + sh * 0.048;

        // Soft wide edge vignette
        const leftSoft = smoothstep(0.0, 0.18, nx);
        const botSoft = 1 - smoothstep(0.84, 1.0, ny) * 0.5;
        const k = (0.35 + 0.65 * leftSoft) * botSoft;
        r *= k; g *= k; b *= k;
      } else if (mode === 'mono-sculpt') {
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const c = Math.max(0, Math.min(1, (lum - 0.03) * 1.14));
        const sc = c * c * (3 - 2 * c) * 0.38 + c * 0.62;
        const dx = (nx - 0.5) * 1.5;
        const dy = (ny - 0.48) * 1.5;
        const vig = Math.max(0.32, 1 - (dx * dx + dy * dy) * 0.24);
        r = sc * vig * 0.94;
        g = sc * vig * 0.97;
        b = sc * vig * 1.04;
      }

      out[idx] = Math.max(0, Math.min(255, Math.round(r * 255)));
      out[idx + 1] = Math.max(0, Math.min(255, Math.round(g * 255)));
      out[idx + 2] = Math.max(0, Math.min(255, Math.round(b * 255)));
      out[idx + 3] = 255;
    }
  }

  const pipeline = sharp(out, { raw: { width: cw, height: ch, channels: 4 } })
    .sharpen({ sigma: 0.75, m1: 0.6, m2: 1.4 });

  await pipeline
    .clone()
    .resize({ width: Math.min(cw, desktopWidth), withoutEnlargement: true })
    .webp({ quality: 96, effort: 5 })
    .toFile(path.join(OUT_DIR, outDesktop));

  const dMeta = await sharp(path.join(OUT_DIR, outDesktop)).metadata();
  console.log(`SAVED ${outDesktop} (${dMeta.width}x${dMeta.height})`);

  if (outMobile && mobileWidth) {
    await pipeline
      .clone()
      .resize({ width: Math.min(cw, mobileWidth), withoutEnlargement: true })
      .webp({ quality: 95, effort: 5 })
      .toFile(path.join(OUT_DIR, outMobile));
    const mMeta = await sharp(path.join(OUT_DIR, outMobile)).metadata();
    console.log(`SAVED ${outMobile} (${mMeta.width}x${mMeta.height})`);
  }
}

await gradeCampaignPhoto({
  src: 'assets/coach-photos/2026_07_22_02_55_IMG_3970.JPG',
  crop: { left: 0.04, top: 0.08, width: 0.76, height: 0.54 },
  outDesktop: 'hero-campaign-desktop.webp',
  outMobile: 'hero-campaign-mobile.webp',
  desktopWidth: 2178,
  mobileWidth: 1120,
  mode: 'campaign-editorial',
});

await gradeCampaignPhoto({
  src: 'assets/coach-photos/2026_07_22_02_56_IMG_3972.JPG',
  crop: { left: 0.0, top: 0.05, width: 0.78, height: 0.58 },
  outDesktop: 'about-editorial-desktop.webp',
  outMobile: 'about-editorial-mobile.webp',
  desktopWidth: 2056,
  mobileWidth: 1080,
  mode: 'campaign-editorial',
});

await gradeCampaignPhoto({
  src: 'assets/coach-photos/2025_08_08_06_26_IMG_7156.JPG',
  crop: { left: 0.22, top: 0.02, width: 0.74, height: 0.78 },
  outDesktop: 'coaching-portrait-desktop.webp',
  outMobile: null,
  desktopWidth: 918,
  mobileWidth: null,
  mode: 'studio-portrait',
});

await gradeCampaignPhoto({
  src: 'assets/coach-photos/2025_12_19_07_53_IMG_9934.JPG',
  crop: { left: 0.0, top: 0.06, width: 1.0, height: 0.78 },
  outDesktop: 'discipline-mono.webp',
  outMobile: null,
  desktopWidth: 1182,
  mobileWidth: null,
  mode: 'mono-sculpt',
});

console.log('CONTINUOUS EDITORIAL GRADE COMPLETE.');
