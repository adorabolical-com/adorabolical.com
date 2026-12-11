# Adorabolical Read Me

## Overview

Adorabolical is a static, single-page website served at [adorabolical.com](https://adorabolical.com). The repository contains the page shell, its stylesheet and script, the default include, and HTML fragments under `www/html/`.

## Structure

- `index.html` — Single page application (SPA) shell.
- `default.html` — Index, error, and fallback include.
- `?p=` — Parameter for include for content.
- `www/html/{p}.html` — HTML fragments included by parameter.
- `www/index.html` and `www/html/index.html` — Redirect pages that forward to the site root.

## How It Works

- `index.html` loads `index.js`, which reads the `p` parameter from the URL.
- If `p` is `index`, the root `default.html` is used.
- Otherwise the fragment `www/html/{p}.html` is fetched and injected into the `#content` div.
- If the fragment is missing, the code falls back to `default.html`.
- Unknown parameters therefore show the default content.

## Files

- `index.html` — Page shell with header, main content area, and footer.
- `index.css` — Styles: resets, 1rem section gaps, centered header/footer, left-aligned main, 0.5em icon gaps.
- `index.js` — Parameter-driven fragment loader.
- `default.html` — Default (index) fragment.
- `www/html/index.html` — Redirect page (index parameter is served from `default.html`).
- `www/html/about.html`, `www/html/contact.html`, `www/html/privacy.html`, `www/html/terms.html` — Content fragments.
- `index.png` — Logo and site icon.
- `LICENSE.md` — GNU General Public License version 3.

## Local Preview

Serve the repository root and open `index.html`:

    python3 -m http.server 8000

Then visit `index.html?p=about` (or any `index.html?p={name}`).
