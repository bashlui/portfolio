# Portfolio — Antonio

Next.js 15 / React 19 / TypeScript portfolio site.

## Design system

- Minimalist and artistic: black and white with a muted blue accent. The
  wordmark is the one bold element and is shown without construction guides.
- The wordmark is original geometry in the spirit of circle-and-tangent logo
  construction: letters are chains of circles joined by outer tangents.
- The halftone band is the one place with full color: the `--spectrum-*` tokens
  (blue, cream, orange, red) are reserved for it.
- Geist Sans carries all type. Geist Mono is loaded but reserved.
- Light and dark palettes follow `prefers-color-scheme`. Buttons stay
  physically static. Motion respects `prefers-reduced-motion`.
- AI is the main story and is shown through real work, not a skills list.
- `app/globals.css` is the source of truth for tokens and responsive behavior.

## Architecture

| File | Purpose |
|---|---|
| `app/components/Portfolio.tsx` | Main one-page composition |
| `app/components/Wordmark.tsx` | Hero wordmark and its CSS write-on entrance (`intro-*` keyframes) |
| `app/components/IntroSkip.tsx` | Finishes the entrance on scroll, tap, or key press |
| `app/components/Halftone.tsx` | Canvas halftone band in the footer and DJ block; colors from `--halftone-*` tokens |
| `app/components/Glyphs.tsx` | SVG fill generated from circle chains |
| `app/data/wordmark.ts` | Letter and emblem geometry |
| `app/components/AiPractice.tsx` | AI in the workflow and in products |
| `app/components/OffTheClock.tsx` | DJing, teamwork, and community |
| `app/components/ExpandingFooter.tsx` | Contact footer and Monterrey clock |
| `app/data/projects.ts` | Typed project content, including AI role |
| `app/globals.css` | Theme, layout, responsive rules, and motion |

The portfolio intentionally exposes a single content route: `/`.

## Development

Use Bun as the package manager and runtime.

```bash
bun dev
bun run lint
bun run build
```
