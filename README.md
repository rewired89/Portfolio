# Rewired89 — Builder Portfolio

Live: https://rewired89.github.io/myWebsite_portfolio/

Plain static site: one `index.html`, one `assets/` folder. No build step, no framework.

## Layout

- `index.html` — all content and styles (65 KB)
- `assets/site.js` — scroll progress, reveal animations (vanilla JS, no libraries)
- `assets/avatar.webp` — contact-section portrait (30 KB)
- `assets/fonts/` — Inter + JetBrains Mono woff2 subsets, self-hosted

## Edit

Open `index.html` in VSCode. Project cards live in their own `<section>` blocks
(HSIP, Security & Privacy, Interactive Learning, Experiments, In the Lab).
Change text, `git push`, done — GitHub Pages (Settings → Pages → branch `main`, root)
republishes in about a minute.

## Notes

The site was rebuilt from a bundled 2 MB single-file export (Dec 2026):
assets are now real files and the portrait is a 600 px WebP, so first paint
needs only the HTML (~65 KB) instead of a 2 MB JavaScript unpack step.
