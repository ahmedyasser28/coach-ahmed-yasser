import fs from 'fs';
import path from 'path';

const fontDir = path.resolve('public/fonts');
fs.mkdirSync(fontDir, { recursive: true });

const ua =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const families = [
  {
    name: 'barlow-condensed',
    url: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&display=swap',
  },
  {
    name: 'plus-jakarta-sans',
    url: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
  },
  {
    name: 'alexandria',
    url: 'https://fonts.googleapis.com/css2?family=Alexandria:wght@500;600;700;800&display=swap',
  },
  {
    name: 'ibm-plex-sans-arabic',
    url: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap',
  },
];

let allCss = '/* Self-hosted optimized WOFF2 fonts — zero external font swap */\n';
const criticalPreloads = [];

for (const fam of families) {
  const res = await fetch(fam.url, { headers: { 'User-Agent': ua } });
  if (!res.ok) throw new Error(`Font CSS failed ${fam.name}: ${res.status}`);
  let css = await res.text();
  const matches = [...css.matchAll(/url\((https:\/\/[^)]+\.woff2)\)/g)];
  let idx = 0;
  for (const m of matches) {
    const fontUrl = m[1];
    const fileName = `${fam.name}-${++idx}.woff2`;
    const fRes = await fetch(fontUrl);
    if (!fRes.ok) throw new Error(`Font file failed ${fontUrl}: ${fRes.status}`);
    const buf = Buffer.from(await fRes.arrayBuffer());
    fs.writeFileSync(path.join(fontDir, fileName), buf);
    css = css.replace(fontUrl, `/fonts/${fileName}`);
    if (
      (fam.name === 'barlow-condensed' && idx === matches.length) ||
      (fam.name === 'plus-jakarta-sans' && idx === matches.length)
    ) {
      criticalPreloads.push(`/fonts/${fileName}`);
    }
  }
  allCss += css + '\n';
  console.log(`FONTS: ${fam.name} -> ${idx} woff2 subsets`);
}

fs.writeFileSync(path.resolve('src/fonts.css'), allCss);
console.log('CRITICAL_PRELOADS:', JSON.stringify(criticalPreloads));

// Fetch authentic Sheikh Yasser Al-Dosari recitation: Surah An-Najm (053), verses 39, 40, 41
const audioDir = path.resolve('public/audio');
fs.mkdirSync(audioDir, { recursive: true });
const verses = ['053039.mp3', '053040.mp3', '053041.mp3'];
const parts = [];

function stripId3(buf) {
  if (buf.length > 10 && buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33) {
    const size =
      ((buf[6] & 0x7f) << 21) |
      ((buf[7] & 0x7f) << 14) |
      ((buf[8] & 0x7f) << 7) |
      (buf[9] & 0x7f);
    return buf.subarray(10 + size);
  }
  return buf;
}

for (const v of verses) {
  const u = `https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/${v}`;
  const r = await fetch(u);
  if (!r.ok) throw new Error(`Quran verse failed ${u}: ${r.status}`);
  const b = Buffer.from(await r.arrayBuffer());
  console.log(`QURAN VERSE: ${v} -> ${b.length} bytes`);
  parts.push(stripId3(b));
}

const combined = Buffer.concat(parts);
const outAudio = path.join(audioDir, 'yasser-aldosari-an-najm-39-41.mp3');
fs.writeFileSync(outAudio, combined);
console.log(`QURAN AUDIO SAVED: ${outAudio} (${(combined.length / 1024).toFixed(1)} KB)`);
