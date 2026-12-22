# Architecture

`src/main.tsx` composes the page and the shared UI components. `src/content.ts` holds projects, timeline items, now items, interests, the research entry and social links. `src/theme.ts` handles theme reading, storage and events.

Styles are split into `src/index.css`, `src/theme.css`, `src/sections.css` and `src/easter-eggs.css`. `components/ui` contains the opening loader, terminal, brand logo, theme toggle, timeline, now strip, interests strip, research section, projects section, connect section, toolkit, easter eggs, F1 race and halftone footer.

The terminal is a front-end illustration, not an execution environment or a live agent. Its permission state exists only in the current page session. It pauses output while offscreen or while the tab is hidden.

Assets that live in `public` are referenced through `import.meta.env.BASE_URL` so the build can run at `/` or at a subdirectory such as `/profile/`. Vercel Analytics and Speed Insights are called only when the build runs on Vercel. The F1 race sets the app wrapper to `inert` while it is open.

The opening deck plays once per browser session and can be skipped. The header has a menu button for screens up to 820px wide. Toolkit icons are lazy loaded and are not preloaded.
