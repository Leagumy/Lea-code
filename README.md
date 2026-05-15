# Longitude 7

Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · shadcn conventions.
Marketing surface for the (fictional) Longitude 7 watch maison, with a
scroll-scrubbed cinematic hero (`HeroScrub`) on the landing page.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (app router, RSC) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`) + `tw-animate-css` |
| Component conventions | shadcn — components live in `components/ui/` |
| Animation | GSAP + `gsap/ScrollTrigger` |
| Icons | `lucide-react` |

## Structure

```
├── app/
│   ├── layout.tsx       Root layout, font preconnect
│   ├── page.tsx         Homepage — uses <HeroScrub /> with L7 branding
│   └── globals.css      Tailwind v4 entry + @theme inline + :root tokens
├── components/
│   ├── ui/
│   │   └── hero-scrub.tsx   The integrated component (verbatim)
│   └── demo.tsx              Original demo snippet preserved as-is
├── lib/
│   └── utils.ts              cn() helper
├── components.json           shadcn config
├── postcss.config.mjs        @tailwindcss/postcss plugin
├── tsconfig.json             "@/*" path alias
├── next.config.ts            remote image domains
└── legacy-static/            Earlier static-HTML brand site (kept for reference)
```

## Why `components/ui/`?

shadcn's standard layout puts every primitive in `components/ui/` and resolves
them via the `@/components/ui` alias from `components.json`. Keeping that path
matters because:

1. The CLI (`npx shadcn@latest add ...`) writes new components there by default.
2. The `demo.tsx` snippet imports from `@/components/ui/hero-scrub` — moving the
   file would break the import contract from the original snippet.
3. Anyone reading the codebase finds primitives where they expect to find them.

## Getting started

```bash
npm install
npm run dev
# http://localhost:3000
```

## How `HeroScrub` is wired

`app/page.tsx`:

```tsx
<HeroScrub
  frameCount={300}
  frameUrl={(i) =>
    `https://raw.githubusercontent.com/duthiljean/ferrari-hero-demo/main/${String(i + 1).padStart(4, "0")}.webp`
  }
  titleTop="Longitude"
  titleBottom="Seven"
  accentHex="#0e1b36"     // Longitude 7 — navy 900
  bgClassName="bg-[#0a1428]"
/>
```

### Props

| Prop | Type | Notes |
| --- | --- | --- |
| `frameCount` | `number` | Total frames in the sequence. |
| `frameUrl` | `(i: number) => string` | Resolver for frame i (0-indexed). |
| `titleTop` / `titleBottom` | `string` | Large headlines that split apart as you scroll. |
| `bgClassName` | `string` | Tailwind class for the section background. |
| `accentHex` | `string` | Color washed over the sticky pin layer. |
| `defaultAspect` | `number` | Used until the first frame loads and reports its true aspect. |

### About the frame source

`HeroScrub` requires a **numbered sequence of images** (frame 1, 2, 3…) — not
standalone stock photos. Stock libraries like Unsplash can't supply that, so
the demo uses the publicly-hosted Ferrari frame set referenced in the original
snippet. To swap in a watch-spin sequence later, export a 200–400-frame
turntable render as `0001.webp`–`0300.webp`, drop them in `public/frames/`, and
change `frameUrl` to `` `/frames/${String(i + 1).padStart(4, "0")}.webp` ``.

## Reduced-motion behaviour

`HeroScrub` reads `prefers-reduced-motion` and skips both the entry animation
and the scroll-driven choreography when the user opts out. Frames are not
loaded at all in that mode.

## Notes on the supplied CSS

The `@theme inline` block in the original snippet referenced
`var(----name)` (four dashes), which is a different custom property than the
two-dashed `--name` defined under `:root`. `app/globals.css` corrects this
so the tokens are actually consumable as Tailwind theme values
(`text-mega`, `font-display`, `bg-color-primary`, `ease-out-expo`, …).
