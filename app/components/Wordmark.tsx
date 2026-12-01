import type { Stroke } from "../data/wordmark"
import { emblem, wordmark, wordmarkViewBox } from "../data/wordmark"
import { GlyphFill } from "./Glyphs"
import IntroSkip from "./IntroSkip"

const LETTERS_START_MS = 380
const LETTERS_SWEEP_MS = 720
const letters = wordmark.slice(emblem.length)
const startX = (stroke: Stroke) => stroke[0][0]
const firstX = Math.min(...letters.map(startX))
const spanX = Math.max(...letters.map(startX)) - firstX

// The initial is written first, then both rows sweep in from left to right.
function timing(stroke: Stroke, index: number) {
  if (index < emblem.length) return { animationDelay: `${index * 220}ms`, animationDuration: "720ms" }
  const delay = LETTERS_START_MS + ((startX(stroke) - firstX) / spanX) * LETTERS_SWEEP_MS
  return { animationDelay: `${Math.round(delay)}ms` }
}

export default function Wordmark() {
  return (
    <div className="wordmark">
      <IntroSkip />
      <svg viewBox={wordmarkViewBox} role="img" aria-label="Antonio Bolaina">
        {wordmark.map((stroke, index) => (
          <g key={index}>
            {/* A fat centreline mask that draws on, uncovering the exact glyph shape. */}
            <mask id={`ink-${index}`} maskUnits="userSpaceOnUse" x="0" y="-10" width="1100" height="240">
              <polyline
                className="ink-pen"
                points={stroke.map(([x, y]) => `${x},${y}`).join(" ")}
                pathLength={1}
                strokeWidth={Math.max(...stroke.map(([, , r]) => r)) * 2 + 4}
                style={timing(stroke, index)}
              />
            </mask>
            <g mask={`url(#ink-${index})`}>
              <GlyphFill strokes={[stroke]} />
            </g>
          </g>
        ))}
      </svg>
    </div>
  )
}
