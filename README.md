# Coach Ahmed Yasser — Online Fitness Coaching Website

A bilingual (English LTR & Arabic RTL) online fitness coaching website featuring authentic photography, interactive client before/after comparisons, a brushed-titanium 3D AY emblem (with SVG fallback), optional Web Audio ambient sound, and direct WhatsApp conversion.

## Quick Start

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

The production build outputs to `dist/`. The source `assets/` and `.agent/` directories are kept outside `public/` and are **not** exposed in the production bundle.

## Re-optimizing Images

If you add or replace source photography inside `assets/`, re-run:

```bash
npm run optimize:images
```

This runs `scripts/optimize-images.mjs` to generate optimized WebP files inside `public/images/coach/` and cleanly split before/after pairs inside `public/images/transformations/`. Original files in `assets/` are never modified.

## Project Structure

- `src/config/site.ts` — Centralized WhatsApp number, prefilled messages, social links, and optional ambient audio URL.
- `src/content/translations.ts` — Complete English and Egyptian-friendly Arabic copywriting, FAQ items, and SEO metadata.
- `src/data/transformations.ts` — Gallery metadata referencing split WebP pairs in `public/images/transformations/`.
- `src/components/brand/AyLogo.tsx` — Vector AY monogram and wordmark lockup.
- `src/scenes/AyEmblemScene.ts` — Three.js brushed-titanium 3D AY emblem with cobalt-blue rim lighting and automatic disposal.
- `src/components/brand/AyEmblem3D.tsx` — React wrapper with automatic WebGL fallback to the vector SVG mark.
- `src/lib/audio.ts` — Optional ambient Web Audio synthesizer (muted by default).
- `src/components/` — Modular page sections (Navbar, Hero, CoachingExperience, Transformations, About, ProcessTimeline, BrandStatement, FAQ, FinalCta, Footer, MobileWhatsAppBar).

## Common Updates

### 1. Update WhatsApp Number or Prefilled Messages
Edit `SITE_CONFIG.whatsapp` in `src/config/site.ts`. All CTAs across both languages update automatically.

### 2. Add Social Media Links
Edit `SITE_CONFIG.social` in `src/config/site.ts`. Any empty URL is automatically hidden.

### 3. Add a New Client Transformation
1. Place the optimized before/after images in `public/images/transformations/`.
2. Add an entry to `TRANSFORMATIONS` in `src/data/transformations.ts` with accurate `en` and `ar` titles and captions.

### 4. Replace Ambient Audio
By default, a subtle procedural Web Audio drone is used (zero external files, muted by default). To use a licensed MP3/OGG track instead, place it in `public/audio/` and set `SITE_CONFIG.audio.ambientTrackUrl` in `src/config/site.ts`.

### 5. Language Management
All strings live in `src/content/translations.ts`. Switching languages automatically updates `<html lang dir>`, document title, meta description, typography rules, RTL/LTR layout mirroring, and localized WhatsApp prefilled messages. Preference is persisted in `localStorage`.

## Notes on Supplied Assets

- `assets/transformations/2025_12_20_05_28_IMG_9964.JPG` is an older promotional flyer and is intentionally excluded from the client transformation gallery (the verified Instagram handle `@ahmed.yasser.28` and phone number `+20 109 366 0368` shown on it are used in `src/config/site.ts`).
- `assets/coach-photos/2026_06_11_02_53_IMG_3061.HEIC` and `.MOV` are preserved untouched; no beach sunset photo was present in the readable JPEG/PNG files, so the atmospheric Brand Statement section uses the dark-brick gym portrait (`IMG_5479.JPG`).
