import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const ASSETS = path.join(ROOT, 'assets');
const OUT = path.join(ROOT, 'public', 'images');

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function processCoachPhotos() {
  const coachOut = path.join(OUT, 'coach');
  await ensureDir(coachOut);

  // 1. Razor-sharp HERO portrait from IMG_1911.JPG (2498x3663 native!)
  // Crop out top mirror bezel and bottom white mirror bar so it looks like a pure editorial studio shot
  const heroInput = path.join(ASSETS, 'coach-photos/2026_04_05_21_30_IMG_1911.JPG');
  const heroMeta = await sharp(heroInput).rotate().metadata();
  const hCrop = {
    left: Math.round(heroMeta.width * 0.14),
    top: Math.round(heroMeta.height * 0.18),
    width: Math.round(heroMeta.width * 0.80),
    height: Math.round(heroMeta.height * 0.69),
  };
  await sharp(heroInput)
    .rotate()
    .extract(hCrop)
    .modulate({ brightness: 1.02, saturation: 0.96 })
    .sharpen({ sigma: 0.8 })
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 92, effort: 5 })
    .toFile(path.join(coachOut, 'hero-side-chest.webp'));

  await sharp(heroInput)
    .rotate()
    .extract(hCrop)
    .modulate({ brightness: 1.02, saturation: 0.96 })
    .sharpen({ sigma: 0.8 })
    .resize({ width: 960, withoutEnlargement: true })
    .webp({ quality: 88, effort: 5 })
    .toFile(path.join(coachOut, 'hero-side-chest-mobile.webp'));

  // 2. Clean obsidian-brick atmospheric photo from IMG_5479.JPG (2587x3275 native!)
  const brickInput = path.join(ASSETS, 'coach-photos/2026_08_19_02_05_IMG_5479.JPG');
  const bMeta = await sharp(brickInput).rotate().metadata();
  await sharp(brickInput)
    .rotate()
    .extract({
      left: Math.round(bMeta.width * 0.16),
      top: Math.round(bMeta.height * 0.17),
      width: Math.round(bMeta.width * 0.82),
      height: Math.round(bMeta.height * 0.80),
    })
    .modulate({ brightness: 0.98, saturation: 0.92 })
    .sharpen({ sigma: 0.8 })
    .resize({ width: 1800, withoutEnlargement: true })
    .webp({ quality: 90, effort: 5 })
    .toFile(path.join(coachOut, 'statement-brick.webp'));

  // 3. Sharp fitted green-shirt stance from IMG_6852.JPG (2111x3330 native!)
  const stanceInput = path.join(ASSETS, 'coach-photos/2026_11_04_01_53_IMG_6852.JPG');
  const sMeta = await sharp(stanceInput).rotate().metadata();
  await sharp(stanceInput)
    .rotate()
    .extract({
      left: Math.round(sMeta.width * 0.15),
      top: Math.round(sMeta.height * 0.16),
      width: Math.round(sMeta.width * 0.72),
      height: Math.round(sMeta.height * 0.62),
    })
    .sharpen({ sigma: 0.8 })
    .resize({ width: 1300, withoutEnlargement: true })
    .webp({ quality: 90, effort: 5 })
    .toFile(path.join(coachOut, 'coach-brick-stance.webp'));

  // 4. Clean About portrait from IMG_7156.JPG (1241x1983)
  const aboutInput = path.join(ASSETS, 'coach-photos/2025_08_08_06_26_IMG_7156.JPG');
  const aMeta = await sharp(aboutInput).rotate().metadata();
  await sharp(aboutInput)
    .rotate()
    .extract({
      left: Math.round(aMeta.width * 0.08),
      top: Math.round(aMeta.height * 0.04),
      width: Math.round(aMeta.width * 0.84),
      height: Math.round(aMeta.height * 0.70),
    })
    .sharpen({ sigma: 0.6 })
    .resize({ width: 1150, withoutEnlargement: true })
    .webp({ quality: 90, effort: 5 })
    .toFile(path.join(coachOut, 'about-portrait.webp'));

  // 5. Monochrome back pose IMG_9934.JPG (1182x1727)
  const backInput = path.join(ASSETS, 'coach-photos/2025_12_19_07_53_IMG_9934.JPG');
  const bkMeta = await sharp(backInput).rotate().metadata();
  await sharp(backInput)
    .rotate()
    .extract({
      left: 0,
      top: Math.round(bkMeta.height * 0.10),
      width: bkMeta.width,
      height: Math.round(bkMeta.height * 0.66),
    })
    .grayscale()
    .sharpen({ sigma: 0.7 })
    .resize({ width: 1100, withoutEnlargement: true })
    .webp({ quality: 90, effort: 5 })
    .toFile(path.join(coachOut, 'about-back-bw.webp'));

  // 6. Moody side-chest alternate IMG_1919.JPG (1150x2084)
  const moodInput = path.join(ASSETS, 'coach-photos/2026_04_05_22_57_IMG_1919.JPG');
  const mMeta = await sharp(moodInput).rotate().metadata();
  await sharp(moodInput)
    .rotate()
    .extract({
      left: Math.round(mMeta.width * 0.08),
      top: Math.round(mMeta.height * 0.08),
      width: Math.round(mMeta.width * 0.86),
      height: Math.round(mMeta.height * 0.68),
    })
    .modulate({ brightness: 1.08, saturation: 0.94 })
    .sharpen({ sigma: 0.7 })
    .resize({ width: 1100, withoutEnlargement: true })
    .webp({ quality: 90, effort: 5 })
    .toFile(path.join(coachOut, 'coach-side-mood.webp'));

  console.log('High-res cropped coach photos saved.');
}

async function splitPair(srcRel, outPrefix, opts = {}) {
  const trOut = path.join(OUT, 'transformations');
  await ensureDir(trOut);

  const input = path.join(ASSETS, srcRel);
  const rotatedBuf = await sharp(input).rotate().toBuffer();
  const meta = await sharp(rotatedBuf).metadata();
  const W = meta.width;
  const H = meta.height;

  // High-quality full image
  await sharp(rotatedBuf)
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 90, effort: 5 })
    .toFile(path.join(trOut, `${outPrefix}-full.webp`));

  if (opts.type === 'side-by-side') {
    const splitX = Math.round(W * (opts.splitRatio ?? 0.5));
    const pad = Math.round(Math.min(W, H) * 0.014);
    const leftRegion = { left: pad, top: pad, width: splitX - pad * 2, height: H - pad * 2 };
    const rightRegion = { left: splitX + pad, top: pad, width: W - splitX - pad * 2, height: H - pad * 2 };

    const beforeRegion = opts.swapped ? rightRegion : leftRegion;
    const afterRegion = opts.swapped ? leftRegion : rightRegion;

    await sharp(rotatedBuf)
      .extract(beforeRegion)
      .resize({ width: 900, withoutEnlargement: true })
      .webp({ quality: 91, effort: 5 })
      .toFile(path.join(trOut, `${outPrefix}-before.webp`));

    await sharp(rotatedBuf)
      .extract(afterRegion)
      .resize({ width: 900, withoutEnlargement: true })
      .webp({ quality: 91, effort: 5 })
      .toFile(path.join(trOut, `${outPrefix}-after.webp`));
  } else if (opts.type === 'quad') {
    const splitX = Math.round(W * 0.5);
    const splitY = Math.round(H * 0.5);
    const pad = Math.round(Math.min(W, H) * 0.018);

    // Front (bottom row) — trim thin white collage frame borders
    await sharp(rotatedBuf)
      .extract({ left: pad, top: splitY + pad, width: splitX - pad * 2, height: H - splitY - pad * 2 })
      .resize({ width: 900, withoutEnlargement: true })
      .webp({ quality: 91, effort: 5 })
      .toFile(path.join(trOut, `${outPrefix}-before.webp`));

    await sharp(rotatedBuf)
      .extract({ left: splitX + pad, top: splitY + pad, width: W - splitX - pad * 2, height: H - splitY - pad * 2 })
      .resize({ width: 900, withoutEnlargement: true })
      .webp({ quality: 91, effort: 5 })
      .toFile(path.join(trOut, `${outPrefix}-after.webp`));

    // Back (top row) — trim thin white collage frame borders
    await sharp(rotatedBuf)
      .extract({ left: pad, top: pad, width: splitX - pad * 2, height: splitY - pad * 2 })
      .resize({ width: 900, withoutEnlargement: true })
      .webp({ quality: 91, effort: 5 })
      .toFile(path.join(trOut, `${outPrefix}-back-before.webp`));

    await sharp(rotatedBuf)
      .extract({ left: splitX + pad, top: pad, width: W - splitX - pad * 2, height: splitY - pad * 2 })
      .resize({ width: 900, withoutEnlargement: true })
      .webp({ quality: 91, effort: 5 })
      .toFile(path.join(trOut, `${outPrefix}-back-after.webp`));
  }

  console.log(`transformation: ${outPrefix} (${W}x${H})`);
}

async function main() {
  await ensureDir(OUT);
  await processCoachPhotos();

  await splitPair('transformations/2026_10_06_23_58_IMG_6325.JPEG', 'tr-recomp', { type: 'quad' });
  await splitPair('transformations/2025_12_23_06_13_IMG_0087.JPG', 'tr-150-135', { type: 'side-by-side', splitRatio: 0.44 });
  await splitPair('transformations/2025_12_23_06_14_IMG_0088.JPG', 'tr-90-78', { type: 'side-by-side', splitRatio: 0.5 });
  await splitPair('transformations/2025_12_23_06_09_IMG_0085.JPG', 'tr-40days', { type: 'quad' });
  await splitPair('transformations/2025_12_23_06_14_IMG_0089.JPG', 'tr-3months', { type: 'side-by-side', splitRatio: 0.5, swapped: true });
  await splitPair('transformations/2025_12_21_01_00_IMG_0086.JPG', 'tr-suit', { type: 'side-by-side', splitRatio: 0.5 });
  await splitPair('transformations/2025_12_23_06_07_IMG_0084.JPG', 'tr-1month-a', { type: 'side-by-side', splitRatio: 0.5 });
  await splitPair('transformations/2025_12_23_06_19_IMG_0091.JPG', 'tr-1month-b', { type: 'quad' });

  console.log('All high-res assets ready.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
