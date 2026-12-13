# Personal Website

## Project layout

- `index.html`, `about.html`, `projects.html`, `cv.html`, and `experiences/` are the site pages.
- `assets/css/` and `assets/js/` contain the stylesheet and site behavior.
- `assets/images/` and `assets/documents/` contain public site media and the downloadable CV.
- `assets/images/local-only/` is ignored by Git for photos that should stay unpublished.
- `scripts/` contains the site build and validation scripts.

## Check and build locally

Requires Node.js 22 or later; no packages need to be installed.

```sh
node --check assets/js/script.js
node scripts/validate-site.mjs
node scripts/build-site.mjs
node scripts/validate-site.mjs _site
```

## Deployment

The GitHub Actions workflow validates pull requests and deploys successful pushes to `main` to GitHub Pages.
