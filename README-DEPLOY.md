# Portfolio — Vercel deployment

## Vercel project settings

- Framework Preset: Vite
- Root Directory: `.` (the directory containing this `package.json`)
- Install Command: `npm ci`
- Build Command: `npm run build`
- Output Directory: `dist`
- Node.js: `22.x` (22.12.0 or newer)

These values are also defined in `vercel.json` and `package.json`.

## Important Git cleanup

This project previously tracked `node_modules`. `.gitignore` prevents new dependency files from being added, but Git continues tracking files already committed. Run this once from the repository root:

```bash
git rm -r --cached node_modules
git add .gitignore .nvmrc vercel.json package.json package-lock.json public src index.html README-DEPLOY.md
git commit -m "Fix Vercel deployment configuration"
git push origin main
```

Do not upload or commit the `node_modules` directory. Vercel installs dependencies from the lockfile using `npm ci`.

## Local verification

```bash
npm ci
npm run build
```

The production files should be generated in `dist/`.
