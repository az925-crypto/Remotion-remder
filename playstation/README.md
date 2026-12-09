# PlayStation — Nintendo, Sony & the Accidental Console

Standalone Remotion project for the 16-beat, 9:16 3D short about Nintendo cancelling
the Sony deal at CES and accidentally creating the PlayStation.

- Story: `src/videos/08_playstation/` (`script.txt`, `timeline.ts`, `stage.ts`, `takes.ts`, `props.tsx`)
- Audio master: `public/playstation/master.mp3` (48 kHz stereo, -14 LUFS)
- Engine: local copy under `src/engine/` (same animated-shorts kit used by `petrock`)

## Local

```bash
npm ci
npm run gates
VIDEO=08_playstation REMOTION_LOOK=full npx remotion studio src/index.ts
```

## Cloud render

GitHub Actions workflows at the repo root:

- `.github/workflows/preview-playstation.yml` — gates + 16-beat contact sheet
- `.github/workflows/render-playstation.yml` — 8-shard 1080x1920 render, audio mux, Release
