# Garvit Gupta — portfolio

Personal site built with [Astro](https://astro.build), deployed free on GitHub Pages.

## Edit content

Everything you'd normally change (bio, roles, projects, skills, links) is in
[`src/data/content.ts`](src/data/content.ts). Put your resume at `public/resume.pdf`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
```

## Deploy (one-time setup)

1. Create a **public** GitHub repo named exactly `garvit586.github.io`.
2. Push this folder to its `main` branch.
3. In the repo: **Settings → Pages → Source → GitHub Actions**.

Every push to `main` then rebuilds and publishes the site to
https://garvit586.github.io via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

### Custom domain (optional)

Buy a domain, add it under **Settings → Pages → Custom domain**, add the DNS records GitHub shows,
and change `site` in `astro.config.mjs` to the new URL.
