"use client"

import { useEffect } from "react"

const SKIP_EVENTS = ["wheel", "touchstart", "pointerdown", "keydown", "scroll"] as const

export default function IntroSkip() {
  useEffect(() => {
    function skip() {
      for (const animation of document.getAnimations()) {
        if (animation instanceof CSSAnimation && animation.animationName.startsWith("intro-")) animation.finish()
      }
      remove()
    }
    function remove() {
      for (const type of SKIP_EVENTS) window.removeEventListener(type, skip)
    }
    for (const type of SKIP_EVENTS) window.addEventListener(type, skip, { passive: true })
    return remove
  }, [])

  return null
}
