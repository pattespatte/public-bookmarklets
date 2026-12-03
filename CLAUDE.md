# CLAUDE.md

- Follow [AGENTS.md](AGENTS.md) for commands, layout, bookmarklet file rules, UI rules, build, licensing, and git workflow.

## Claude Code specifics

- `npm run copy <name>` takes the kebab-case source filename
- Title-casing in `build.js` has special cases (WAI-ARIA, JAWS, NVDA, VoiceOver); source filenames map to kebab-case display names — check output naming when adding files with acronyms

## References

- WCAG: <https://www.w3.org/WAI/standards-guidelines/wcag/>
- MSDN Bookmarklet Reference: <https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-developer/platform-apis/aa753582(v=vs.85)>
- Bookmarklet Maker: <https://caiorss.github.io/bookmarklet-maker/>
