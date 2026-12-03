# AGENTS.md

# AGENTS.md

- 100+ a11y bookmarklets; `scripts/build.js` → minified, URI-encoded `javascript:` URLs + HTML catalog. Background: `README.md`.

## Commands

- `npm run build` → `dist/` (main check)
- `npm run new <name>` → scaffold from `scripts/new.js` template
- `npm run copy <name>` → built URL to clipboard
- `npm run serve` → serve `dist/`
- `npm run format` / `format:check` → Prettier; CI fails if skipped
- ESM. No tests/lint/typecheck; verify = `build` + `format:check`, eyeball `dist/`

## Layout

- `src/accessibility/` — a11y bookmarklets by category folder (analysis, color, content-appearance, forms, images, interaction, language, live-regions, media, reading, screen-readers, structure-and-headings, urls-links, validators, a11y-bookmarklet); folder name = catalog heading
- `src/other/` — css, developer, markdown, workflow
- `src/test/` — test pages (e.g. `a11y-nightmare.html`)
- `src/_private/` — never built; anything that must not ship (unclear licensing, personal tools)
- `scripts/` — `build.js`, `new.js`, `copy.js`, `add-descriptions.js`
- `dist/` — generated, never hand-edit

## Bookmarklet file rules (build-parsed, exact format)

- `(function () { 'use strict'; ... })();` then `void 0;` last
- First comment in IIFE: `// Description:` (single line, catalog listing)
- WCAG refs in description: `WCAG SC 1.4.3: Contrast (Minimum)` → filter badges
- End of file: `console.log` template literal with `Source:`, `Bookmarklet name:`, `Author:`, `License: <SPDX id>` lines — never rename keys
- Self-contained; no runtime imports (CDN only if unavoidable)
- Scaffold with `npm run new <name>`, don't hand-write the IIFE

## UI rules

- Toasts, never new `alert()`: `a11y-toast-host` + Shadow DOM, `toast(msg)` / `toast(err.message, 'error')` in catch (see `scripts/new.js`; legacy `alert()` remains, leave it)
- Injected UI → Shadow DOM; `createElement` over `innerHTML`
- Highlight/badge overlays: `position: absolute` (track scroll); `fixed` only for viewport-locked UI
- Z-index: injected `999999+`; toast host `2147483647`

## Style (Prettier + EditorConfig)

- JS/HTML/CSS: tabs, 4-unit indent, LF
- JSON/YAML/Markdown: 2 spaces
- JS: single quotes, trailing commas (`es5`)

## Build (`scripts/build.js`)

- Finds `.js` under `src/`, skips `_private/`
- Minify: `terser`, `html-minifier-terser`, `lightningcss`
- URI-encodes `% " < > #`
- Emits to `dist/`: per-bookmarklet HTML, `index.html`, Netscape `collections/`, `bookmarklets.json`, `bookmarklets.md`

## Licensing

- MIT default
- MPL-2.0: `src/accessibility/a11y-bookmarklet/` (A11Y Graphics, LibGuide, Reporter, Tabbings) — never strip headers
- License declared in `console.log` block; surfaced in `THIRD-PARTY-NOTICES.md`; texts in `LICENSES/`

## Git

- `git commit` / `git push`: propose message + files, wait for explicit approval (even for "commit & push")
- Conventional Commits: `Feat:`, `Fix:`, `Refactor:`, `Docs:`; imperative subject, body only if "why" unclear
- Ask whether `dist/` belongs in the commit
