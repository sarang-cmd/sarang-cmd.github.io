# Deployment

Run `npm ci` and `npm run build` to check the production build. The output is `dist`.

The GitHub Actions workflow builds and publishes `dist` to GitHub Pages when `main` is pushed. Set the repository Pages source to GitHub Actions. For a Vercel backup, import the repository, select Vite, and use `npm run build` and `dist`.

The main site at `sarang-cmd.github.io` builds with the default `/` base. To host under a repository subdirectory, set `SITE_BASE` at build time, for example `SITE_BASE=/profile/ npm run build`, and update the canonical and Open Graph URLs in `index.html`. Components already read `import.meta.env.BASE_URL` for logo and toolkit icon paths.

The preview at https://sarang-cmd.github.io/profile/ is built from `portfolio-upgrade` with `SITE_BASE=/profile/` and published to the `sarang-cmd/profile` repository. Its `index.html` includes `<meta name="robots" content="noindex">` and its canonical and Open Graph URLs point to `https://sarang-cmd.github.io/profile/`. Build it with `SITE_BASE=/profile/ npx tsc -b && SITE_BASE=/profile/ npx vite build` and deploy the contents of `dist` to the root of `sarang-cmd/profile` `main`, together with `.nojekyll`. Do not change `.github/workflows/deploy.yml` on `main`; that workflow serves only the main site.
