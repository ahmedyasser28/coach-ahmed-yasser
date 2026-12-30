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

## 2. Photography Quality & Asset Integrity
- Original files inside `assets/` must never be modified, overwritten, or deleted.
- Never use previously compressed derivatives as the source for another export; always process from `assets/`.
- Correct exposure, white balance, contrast, and color casts non-destructively; preserve natural skin texture and realistic facial features/body proportions.
- For hero and full-width photographs, preserve maximum useful native resolution, support high-density displays, and use WebP quality `95–100` (or lossless/near-lossless) with responsive `srcset` and `sizes`.
- Never upscale low-resolution images, hide poor photography behind black overlays, or sacrifice sharpness for tiny file sizes.
- Do not use `IMG_5479` or `IMG_1911` as the hero photograph.

## 3. Visual Direction, Motion & 3D Integration
- Combine international sports campaign aesthetics, luxury editorial art direction, realistic 3D, high-end photography, and personalized online coaching storytelling.
- Avoid generic dark fitness templates, black-everywhere layouts, small blue rectangular buttons, generic feature card grids, cheap gradients, and disconnected floating logos.
- Hero entrance choreography target (~1.4s total, 60fps GPU-friendly transforms, no loading screen, no blank opening state, no scroll hijacking):
  - `0.00–0.25s`: Sharp photographic frame revealed immediately.
  - `0.25–0.85s`: Frame expands smoothly into a full-bleed composition with foreground/background depth.
  - `0.55–1.10s`: Main headline enters via masked reveal synchronized with photographic expansion.
  - `0.85–1.35s`: Supporting copy and primary CTA settle into position.
- Integrate the 3D AY emblem purposefully into photographic depth or transitions with realistic metallic reflections, refined bevels, and restrained cobalt accents — never as an isolated rotating-logo section.

## 4. Bilingual Copy, Arabic Art Direction & Core Functionality
- Preserve English and Arabic localization, RTL/LTR support, WhatsApp `+201093660368` with localized prefilled messages, SEO configuration, optional audio controls, and `.agent/` skills.
- No pricing tables, payment systems, registration forms, or fabricated client data/conversations/guarantees.
- Treat Arabic as an independent design experience (native Egyptian Arabic, independent typography, sizing, line-height, line breaks, and whole-word/whole-line reveals that preserve connected letterforms). Never mirror coach photographs or the AY logo.
- Transformations must show large, clear, uncropped Before and After images simultaneously within the page flow without dark overlays or mandatory lightboxes.
