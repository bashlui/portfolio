// Every glyph is a chain of circles; neighbours are joined by their outer tangents.
export type Node = readonly [x: number, y: number, r: number]
export type Stroke = readonly Node[]

type Glyph = { width: number; strokes: readonly Stroke[] }

const ROW_HEIGHT = 100
const ROW_GAP = 14
const LETTER_GAP = 9

const glyphs = {
  N: {
    width: 104,
    strokes: [
      [[14, 86, 14], [20, 20, 20], [86, 83, 17], [90, 14, 14]],
    ],
  },
  T: {
    width: 100,
    strokes: [
      [[12, 12, 12], [78, 17, 17]],
      [[78, 17, 17], [90, 12, 10]],
      [[50, 17, 17], [50, 87, 13]],
    ],
  },
  O: {
    width: 112,
    strokes: [
      [[22, 22, 22], [95, 17, 17], [90, 78, 22], [15, 85, 15], [22, 22, 22]],
    ],
  },
  I: {
    width: 38,
    strokes: [[[19, 19, 19], [19, 87, 13]]],
  },
  B: {
    width: 100,
    strokes: [
      [[14, 14, 14], [14, 86, 14]],
      [[14, 14, 14], [74, 14, 14], [80, 30, 15], [58, 49, 11], [14, 49, 11]],
      [[58, 49, 11], [80, 74, 20], [66, 86, 14], [14, 86, 14]],
    ],
  },
  L: {
    width: 86,
    strokes: [[[17, 17, 17], [14, 86, 14], [76, 90, 10]]],
  },
  A: {
    width: 112,
    strokes: [
      [[13, 87, 13], [52, 19, 19], [96, 84, 16]],
      [[36, 66, 9], [74, 66, 9]],
    ],
  },
} satisfies Record<string, Glyph>

type Letter = keyof typeof glyphs

// The oversized initial spans both rows.
export const emblem: readonly Stroke[] = [
  [[190, 34, 34], [38, 197, 17]],
  [[190, 34, 34], [274, 191, 23]],
]

const EMBLEM_WIDTH = 297
// Leftmost ink: the foot of the long diagonal.
const EMBLEM_LEFT = 21
const ROW_START = 262

function rowWidth(word: readonly Letter[]) {
  return word.reduce((sum, letter) => sum + glyphs[letter].width, 0)
}

// Fills the row by widening letters, not the gaps. Radii stay fixed, so circles stay round.
function layoutRow(word: readonly Letter[], x: number, y: number, width: number): Stroke[] {
  const fixed = word.filter((letter) => letter === "I").length * glyphs.I.width
  const stretch = (width - LETTER_GAP * (word.length - 1) - fixed) / (rowWidth(word) - fixed)
  let cursor = x
  return word.flatMap((letter) => {
    const scale = letter === "I" ? 1 : stretch
    const offset = cursor
    cursor += glyphs[letter].width * scale + LETTER_GAP
    return glyphs[letter].strokes.map((stroke: Stroke) =>
      stroke.map(([nx, ny, r]): Node => [Math.round((nx * scale + offset) * 100) / 100, ny + y, r]),
    )
  })
}

const top: readonly Letter[] = ["N", "T", "O", "N", "I", "O"]
const bottom: readonly Letter[] = ["B", "O", "L", "A", "I", "N", "A"]
const bottomWidth = rowWidth(bottom) + LETTER_GAP * (bottom.length - 1)
// The top row starts left of the bottom one so it clears the emblem's diagonal.
const bottomStart = EMBLEM_WIDTH + 16
const rowsEnd = bottomStart + bottomWidth

export const wordmark: readonly Stroke[] = [
  ...emblem,
  ...layoutRow(top, ROW_START, 0, rowsEnd - ROW_START),
  ...layoutRow(bottom, bottomStart, ROW_HEIGHT + ROW_GAP, bottomWidth),
]

const height = ROW_HEIGHT * 2 + ROW_GAP

export const wordmarkViewBox = `${EMBLEM_LEFT} 0 ${Math.ceil(rowsEnd) - EMBLEM_LEFT} ${height}`
export const emblemViewBox = `${EMBLEM_LEFT} 0 ${EMBLEM_WIDTH - EMBLEM_LEFT} ${height}`
