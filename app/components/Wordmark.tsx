"use client"

import { useState } from "react"
import { wordmark, wordmarkSize } from "../data/wordmark"
import { GlyphFill, GlyphGuides } from "./Glyphs"

const { width, height } = wordmarkSize
const BLEED = 28

export default function Wordmark() {
  const [showGuides, setShowGuides] = useState(true)

  return (
    <div className="wordmark" data-guides={showGuides}>
      <svg viewBox={`${-BLEED} ${-BLEED} ${width + BLEED * 2} ${height + BLEED * 2}`} role="img" aria-label="Antonio Bolaina">
        <g className="sheet-guides" aria-hidden="true">
          {[0, 100, 114, height].map((y) => (
            <line key={y} x1={-BLEED} x2={width + BLEED} y1={y} y2={y} />
          ))}
          <line x1="215.7" y1={-BLEED} x2="17.7" y2={height + BLEED} />
          <line x1="159.4" y1={-BLEED} x2="297" y2={height + BLEED} />
        </g>
        <GlyphFill strokes={wordmark} />
        <GlyphGuides strokes={wordmark} />
      </svg>
      <button className="wordmark-toggle" type="button" aria-pressed={showGuides} onClick={() => setShowGuides(!showGuides)}>
        Construction lines
      </button>
    </div>
  )
}
