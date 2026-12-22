# Kashyaup Kumar — Portfolio

A responsive React + TypeScript portfolio built with Vite and Lucide icons. It uses a hybrid visual direction: a light editorial content area, dark hero/contact sections, and restrained lime accents.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Publish to GitHub Pages

1. Create a **public** repository named exactly `KAPAKAPU.github.io` under the GitHub account `KAPAKAPU`.
2. Upload the contents of this folder to the repository root (not the parent folder).
3. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source.
4. Add the workflow below as `.github/workflows/deploy.yml`.
5. Push to `main`. After the workflow completes, the site should be available at `https://kapakapu.github.io`.

### GitHub Actions workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy portfolio
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
      - id: deployment
        uses: actions/deploy-pages@v4
```

## Before publishing — personalisation checklist

- Replace `ADD_YOUR_EMAIL_HERE` in `src/App.tsx` with the professional email address you want public.
- Confirm the exact employer spelling and whether the employer name can be displayed publicly.
- Add exact internship titles, organisations and dates.
- Add repository/demo links for the Research Agent, AI Job Agent and BiteBid only when public and ready.
- Add screenshots and project-specific technical details; don't publish confidential employer code, data, credentials or internal screenshots.
- Confirm all project statuses and claims, especially projects still under development.
- Add a PDF resume and wire a download link if desired.

## Notes

- The project is intentionally static; no backend or API keys are needed.
- The portfolio uses external Google Fonts. If you prefer no third-party font requests, remove the `@import` in `src/style.css`.
- GitHub Pages is a static host. Never put secrets in frontend source code.
