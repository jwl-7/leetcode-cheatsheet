# LeetCode Cheatsheet

Single-page cheatsheet of algorithm templates. React 19, TypeScript, Vite, Sass modules. Hosted on Cloudflare Pages at https://leetcode-cheatsheet.jonathanlusk.dev, which builds and deploys `main` on push.

## Commands

- `npm run dev`: dev server
- `npm run build`: production build, does not typecheck. It writes to `dist/`, which is not committed. The old GitHub Pages address is served from the `pages` branch, which only holds a "site moved" page.
- `npx tsc -p . --noEmit --composite false`: typecheck. `src/components/Code/Python.tsx` has old errors, anything else is new.
- `npm run lint` is broken: ESLint 9 is installed but the config is still `.eslintrc.cjs`
- There are no tests. Check changes with the typecheck, a build, and a look in the browser.
- On Windows, a build that fails with "No matching HTML proxy module" was started from a lowercase `c:` path. Run it from `C:`.

## Layout

- `src/code/<language>/<topic>/<name>.<ext>`: the snippets, imported as raw text. Every language has the same files.
- `src/sections/<Topic>/<Topic>.tsx`: shows a topic's snippets, one `<Tabs snippet="topic/name">` per snippet. `getSnippets` finds the file for each language.
- `src/visualizations/<topic>.tsx`: the animation above each snippet, the same one for every language
- `src/components/<Name>/<Name>.tsx` with `<Name>.module.sass` beside it
- `src/styles`: global Sass. Theme variables are in `themes.sass`, colors in `colors.sass`.

## Adding things

- **Snippet:** add the file for every language, a `<section id>` with `<Tabs snippet>` in the topic's section, and a link in `SidebarLinks.tsx`. Give it an animation too.
- **Animation:** export a `Visualization` from `src/visualizations` and pass it to `<Tabs visualization>`. It builds every step up front as plain data for one of the views in `src/components/Visualizer/views`. Follow the snippet, stay around 30 steps at most, and keep captions under 60 characters or so, since the player must not change height between steps on a phone.
- **Language:** add its files under `src/code`, then update `LANGUAGES` in `LanguageProvider.tsx` (sets the tab order), `Tabs.tsx` (icon) and `Code.tsx` (highlight.js). A snippet without a file for a language just doesn't get that tab. `src/code` is left out of the typecheck, since the snippets have placeholders.
- **Link preview image:** the source is `scripts/og-image.html`, its header says how to export it.
- **Favicon:** the source is `scripts/favicon.svg`. Export it to every size in `public/favicon`; `favicon.ico` holds 16, 32 and 48.

## Glass theme

The look is shared with the portfolio at https://jonathanlusk.dev.

- `Aurora` is the backdrop, and stays static. Only the topbar and sidebar have a `backdrop-filter`; cards don't, because it made scrolling laggy.
- Edge bending comes from `useGlassRefraction` (Chromium only, others get a plain blur).
- `useLiteEffects` sets `data-lite` when the page runs slowly, which turns off the heaviest effects.
- The theme switch cloud is a canvas on purpose: Firefox makes slow CSS movement choppy.
- Scrollbars and glass need checking in Firefox as well as Chromium.

## Conventions

- 4-space indent, single quotes, no semicolons, default-exported function components
- Indented Sass (`.sass`), not SCSS. Use the CSS variables so both themes work.
- Animations respect `prefersReducedMotion()`. Hover effects sit behind `(hover: hover) and (pointer: fine)`.
