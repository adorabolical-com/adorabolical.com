# Adorabolical Rules

1. Do not assume anything, ask questions.
2. Do not remove existing content or code without permission.
3. Use only accessible, secure, and valid best practices.
4. Use minimum amount of words, code, characters.
5. Function over form, less is more, always.
6. Use unicode icons profusely instead of bullets, arrows, etc.
7. Use Google Favicon API to retrieve icons for external links.
8. Every link has an icon to the left, with 0.5em gap.
9. Maintain 1rem gaps and indents.

## Structure

- 'index.html': Single page application.
- 'default.html': Index, error, and fallback include.
- {?p=}: Parameter for include for content.
- 'www/html/{p}.html': HTML fragments included by parameter.
- 'www/ext/*.ext': Asset storage, by file type. IE 'www/png/index.png'.
