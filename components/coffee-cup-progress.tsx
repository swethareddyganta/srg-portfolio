"use client"

import { useEffect, useRef } from "react"

// Cup geometry (viewBox 0 0 64 64): the liquid lives between y=52 (bottom) and y=22 (just under the rim).
const CUP_BODY = "M14 20 H46 V40 a12 12 0 0 1 -12 12 H26 a12 12 0 0 1 -12 -12 Z"
const CUP_BOTTOM = 52
const CUP_FULL = 22

// A wave surface wider than the cup, so sliding it left by one period (32 units) loops seamlessly.
function wavePath(closed: boolean) {
  let d = "M-64 0 q8 -2.5 16 0"
  for (let x = -48; x < 128; x += 16) d += " t16 0"
  return closed ? `${d} V40 H-64 Z` : d
}
const WAVE_FILL = wavePath(true)
const WAVE_CREMA = wavePath(false)

/**
 * Scroll-progress indicator: a small coffee cup that fills as the visitor
 * scrolls, steams once they reach the end, and scrolls back to the top on click.
 * Scroll work is done by writing SVG attributes directly (no React re-renders).
 */
export default function CoffeeCupProgress() {
  const levelRef = useRef<SVGGElement | null>(null)
  const steamRef = useRef<SVGGElement | null>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      const y = CUP_BOTTOM - progress * (CUP_BOTTOM - CUP_FULL)
      levelRef.current?.setAttribute("transform", `translate(0 ${y.toFixed(2)})`)
      if (steamRef.current) steamRef.current.style.opacity = progress > 0.97 ? "1" : "0"
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [])

  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-gray-800 bg-black/70 text-white/80 shadow-lg backdrop-blur-md transition-colors hover:border-gray-700 hover:text-white"
    >
      <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden>
        <defs>
          <clipPath id="coffee-cup-clip">
            <path d={CUP_BODY} />
          </clipPath>
          <linearGradient id="coffee-cup-liquid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgb(128,82,48)" />
            <stop offset="1" stopColor="rgb(58,32,19)" />
          </linearGradient>
        </defs>

        {/* Liquid, clipped to the cup's inside */}
        <g clipPath="url(#coffee-cup-clip)">
          <g ref={levelRef} transform={`translate(0 ${CUP_BOTTOM})`}>
            <g className="cup-wave">
              <path d={WAVE_FILL} fill="url(#coffee-cup-liquid)" />
              <path d={WAVE_CREMA} fill="none" stroke="rgb(226,196,156)" strokeWidth="1.5" />
            </g>
          </g>
        </g>

        {/* Cup outline, handle, saucer */}
        <path d={CUP_BODY} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M46 25 h3 a6 6 0 0 1 0 12 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M10 57 H50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />

        {/* Steam once the cup is full */}
        <g ref={steamRef} style={{ opacity: 0, transition: "opacity 400ms ease" }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path className="cup-steam" d="M24 17 q-2 -2.5 0 -5 t0 -5" />
          <path className="cup-steam" style={{ animationDelay: "0.5s" }} d="M31 17 q-2 -2.5 0 -5 t0 -5" />
          <path className="cup-steam" style={{ animationDelay: "1s" }} d="M38 17 q-2 -2.5 0 -5 t0 -5" />
        </g>
      </svg>
    </button>
  )
}
