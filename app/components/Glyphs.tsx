import type { Node, Stroke } from "../data/wordmark"

const round = (value: number) => Math.round(value * 100) / 100

function tangents([x1, y1, r1]: Node, [x2, y2, r2]: Node) {
  const distance = Math.hypot(x2 - x1, y2 - y1)
  const heading = Math.atan2(y2 - y1, x2 - x1)
  const spread = Math.acos(Math.max(-1, Math.min(1, (r1 - r2) / distance)))
  return [1, -1].map((side) => {
    const angle = heading + side * spread
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    return [
      round(x1 + r1 * cos),
      round(y1 + r1 * sin),
      round(x2 + r2 * cos),
      round(y2 + r2 * sin),
    ] as const
  })
}

const segments = (strokes: readonly Stroke[]) =>
  strokes.flatMap((stroke) => stroke.slice(1).map((node, index) => [stroke[index], node] as const))

const uniqueNodes = (strokes: readonly Stroke[]) =>
  Array.from(new Map(strokes.flat().map((node) => [node.join(), node])).values())

export function GlyphFill({ strokes }: { strokes: readonly Stroke[] }) {
  return (
    <g className="glyph-fill">
      {segments(strokes).map(([from, to]) => {
        const [a, b] = tangents(from, to)
        return (
          <path
            key={`${from.join()}-${to.join()}`}
            d={`M${a[0]} ${a[1]}L${a[2]} ${a[3]}L${b[2]} ${b[3]}L${b[0]} ${b[1]}Z`}
          />
        )
      })}
      {uniqueNodes(strokes).map(([x, y, r]) => (
        <circle key={`${x}-${y}-${r}`} cx={x} cy={y} r={r} />
      ))}
    </g>
  )
}

export function GlyphGuides({ strokes }: { strokes: readonly Stroke[] }) {
  return (
    <g className="glyph-guides">
      {uniqueNodes(strokes).map(([x, y, r]) => (
        <g key={`${x}-${y}-${r}`}>
          <circle cx={x} cy={y} r={r} />
          <path d={`M${x - 3} ${y}h6M${x} ${y - 3}v6`} />
        </g>
      ))}
    </g>
  )
}
