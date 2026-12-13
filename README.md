# Rajat Sharma’s portfolio

[rajatjc.github.io](https://rajatjc.github.io) runs on GitHub Pages. Edit the Next.js app in `site/`. GitHub Pages publishes the generated root files from `main`. Keep `.nojekyll` so Pages serves `_next/`. The archive is still available at `/old-portfolio/`.

## Development

Use Node 22 and run these commands from the repository root.

```sh
cd site
npm ci
npm run dev
```

Update the profile, projects and career history in `app/data.ts`. Keep project names in sync with `app/page.tsx`. Replace the résumé in `public/resume.pdf`. Its content hash updates all résumé links. The terminal and interactive demos live in `app/components/`. The social preview source is `tools/og.html`.

## Checks and deployment

Run `npm run lint && npm run publish-site` in `site/` to check types, build the static export, check local resources and anchors, and refresh the root snapshot. The snapshot file list lives in `.published.json`.

Commit both source changes and the refreshed snapshot. GitHub Actions checks a fresh build and the committed Pages files on pull requests and pushes to main. To run the root checks locally, use `npm run check-pages`. The built-in Pages deployment runs independently of those checks. Keep the Pages source set to **Deploy from a branch**, **main**, **/ (root)**.
