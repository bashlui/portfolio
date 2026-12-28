"use client"

import { useEffect, useRef } from "react"

const DOT_GAP = 8
const SHADES = 22
/* The outer colors hold past these depths, so they still read where the dots thin out. */
const COLOR_START = 0.14
const COLOR_END = 0.68
/* Past this width the band keeps its angle and exits through the top, clear of the footer text. */
const MAX_RUN = 750
const FRAME_MS = 1000 / 20
const STOPS = ["--halftone-1", "--halftone-2", "--halftone-3", "--halftone-4"] as const

function readShades(canvas: HTMLCanvasElement) {
  const style = getComputedStyle(canvas)
  const stops = STOPS.map((name) => style.getPropertyValue(name).trim())
  return Array.from({ length: SHADES }, (_, index) => {
    const position = (index / (SHADES - 1)) * (stops.length - 1)
    const start = Math.min(Math.floor(position), stops.length - 2)
    return `color-mix(in oklab, ${stops[start + 1]} ${(position - start) * 100}%, ${stops[start]})`
  })
}

/* A band that rises out of the bottom edge and climbs to the right.
   Dots are largest at its core and shrink to nothing at both edges. */
function drawBand(context: CanvasRenderingContext2D, width: number, height: number, shades: string[], seconds: number) {
  const paths = shades.map(() => new Path2D())
  const above = height * 0.2
  const below = height * 0.36
  const rowGap = DOT_GAP / 2
  const run = Math.min(width, MAX_RUN)

  for (let column = 0; column * DOT_GAP <= width + DOT_GAP; column++) {
    for (let row = 0; row * rowGap <= height + DOT_GAP; row++) {
      const x = column * DOT_GAP + (row % 2) * rowGap
      const y = row * rowGap
      const across = x / run
      const sway = Math.sin(across * 4.2 - seconds * 0.45) * 0.035
      const center = height * (1.34 - 1.16 * across ** 1.2 + sway)
      const offset = y - center
      const reach = offset < 0 ? offset / above : offset / below
      if (Math.abs(reach) >= 1) continue

      const radius = DOT_GAP * 0.42 * Math.cos((reach * Math.PI) / 2) ** 0.65
      if (radius < 0.3) continue
      const depth = (offset + above) / (above + below)
      const tone = Math.min(1, Math.max(0, (depth - COLOR_START) / (COLOR_END - COLOR_START)))
      const shade = Math.round(tone * (shades.length - 1))
      paths[shade].moveTo(x + radius, y)
      paths[shade].arc(x, y, radius, 0, Math.PI * 2)
    }
  }

  context.clearRect(0, 0, width, height)
  paths.forEach((path, index) => {
    context.fillStyle = shades[index]
    context.fill(path)
  })
}

export default function Halftone({ className }: { className: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")
    if (!canvas || !context) return

    const stillness = window.matchMedia("(prefers-reduced-motion: reduce)")
    const scheme = window.matchMedia("(prefers-color-scheme: dark)")
    let shades = readShades(canvas)
    let visible = false
    let frame = 0
    let lastDraw = 0

    const draw = (time: number) => {
      const { clientWidth, clientHeight } = canvas
      if (!clientWidth || !clientHeight) return
      drawBand(context, clientWidth, clientHeight, shades, stillness.matches ? 0 : time / 1000)
      lastDraw = time
    }
    const tick = (time: number) => {
      if (time - lastDraw >= FRAME_MS) draw(time)
      frame = requestAnimationFrame(tick)
    }
    const restart = () => {
      cancelAnimationFrame(frame)
      draw(performance.now())
      if (visible && !stillness.matches) frame = requestAnimationFrame(tick)
    }
    const recolor = () => {
      shades = readShades(canvas)
      restart()
    }

    const resizeObserver = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, 2)
      canvas.width = Math.round(canvas.clientWidth * ratio)
      canvas.height = Math.round(canvas.clientHeight * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      restart()
    })
    const visibilityObserver = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting
      restart()
    })

    resizeObserver.observe(canvas)
    visibilityObserver.observe(canvas)
    stillness.addEventListener("change", restart)
    scheme.addEventListener("change", recolor)
    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      stillness.removeEventListener("change", restart)
      scheme.removeEventListener("change", recolor)
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
