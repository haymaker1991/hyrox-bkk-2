# Hyrox Bangkok — Training Plan App

A static React + Vite app deployed to GitHub Pages. Faithfully reproduces the `hyrox-bangkok-plan.jsx` design: dark monospace theme, phase/week navigation, expandable session cards, and a localStorage-backed performance tracker.

## Stack

- **React 18** — UI components
- **Vite 5** — build tool and dev server
- **localStorage** — tracker persistence (replaces the original `window.storage` mobile API)
- **GitHub Pages** — deployment via GitHub Actions

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs to dist/
npm run preview    # preview the dist build locally
```

## Project structure

```
src/
  data.js          — PHASES, SESSION_COLORS, BENCHMARK_TYPES constants
  utils.js         — timeToSeconds helper
  App.jsx          — root shell: header + tab switcher
  components/
    PlanTab.jsx    — phase/week/session browser
    TrackerTab.jsx — result logger + progress view
```

## Deploying to GitHub Pages

1. Push to a GitHub repo.
2. In repo **Settings → Pages → Source**, select **GitHub Actions**.
3. Push to `main` — the workflow at `.github/workflows/deploy.yml` builds and deploys automatically.

The `vite.config.js` uses `base: './'` so assets resolve correctly under any subdirectory URL.

## Changing the base path

If GitHub serves your site from `https://username.github.io/repo-name/`, the current `base: './'` handles this correctly. No changes needed.

## Data

All training data lives in `src/data.js`. Edit `PHASES` to update sessions, `BENCHMARK_TYPES` to add new tracked metrics.
