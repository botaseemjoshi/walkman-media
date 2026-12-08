# WalkMan Media — website

React 19 + Vite + TypeScript + Tailwind CSS 4, animated with GSAP/ScrollTrigger and Lenis smooth scrolling.
Visual direction recreated from the supplied reference video; all company copy comes from https://walkmanmedia.in.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build to dist/
npm run preview    # serve the production build
```

## Where things live

| File | What it is |
| --- | --- |
| `src/content.ts` | **All copy, services, process, contact details.** Edit here; components read from it. |
| `src/animations/gsap.ts` | GSAP + ScrollTrigger + Lenis setup (one shared ticker), `scrollToTarget()` |
| `src/components/Preloader.tsx` | % counter → handwritten "hello" → stepped column reveal |
| `src/components/Hero.tsx` | Width-fitted, vertically stretched wordmark with liquid hover |
| `src/components/LiquidText.tsx` | SVG turbulence/displacement hover distortion (reusable) |
| `src/components/Work.tsx` | Pinned dripping "WORK" + stacked showcase cards |
| `Navbar`, `About`, `Services`, `Why`, `Process`, `Contact`, `Footer`, `Cursor` | The remaining sections |

## Placeholders to replace

The official site publishes no portfolio, photos, logo file, phone number or social links, so:

1. **Case studies** — `showcases` in `src/content.ts` are labelled "Placeholder · add case study".
   Replace title/area/description and add an `image` (16:9, ≥ 2000px wide, WebP/AVIF) per project.
2. **Studio/team photo** — the About frame (`SpotlightFrame` in `About.tsx`) is a labelled placeholder (4:5).
3. **Logo** — currently a typographic script wordmark; swap `Logo` in `Navbar.tsx` for an SVG if you have one.
4. **Phone & socials** — set `brand.phone` and `brand.socials` in `src/content.ts`; they render automatically.

## Accessibility & performance

- `prefers-reduced-motion`: no smooth scroll, no pinning/scrubs, instant intro.
- Custom cursor and hover effects only on fine pointers; touch devices use native scrolling.
- Fonts are self-hosted via Fontsource (no third-party requests); the intro waits for them to avoid FOUT.
- Skip link, keyboard-operable menu (Esc closes, focus returns), semantic headings for every section.
