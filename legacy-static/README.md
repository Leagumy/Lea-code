# Longitude 7 — Brand site & design system

A two-page static presentation for **Longitude 7**, a (fictional) maison of contemporary
haute horlogerie addressing the ultra-high collector and UHNWI client.

The deliverable contains both the public-facing marketing site and the internal design
system documentation that drives it.

## Pages

| Page | File | Purpose |
| --- | --- | --- |
| Marketing site | `index.html` | Hero, collection, movement, atelier, journal, enquiry. |
| Design system | `design-system.html` | Brand, color, type, spacing, components, motion, voice. |

## Architecture

```
├── index.html
├── design-system.html
└── assets/
    ├── css/
    │   ├── tokens.css           CSS custom properties — single source of truth
    │   ├── styles.css           Marketing-site styles (imports tokens)
    │   └── design-system.css    DS-page styles (imports styles, adds reference UI)
    └── js/
        └── main.js              Scroll nav state · reveal-on-scroll · year stamp
```

All design tokens are exposed as CSS custom properties under the `--l7-` namespace
(`--l7-navy-500`, `--l7-fs-display`, `--l7-space-6`, …). Components reference tokens —
never raw values — so the entire system can be retuned from `tokens.css`.

## Brand foundations

- **Name** Longitude 7
- **Industry** Watches / haute horlogerie
- **Audience** Ultra-high watch collectors, UHNWI
- **Personality** Minimalist · contemporary · quietly Swiss
- **Palette** Navy / ink anchor · bone canvas · platinum & gilt accents
- **Type** Cormorant Garamond (display) · Inter (UI/body) · JetBrains Mono (numerals)

## Running

It's a static site — open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8080
# then visit http://localhost:8080
```

No build step, no dependencies.
