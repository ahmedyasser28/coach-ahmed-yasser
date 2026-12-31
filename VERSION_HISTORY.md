# Version History & Recovery Guide — Coach Ahmed Yasser Website

## Release V1.0 — Approved Production Website (Current Production)

- **Release Name**: `Release V1.0 - Approved Production Website`
- **Production Branch**: `main`
- **Release Tag**: `v1.0.0`
- **Source Development Branch**: `premium-v2-refinement`
- **Physical Backup Archive**: `D:\Coaching_Site_Backups\Coach_Ahmed_Release_V1.0_Approved.zip`
- **Backup Created**: `2026-12-31`
- **Backup Verified**: Readable ZIP archive — `1,036` entries (`532.77 MB`), excluding `node_modules/` and `.vite/`.
- **Included Production Upgrades**:
  - Self-hosted WOFF2 typography (`Barlow Condensed`, `Plus Jakarta Sans`, `Alexandria`, `IBM Plex Sans Arabic`).
  - V2 luminous studio-graded hero (`IMG_3970.JPG`) and 3-photo asymmetric editorial About gallery (`IMG_3972.JPG`, `IMG_5479.JPG`, `IMG_7156.JPG`).
  - Authentic Quran recitation by Sheikh Yasser Al-Dosari (Surah An-Najm, verses 39–41).
  - 18-second *Discipline in Motion* 1080p/720p silent gym training montage (`training-montage-1080p.webm`, `14.22 MB`; `training-montage-mobile.webm`, `6.61 MB`).
  - Cloudflare Pages Free & Vercel static deployment readiness (`125` files, `46.19 MB` total, largest file `14.22 MB`).

---

## Approved Stable V1 Checkpoint (Preserved)

- **Stable Version Name**: `Stable V1 - Approved Cinematic Website`
- **Git Commit Hash**: `669101369ce60ac4936a109023345f0b0adf8db9`
- **Git Tag**: `stable-v1-approved`
- **Branch**: `master`
- **Physical Backup Archive**: `D:\Coaching_Site_Backups\Coach_Ahmed_Stable_V1_Approved.zip`
- **Backup Created**: `2026-12-31`
- **Backup Verified**: Readable ZIP archive — `818` entries (`454.89 MB`), excluding `node_modules/` and `.vite/`.

---

## Safely Restoring Any Approved Release

### Restore Release V1.0 via Git Tag
```powershell
cd D:\Coaching_Site
git checkout -b restore-v1.0.0 v1.0.0
npm ci
npm run build
npm run preview
```

### Restore Stable V1 via Git Tag
```powershell
cd D:\Coaching_Site
git checkout -b restore-stable-v1 stable-v1-approved
npm ci
npm run build
npm run preview
```

### Restore from Physical ZIP Backup
1. Extract either `D:\Coaching_Site_Backups\Coach_Ahmed_Release_V1.0_Approved.zip` or `Coach_Ahmed_Stable_V1_Approved.zip` to a clean folder.
2. Run `npm ci` then `npm run preview`.
3. Never delete or overwrite existing archives under `D:\Coaching_Site_Backups\`.
