# Licenses

## This project

- **Code** (`src/`, `tools/`): MIT License, © 2026 Abubakir Yntykbayev.
- **Content** (text about the owner, in `src/assets/i18n.js` and the docs): © 2026 Abubakir
  Yntykbayev. Facts are owner-supplied; published with permission.

```
MIT License

Copyright (c) 2026 Abubakir Yntykbayev

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Third-party assets

- **Fonts:** none bundled. The site uses the operating-system font stack
  (`-apple-system, Segoe UI, Roboto, …`). No font files are distributed, so no font license applies.
- **Icons / images:** all SVG (the monogram and inline icons) are **self-made** for this project.
  No icon fonts, no external icon sets, no stock images. No third-party image license applies.
- **Runtime JavaScript libraries:** none. The site ships only its own `i18n.js` and `app.js`.

## Development-only dependency (not shipped to the site)

- **puppeteer-core** — used solely by `tools/test_site.cjs` to drive headless Chrome for the test
  suite. Apache License 2.0. It is not part of `src/` and is never deployed to the website.
