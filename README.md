# Sarang Batra personal site

A responsive static website built with React, TypeScript, Vite, and Tailwind CSS. The opening deck and halftone footer are in `components/ui`. Projects, social links, timeline items and bio copy are in `src/content.ts`. Theme logic is in `src/theme.ts`. Styles are split across `src/index.css`, `src/theme.css`, `src/sections.css` and `src/easter-eggs.css`. The page layout is composed in `src/main.tsx`.

## Run locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

The build writes the static site to `dist`. The source `index.html` loads the React app and is not a standalone upload. Upload the contents of `dist` to your static host, or use the included GitHub Actions workflow.

## GitHub Pages

Push the project to the `sarang-cmd.github.io` repository on the `main` branch. In the repository settings, set Pages source to GitHub Actions. The included workflow builds and deploys the site on each push to `main`. If your repository uses another branch, edit `.github/workflows/deploy.yml` first. This workflow publishes only the build output, so check any other files currently hosted by the repository before enabling it.

## Components

`components.json` configures the shadcn-compatible aliases. Shared UI components live in `components/ui`, so future shadcn additions and the `@/components/ui` alias resolve consistently. The project already includes TypeScript, Tailwind, and the component directories. To add a shadcn component, run `npx shadcn@latest add button` and review the generated files.

The footer wordmark is set to `sarang` in `src/main.tsx`. Footer links are in `src/main.tsx`. Projects, social links and bio copy are in `src/content.ts`. The opening animation runs once per browser session, supports a skip button, and is skipped when reduced motion is requested. The site follows the system theme on first visit and stores a manual choice in `localStorage`. The Research section, project grid, connect cards, now strip, interests strip, terminal easter eggs and Konami code F1 race are part of the page.

The terminal shows illustrative commands. It never runs commands on a visitor’s device. Allow only this time runs the current illustrated command. Always allow continues through the remaining commands for the current page visit. Deny skips the current command. Other accepts a message and explains that custom requests cannot be processed. Output pauses while offscreen. Reduced-motion visitors see each approved command’s output immediately. The connect cards use the profile links in `src/content.ts`.

The toolkit icons are stored locally in `public/tech-icons`, lazy loaded, and presented in a muted shared palette. The self-hosted Manrope Variable font is bundled through `@fontsource-variable/manrope`.

The vector brand mark and matching favicon are in `public/sarang-logo.svg` and `public/favicon.svg`.

## Vercel backup

Import the GitHub repository into Vercel and select the Vite framework preset. Use `npm run build` as the build command and `dist` as the output directory. Deploy the production branch. The Vercel site is separate from the GitHub Pages site.

Vercel Analytics and Speed Insights load only when `VERCEL` or `VERCEL_ENV` is set at build time. GitHub Pages builds do not inject the `/_vercel` scripts, so those builds make no failed analytics requests.

The preview at https://sarang-cmd.github.io/profile/ is built from the `portfolio-upgrade` branch with `SITE_BASE=/profile/` and published to the `sarang-cmd/profile` repository. Its `index.html` sets `noindex` and uses `/profile/` in canonical and Open Graph URLs. The main site at https://sarang-cmd.github.io/ keeps the default `/` base.

## Repository details

Suggested description: Personal website for Sarang Batra, featuring projects, a toolkit, and ways to connect.

Suggested topics: `personal-website`, `portfolio`, `react`, `typescript`, `vite`, `tailwindcss`, `github-pages`, `neobrutalism`.
