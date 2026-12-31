# Coach Ahmed Yasser — Flagship Online Fitness Coaching Website

Bilingual (English LTR & Egyptian Arabic RTL) flagship online fitness coaching website for **Coach Ahmed Yasser**, featuring studio-graded campaign photography, 1080p 3D brushed-titanium AY brand films, an authentic gym training montage (*Discipline in Motion*), interactive 3D AY identity, simultaneous uncropped client before/after transformations, authentic Quran recitation audio (Sheikh Yasser Al-Dosari, Surah An-Najm 39–41), self-hosted WOFF2 typography, and direct WhatsApp conversion (`+20 109 366 0368`).

---

## Local Development

```bash
npm install
npm run dev
```

## Production Validation

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Cloudflare Pages Free Deployment Configuration

Connect this private GitHub repository in the Cloudflare Pages dashboard using these exact settings:

| Setting | Value |
| --- | --- |
| **Framework preset** | `Vite` |
| **Production branch** | `main` |
| **Root directory** | `/` (repository root) |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Environment variable** | `NODE_VERSION` = `20` (also pinned in `.node-version`) |

### Hosting Compatibility
- 100% static React + Vite frontend outputting to `dist/`.
- Zero backend servers, databases, paid APIs, or paid media storage required.
- Every deployed asset is strictly below Cloudflare Pages Free's **25 MiB** per-file limit (largest asset: `14.22 MB` lazy-loaded desktop training film).
- Commercial use, unlimited bandwidth, and unlimited static requests are supported on Cloudflare Pages Free.
- Once connected, every approved push to `main` triggers an automatic Cloudflare Pages deployment.

---

## Project Structure

- `src/config/site.ts` — Centralized WhatsApp number, localized prefilled messages, and social links.
- `src/content/translations.ts` — Complete English and Egyptian Arabic copy, FAQ items, and SEO metadata.
- `src/data/transformations.ts` — Genuine client transformation pairs (`public/images/transformations/`).
- `src/data/trainingFilm.ts` — Data-driven configuration for *Discipline in Motion* training footage.
- `src/lib/audio.ts` — Respectful opt-in Quran recitation controller (`public/audio/yasser-aldosari-an-najm-39-41.mp3`).
- `src/scenes/AyEmblemScene.ts` — Three.js brushed-titanium 3D AY sculpture with automatic WebGL fallback.
- `public/generated/` — Optimized campaign photography, 3D stills, 3D brand films, and silent training montage videos.
- `public/fonts/` — Self-hosted WOFF2 fonts (`Barlow Condensed`, `Plus Jakarta Sans`, `Alexandria`, `IBM Plex Sans Arabic`).
- `assets/` — Original untouched photography and raw `.MOV` training footage (kept locally only, excluded from Git & production builds).

---

## Future Update Workflow

1. Create a feature/refinement branch from `main`:
   ```bash
   git checkout main
   git checkout -b update/your-change
   ```
2. Make edits and validate locally:
   ```bash
   npm run typecheck
   npm run build
   npm run preview
   ```
3. Once approved, merge into `main` and push to GitHub:
   ```bash
   git checkout main
   git merge --no-ff update/your-change
   git push origin main
   ```
