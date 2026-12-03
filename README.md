# Bookmarklet Manager

A collection of accessibility and utility bookmarklets, built from ES6+ source files with a minification and build pipeline.

## Quick Start

```bash
# Install dependencies
npm install

# Build all bookmarklets
npm run build

# Serve locally for testing
npm run serve
```

Then open <http://127.0.0.1:8080> in your browser.

## Screenshot

![Bookmarklets UI](images/bookmarklets-ui-screenshot.webp)

## Installation

1. Show your bookmarks bar (`Ctrl/Cmd + Shift + B`)
2. Click any "Run" button to test the bookmarklet on the current page
3. Drag the button to your bookmarks bar to install it permanently
4. Navigate to any website and click the bookmarklet to run it

## Creating New Bookmarklets

```bash
# Create a new bookmarklet from template
npm run new my-bookmarklet

# Edit the source file
# Edit src/my-bookmarklet.js

# Rebuild
npm run build
```

## Bookmarklet Template

```javascript
(function () {
	'use strict';

	try {
		// ===== YOUR CODE HERE =====
		alert('Hello from bookmarklet!');

		// ===== END YOUR CODE =====
	} catch (err) {
		alert('Bookmarklet Error: ' + err.message);
	}
})();
void 0;
```

## Requirements

| Rule               | Requirement                                             |
| ------------------ | ------------------------------------------------------- |
| **IIFE**           | Wrap in `(function(){ 'use strict'; ... })();`          |
| **No Navigation**  | End with `void 0;`                                      |
| **Self-contained** | No external runtime dependencies (CDN only if needed)   |
| **Security**       | Use `createElement` over `innerHTML`; Shadow DOM for UI |
| **Z-index**        | Use `999999+` for injected elements                     |
| **Attribution**    | Include source URL and author in header comments        |

## Collections

All bookmarklets can be installed one by one or with the bulk import approach.

An [overview with descriptions](dist/bookmarklets.md) is available.

## Categories

### Accessibility

- **A11Y Bookmarklet** - Graphics, LibGuide, Reporter, Tabbings
- **Analysis** - General accessibility audits and automated scanners
- **Color** - Color contrast, palettes, and color vision
- **Content Appearance** - Zoom, reflow, text spacing, target size, and motion
- **Forms** - Labels, required fields, fieldsets, and error handling
- **Images** - Image accessibility testing
- **Interaction** - Keyboard and focus testing
- **Language** - Page and element language (WCAG 3.1)
- **Live Regions** - Live region monitoring
- **Media** - Captions and transcripts
- **Reading** - Reading order and readability
- **Screen Readers** - Screen reader helpers (JAWS, NVDA, VoiceOver)
- **Structure & Headings** - Document structure, headings, landmarks, and ARIA roles
- **URLs & Links** - Link checking and analysis
- **Validators** - HTML, CSS, and ARIA validation

### Other

- **CSS** - CSS analysis and manipulation
- **Developer** - Performance, scripts, and page metadata
- **Markdown** - Markdown conversion tools
- **Workflow** - Test session helpers

## Build Pipeline

1. **Minify**: `terser` (JS), `html-minifier-terser` (HTML), `lightningcss` (CSS)
2. **Prefix**: Add `javascript:`
3. **Encode**: URI encode special characters

## Scripts

| Command               | Description                          |
| --------------------- | ------------------------------------ |
| `npm run build`       | Build all bookmarklets to `dist/`    |
| `npm run new <name>`  | Create new bookmarklet from template |
| `npm run copy <name>` | Copy bookmarklet URL to clipboard    |
| `npm run serve`       | Start HTTP server for testing        |

## Project Structure

```
public-bookmarklets/
├── src/                    # Source files
│   ├── accessibility/      # Accessibility bookmarklets, one folder per category
│   │   ├── a11y-bookmarklet/
│   │   ├── analysis/
│   │   ├── color/
│   │   ├── content-appearance/
│   │   ├── forms/
│   │   ├── images/
│   │   ├── interaction/
│   │   ├── language/
│   │   ├── live-regions/
│   │   ├── media/
│   │   ├── reading/
│   │   ├── screen-readers/ # JAWS, NVDA, VoiceOver helpers
│   │   ├── structure-and-headings/
│   │   ├── urls-links/
│   │   └── validators/
│   ├── other/              # Non-accessibility utilities
│   │   ├── css/
│   │   ├── developer/
│   │   ├── markdown/
│   │   └── workflow/
│   └── _private/           # Private bookmarklets (not built)
├── dist/                   # Built output (mirrors src structure)
│   ├── accessibility/
│   ├── other/
│   └── index.html          # Main index page
├── scripts/
│   ├── build.js            # Build script
│   ├── new.js              # New bookmarklet template
│   └── copy.js             # Copy to clipboard
├── package.json
├── .gitignore
└── README.md
```

## Contributing

Contributions are welcome! Please ensure:

1. Source attribution is included in header comments
2. Code follows the bookmarklet requirements above
3. Bookmarklets are tested before submitting
4. Private/copyrighted code goes in `src/_private/`

## License

MIT unless otherwise noted in individual file headers.

## Legal & Licensing

### Main License

This project is primarily licensed under the **MIT License** - see [LICENSE](LICENSE) for details.

### Multiple Licenses

This repository contains code under multiple licenses:

| License     | Bookmarklets                                               |
| ----------- | ---------------------------------------------------------- |
| **MIT**     | Most bookmarklets, including JAWS Helper, NVDA Helper      |
| **MPL-2.0** | A11Y Graphics, A11Y LibGuide, A11Y Reporter, A11Y Tabbings |
| Various     | See individual file headers                                |

### Third-Party Content

All bookmarklets include attribution to their original authors in source file headers.
See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for detailed attributions.

## Credits

- **WebAIM** - Contrast Checker
- **Various sources** - See individual file headers
