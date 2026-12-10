# Jagadesh Jayaraj – Portfolio

Single-page portfolio built with Angular (standalone components) and Tailwind CSS v4. One codebase for mobile and desktop.

## Run locally

```bash
npm i
npx ng serve
```

Open http://localhost:4200/.

## Change the content

All content lives in `src/app/data/portfolio.json`. Edit that file only:

- Add a project: append to a group's `projects` in `work`.
- Add a job or education entry: append to `timeline` (oldest first).
- Fill a link: set `links.github.url`, `links.linkedin.url` or `links.resume.url`. A `null` url hides the button.
- Finish a project: add `did`, `diagram`, `result`, `stack` and delete its `todo`.
- Images go in `public/images/` (`photo.jpg`, `logo-dr-agarwals.png`, `logo-srm.png`).

## Deploy (GitHub Pages)

The workflow in `.github/workflows/deploy.yml` builds and deploys on every push.

1. Repo → Settings → Pages → Source: **GitHub Actions**.
2. The build uses `--base-href /jack-portfolio/`. Change it (and the `dist/jack-portfolio/browser` path) if the repo name differs, or use `/` for a `<username>.github.io` repo.
