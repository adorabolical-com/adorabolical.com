# Adorabolical Product Requirements Document

## Purpose

Define the requirements for the Adorabolical static website at adorabolical.com.

## Scope

In scope: the page shell (index.html), its stylesheet (index.css), its script (index.js), the default include (default.html), HTML fragments (www/html/{p}.html), and redirect pages (www/index.html, www/html/index.html).

Out of scope: any additional pages, assets outside www/ext, and dynamic behavior beyond fragment injection.

## Functional Requirements

- FR-1: The site is a single page application shell with a header, main content area, and footer.
- FR-2: The URL parameter `?p={name}` selects the fragment `www/html/{name}.html`.
- FR-3: The `p=index` parameter (and the default) uses `default.html` as the fallback include.
- FR-4: Missing fragments fall back to `default.html`.
- FR-5: The redirect pages forward to the site root when the target does not redirect automatically.

## Non-Functional Requirements

- Accessibility: the page uses `lang="en"`, `meta charset`, descriptive link text, and `aria-hidden` on decorative icons.
- Security: external links open in a new tab with `rel="noopener"`.
- Performance: fragments are fetched only for the selected parameter.
- SEO: the page provides canonical, Open Graph, and favicon links.

## Constraints

The project must follow RULES.md.
