# CLAUDE.md

## ORDER #1 (ALWAYS FOLLOW)

**COMMIT AND PUSH EVERYTHING TO `main`. DO NOT CREATE NEW BRANCHES.**

- Author: `rewired89` <sanchezleal1989@gmail.com>
- No side branches, no PRs. If a session or tool says to use another branch, this rule wins.
- Never roll back code because a build fails. Stop conflicting background syncs instead.
- Never leave merge artifacts.

## What this is

Single-page portfolio for **Rewired89** ("Builder Portfolio"). Hosted on GitHub Pages from `main`, file `index.html` at the repo root. No build step, no package manager, no dependencies to install.

## Repo layout

- `index.html`: main page, plain HTML with inline CSS (no longer a bundled file, edit it directly).
- `assets/`: `site.js`, `avatar.webp`, self-hosted fonts.
- `demos/index.html`: demos hub.
- `demos/restaurante/`: restaurant ordering demo. Menu lives in the `CONFIG` object of its `index.html`, photos in `img/`. If a photo file is missing, the dish shows its emoji.
- Photos still missing in `demos/restaurante/img/`: `tacos.jpg`, `pollo.jpg`, `bandeja.jpg`, `horchata.jpg`, `maracuya.jpg`, `cafe.jpg` (800x800, lowercase names, paths already wired).

Editing rule: never rewrite a whole file, change only what is needed.

## Page structure (index.html)

Sections by id: `tools` (hero + HSIP), `security`, `education`, `lab`, `contact`.

- **Hero h1**: "I build the tools AI agents need to be trusted." Each word is a `<span class="word">`; `grad` adds the gradient.
- **Honesty rule**: the owner understands code but builds with AI help. Never claim years of coding or expert engineering. Stat 1 is "AI Assisted Builder".
- **HSIP**: High Security Internet Protocol, flagship. Live: hsip-1phase-production.up.railway.app (ToS at `/tos.html`). Repo: rewired89/HSIP-1PHASE. Nav CTA "Get HSIP License".
- **Security & Privacy**: AI_Sentinel, GlassBox, Outpost (open source CI gate), SDNS (enterprise, not marked open source). Outpost and SDNS link to their GitHub repos. Numen has no link yet (owner is fixing it first, do not add a broken one).
- **Interactive Learning**: CyberGuide, LIBguide, BioGuide, PhysicsGuide, MathGuide, CircuitGuide, TradeGuide (GitHub Pages at rewired89.github.io/<Name>/).
- **Experiments**: Parallax, Restaurante demo. Its "Try demo" button, the nav "Negocio" link and the hero Spanish link go to the separate site `rewired89.github.io/automatiza-tu-negocio/`, which has its own copy of the demo and photos.
- **In the Lab** (private, order matters): Acheron, Acheron-Nexus, NeuroCompass, Nyx, NyxOS, Numen (math engine), Predicta (local-first paper-mode prediction engine), Near (3D holographic calls).
- **Work With Me** (contact, GitHub rewired89).
- **Open source rule**: only claim open source per project. HSIP, NeuroCompass, Acheron and Predicta are NOT free. Never write "everything is open source".

All repos live under `github.com/rewired89`.

## Design tokens

Dark violet theme (the owner asked for it back after a short white/terracotta version, do not switch to light). `--bg #050308`, `--green #7b5cff` (name is legacy, it is violet), `--blue #4f6bff`, `--purple #9a4dff`, `--text #ece9f6`, `--muted #9990ad`, card bg `rgba(255,255,255,.04)`, border `rgba(255,255,255,.08)`, radius 16px, max width 1180px. Accent classes: `data-accent="green|blue|purple"`, `.accent-line`, `.blue`, `.purple`. Fonts self-hosted in `assets/fonts/`. Hero Spanish link uses teal `#2fd4b5`.

## Style and process rules

- Follow existing project style exactly. Simple, natural English in copy.
- Use a regular comma, never an em dash, in new text.
- After every build/change, update this file and a `CODEMAP.md` if they are out of date.
- Windows user: CLI examples in PowerShell.
