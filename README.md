# Antonio — Portfolio

A minimalist portfolio for Antonio Bolaina, built with Next.js 15, React 19,
TypeScript, and Tailwind CSS v4.

The site is one page at `/`: a geometric wordmark with construction lines,
AI practice, selected work, experience, tools, life outside work (DJing,
teamwork, community), and contact. It follows the visitor's light or dark theme.

## Development

Use Bun for every package and script command.

```bash
bun dev
bun run lint
bun run build
```

## Structure

```text
app/
  components/          Portfolio UI
  data/projects.ts     Typed project content
  data/wordmark.ts     Wordmark geometry
  globals.css          Theme, layout, and responsive design system
  page.tsx             Main portfolio route
public/
  Antonio_Resume.pdf
  photos/
```
