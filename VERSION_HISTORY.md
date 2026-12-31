# Version History & Recovery Guide — Coach Ahmed Yasser Website

## Approved Stable V1 Checkpoint

- **Stable Version Name**: `Stable V1 - Approved Cinematic Website`
- **Git Commit Hash**: `669101369ce60ac4936a109023345f0b0adf8db9`
- **Git Tag**: `stable-v1-approved`
- **Active Refinement Branch**: `premium-v2-refinement`
- **Physical Backup Archive**: `D:\Coaching_Site_Backups\Coach_Ahmed_Stable_V1_Approved.zip`
- **Backup Created**: `2026-12-31`
- **Backup Verified**: Readable ZIP archive — `818` entries (`454.89 MB`), excluding `node_modules/` and `.vite/`.

### Included Assets in Backup
- Complete React + TypeScript + Vite + Tailwind source code (`src/`, `index.html`, `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`).
- Complete untouched original assets (`assets/coach-photos/`, `assets/branding/`, `assets/transformations/`, `assets/training-videos/`).
- V1 generated photography (`public/generated/photos/`), 3D renders (`public/generated/3d/`), and 1080p 3D cinematic videos (`public/generated/videos/`).
- Production build output (`dist/`), production scripts (`scripts/`), project rules (`AGENTS.md`), installed Agent Skills (`.agent/`), and Git repository history (`.git/`).

---

## Safely Restoring Stable V1

### Option A — Restore via Git Tag (Fastest, Non-Destructive)
```powershell
cd D:\Coaching_Site
git status
# Create a recovery branch directly from the approved V1 tag (never force-reset history)
git checkout -b restore-stable-v1 stable-v1-approved
npm install
npm run build
npm run preview
```

### Option B — Restore from Physical ZIP Backup
1. Extract `D:\Coaching_Site_Backups\Coach_Ahmed_Stable_V1_Approved.zip` to a clean directory (e.g., `D:\Coaching_Site_Restored\`).
2. Open PowerShell in the extracted directory and run:
```powershell
npm ci
npm run preview
```
3. Do not delete or overwrite `D:\Coaching_Site_Backups\Coach_Ahmed_Stable_V1_Approved.zip`.
