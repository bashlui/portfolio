import { emblem, emblemViewBox } from "../data/wordmark"
import { GlyphFill } from "./Glyphs"

export default function SiteHeader() {
  return (
    <header className="site-header">
      <a className="site-mark" href="#top" aria-label="Antonio Bolaina, home">
        <svg viewBox={emblemViewBox} aria-hidden="true">
          <GlyphFill strokes={emblem} />
        </svg>
      </a>
      <nav aria-label="Sections">
        <a href="#ai">AI</a>
        <a href="#work">Work</a>
        <a href="#experience">Experience</a>
        <a href="#life">Life</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}
