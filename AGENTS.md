# Project Rules — Coach Ahmed Yasser Website

These are permanent project requirements. Follow them in every subsequent task.

## 1. Execution & Workflow Efficiency
- Never use `invoke_subagent` for this project.
- Do not delegate visual QA to another agent; work directly using available tools.
- Do not repeatedly retry failing tools or API requests; stop using a failing workflow after two unsuccessful attempts.
- Do not repeat previous asset discovery unnecessarily.
- Do not generate lengthy plans or progress reports.
- Do not repeatedly rebuild the project after minor edits; batch related changes and preserve completed work incrementally.
- Avoid unnecessary dependencies.
- If blocked, report the exact blocker immediately.

## 2. Version Protection & Recovery
- Always create a recoverable checkpoint before major visual or functional changes.
- Never overwrite approved stable versions (`stable-v1-approved` / `669101369ce60ac4936a109023345f0b0adf8db9`).
- Never delete original photographs, raw training videos, or generated media assets without explicit owner approval.
- Preserve previous successful designs and keep major refinements or experimental changes in separate branches (e.g., `premium-v2-refinement`).
- Never force-push or destructively reset Git history.
- Never delete existing backups under `D:\Coaching_Site_Backups\` automatically.
- Do not publish the project or private assets without explicit owner approval.

## 3. Photography Quality & Asset Integrity
- Original files inside `assets/` must never be modified, overwritten, or deleted.
- Never use previously compressed derivatives as the source for another export; always process from `assets/`.
- Correct exposure, white balance, contrast, and color casts non-destructively; preserve natural skin texture and realistic facial features/body proportions.
- For hero and full-width photographs, preserve maximum useful native resolution, support high-density displays, and use WebP quality `95–100` (or near-lossless) with responsive `srcset` and `sizes`.
- Never upscale low-resolution images, hide poor photography behind black overlays, or sacrifice sharpness for tiny file sizes.
- Hero photograph: approved red-shirt athletic photograph (`IMG_3970.JPG`), enhanced directly from source with crisp facial clarity and controlled localized contrast (never buried behind dark overlays).
- Supporting editorial photography: include shirtless physique photograph (`IMG_7156.JPG`, never as hero) and sleeveless athletic training top photograph (`IMG_5479.JPG` / `IMG_4303.JPG`) alongside `IMG_3972.JPG` in an intentional editorial composition.
- Do not use `IMG_5479` or `IMG_1911` as the hero photograph.

## 4. Visual Direction, Typography, Motion & 3D Integration
- Combine international sports campaign aesthetics, luxury editorial art direction, realistic 3D, high-end photography, and personalized online coaching storytelling.
- English typography: refined athletic editorial condensed display (`Barlow Condensed`) + clean geometric sans (`Plus Jakarta Sans`), self-hosted WOFF2 with critical preload and zero distracting FOUT/layout shifts.
- Arabic typography: independent Arabic system (`Alexandria` + `IBM Plex Sans Arabic`), self-hosted WOFF2, natural Egyptian Arabic, zero per-letter splitting.
- Avoid generic dark fitness templates, black-everywhere layouts, small blue rectangular buttons, generic feature card grids, cheap gradients, and disconnected floating logos.
- Hero entrance choreography target (~1.4s total, 60fps GPU-friendly transforms, no loading screen, no blank opening state, no scroll hijacking):
  - `0.00–0.25s`: Sharp photographic frame revealed immediately.
  - `0.25–0.85s`: Frame expands smoothly into a full-bleed composition with foreground/background depth.
  - `0.55–1.10s`: Main headline enters via masked reveal synchronized with photographic expansion.
  - `0.85–1.35s`: Supporting copy and primary CTA settle into position.
- Integrate the 3D AY emblem purposefully into photographic depth or transitions with realistic metallic reflections, refined bevels, and restrained cobalt accents — never as an isolated rotating-logo section.

## 5. Bilingual Copy, Quran Audio, Training Film & Core Functionality
- Preserve English and Arabic localization, RTL/LTR support, WhatsApp `+201093660368` with localized prefilled messages, SEO configuration, and `.agent/` skills.
- No pricing tables, payment systems, registration forms, or fabricated client data/conversations/guarantees.
- Never mirror coach photographs or the AY logo in RTL.
- Transformations must show large, clear, uncropped Before and After images simultaneously within the page flow without dark overlays, physique retouching, or mandatory lightboxes. Expansion button must read `"Show All Transformations"` (EN) / `"شوف كل التحولات"` (AR) with no count number.
- Optional audio: authentic Quran recitation by Sheikh Yasser Al-Dosari (Surah An-Najm, verses 39–41) only — no music, no ambient synthesizer, no looping, disabled by default, starts only on explicit user click, stops naturally at passage end, never overlaps with video audio.
- Training Film ("Discipline in Motion" / "PRACTICE WHAT I PREACH." / "اللي بطلبه منك، بطبقه على نفسي."): authentic gym footage from `assets/training-videos/` only, audio stripped, lazy viewport-aware loading, placed after About Coach and before Coaching Process.

## 6. Free Hosting & Media Optimization (Cloudflare Pages Free & Vercel Ready)
- Maintain a 100% static React + Vite architecture outputting to `dist/` with zero paid APIs, databases, backend servers, or paid media storage.
- Never commit raw 4K/MOV videos (`assets/training-videos/`) to Git or deploy them into `dist/`.
- Keep every deployed individual file strictly under **25 MB** (target **5–15 MB** per optimized 1080p video, <20 MB safety margin).
- Load videos lazily on viewport intersection, pause offscreen videos, avoid downloading desktop and mobile video variants simultaneously, and provide crisp poster frames.
- Remove any runtime dependency on local Windows absolute paths and ensure case-sensitive filenames.

## 7. Permanent Future Development & Release Workflow
- Preserve all approved stable releases and Git tags (`stable-v1-approved`, `v1.0.0`).
- Always create a recoverable checkpoint before major changes.
- Implement experimental or visual changes on separate Git branches (never directly on `main`).
- Test all changes locally (`npm run typecheck`, `npm run build`, and visual verification) before publishing.
- Never automatically push unapproved experimental changes to `main`.
- Merge approved changes into `main` only after explicit owner approval, then push approved updates to GitHub (which triggers automatic Cloudflare Pages deployments once connected).
- Maintain full compatibility with Cloudflare Pages Free static hosting (zero paid infrastructure without explicit owner approval).
- Preserve all original raw media files locally under `assets/` and deploy only optimized production assets in `public/`.
- Never force-push or destructively reset approved Git history.
