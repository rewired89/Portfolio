# rewired89.github.io — Web Portfolio + Automatiza Tu Negocio

Live: https://rewired89.github.io/

One site, two audiences, zero build step:

- **EN — builder portfolio** (`#security`, `#education`, `#tools`, `#lab`, `#contact`):
  HSIP and the technical projects.
- **ES, Automatiza Tu Negocio**: separate site, linked from the nav and hero:
  https://rewired89.github.io/automatiza-tu-negocio/
- **`demos/`** — one folder per client demo app. Today: `restaurante/`
  (white-label online ordering, ES/EN). New demos go here.

## Layout

- `index.html` — the whole site (styles + content)
- `assets/` — site.js, avatar.webp, self-hosted fonts (Inter, JetBrains Mono)
- `demos/<name>/` — each demo self-contained (own index.html + img/)

## Edit

Open `index.html` in VSCode, edit, push. GitHub Pages (branch `main`, root)
republishes GitHub-wide in about a minute.
