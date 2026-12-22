"use client"

import { useEffect, useRef } from "react"

// Coffee liquid tones (fixed - the drink itself, not the page theme)
const LIQUID_TOP = "104, 64, 36" // crema-tinted coffee near the surface
const LIQUID_MID = "70, 38, 21"
const LIQUID_DEEP = "36, 19, 12"
const FOAM = "226, 196, 156"

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function likelyLowPowerDevice() {
  if (typeof navigator === "undefined") return false
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean }
    deviceMemory?: number
    hardwareConcurrency?: number
  }
  if (nav.connection?.saveData) return true
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) return true
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2) return true
  return false
}

/**
 * Fixed full-viewport backdrop: coffee is already gently flowing the moment
 * the page loads, and scrolling pours more of it up from the bottom, waves
 * and all. Runs a live rAF loop at a capped resolution; draws a single still
 * frame instead (no loop at all) only for a device flagged low-power up
 * front - a real performance fallback, not an accessibility one, since a
 * full freeze on prefers-reduced-motion made this look permanently stuck on
 * any machine with that OS setting on. Reduced motion instead just calms
 * the waves down rather than stopping them.
 */
export default function PourScroll() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvasEl = canvasRef.current
    if (!canvasEl) return
    const canvasCtx = canvasEl.getContext("2d")
    if (!canvasCtx) return
    const canvas = canvasEl
    const ctx = canvasCtx

    let width = 0
    let height = 0

    function resize() {
      const w = window.innerWidth
      const h = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = w
      height = h
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    function getScrollProgress() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (max <= 0) return 0
      const raw = Math.min(1, Math.max(0, window.scrollY / max))
      // Front-load the rise, and keep a generous floor, so there's a
      // clearly visible, already-flowing band at the bottom of the screen
      // from the moment the page loads - not just after scrolling.
      return Math.max(0.16, Math.pow(raw, 0.6))
    }

    const waveAmplitude = prefersReducedMotion() ? 0.35 : 1

    function crestY(x: number, baseY: number, t: number) {
      return (
        baseY +
        Math.sin(x * 0.012 + t * 0.0018) * 12 * waveAmplitude +
        Math.sin(x * 0.027 - t * 0.0026) * 7 * waveAmplitude
      )
    }

    function drawFrame(progress: number, t: number) {
      ctx.clearRect(0, 0, width, height)

      const fillHeight = progress * height
      if (fillHeight <= 0.5) return

      const baseY = height - fillHeight
      const step = Math.max(8, Math.floor(width / 140))

      ctx.beginPath()
      ctx.moveTo(0, height)
      ctx.lineTo(0, crestY(0, baseY, t))
      for (let x = 0; x <= width; x += step) {
        ctx.lineTo(x, crestY(x, baseY, t))
      }
      ctx.lineTo(width, crestY(width, baseY, t))
      ctx.lineTo(width, height)
      ctx.closePath()

      const gradient = ctx.createLinearGradient(0, baseY, 0, height)
      gradient.addColorStop(0, `rgba(${LIQUID_TOP}, 0.94)`)
      gradient.addColorStop(0.35, `rgba(${LIQUID_MID}, 0.96)`)
      gradient.addColorStop(1, `rgba(${LIQUID_DEEP}, 0.98)`)
      ctx.fillStyle = gradient
      ctx.fill()

      ctx.beginPath()
      ctx.moveTo(0, crestY(0, baseY, t))
      for (let x = 0; x <= width; x += step) {
        ctx.lineTo(x, crestY(x, baseY, t))
      }
      ctx.lineWidth = 2
      ctx.strokeStyle = `rgba(${FOAM}, 0.65)`
      ctx.stroke()
    }

    const staticMode = likelyLowPowerDevice()
    let rafId = 0
    let lastTime = performance.now()
    let targetProgress = getScrollProgress()
    let smoothProgress = targetProgress

    function onScroll() {
      targetProgress = getScrollProgress()
    }

    if (staticMode) {
      drawFrame(getScrollProgress(), 0)
    } else {
      window.addEventListener("scroll", onScroll, { passive: true })

      const tick = (now: number) => {
        if (document.visibilityState === "hidden") {
          lastTime = now
          rafId = requestAnimationFrame(tick)
          return
        }
        lastTime = now
        smoothProgress += (targetProgress - smoothProgress) * 0.15
        drawFrame(smoothProgress, now)
        rafId = requestAnimationFrame(tick)
      }

      rafId = requestAnimationFrame(tick)
    }

    let resizeTimer: ReturnType<typeof setTimeout>
    function onResize() {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        resize()
        drawFrame(staticMode ? getScrollProgress() : smoothProgress, performance.now())
      }, 150)
    }
    window.addEventListener("resize", onResize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
      clearTimeout(resizeTimer)
    }
  }, [])

  return (
    <>
      <div aria-hidden className="fixed inset-0 -z-20 bg-black grid-pattern" />
      <canvas ref={canvasRef} aria-hidden className="fixed inset-0 -z-10 block" />
    </>
  )
}
