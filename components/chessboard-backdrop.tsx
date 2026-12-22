"use client"

import { useEffect, useRef } from "react"

/**
 * Page backdrop: the faint chessboard, plus small chess-piece silhouettes that
 * drift up and down their files as the visitor scrolls (parallax at different
 * speeds and directions, wrapping around the viewport). Pieces are drawn in the
 * theme ink at low opacity so they stay behind the content. Static when the
 * visitor prefers reduced motion. Scroll work writes transforms directly, no
 * React re-renders.
 */

type Kind = "pawn" | "rook" | "knight" | "bishop" | "queen" | "king"

type Piece = {
  kind: Kind
  x: number // % of viewport width
  y: number // starting position, % of viewport height
  speed: number // px moved per px scrolled; negative moves up while scrolling down
  size: number // px
}

const PIECES: Piece[] = [
  { kind: "pawn", x: 4, y: 18, speed: 0.12, size: 26 },
  { kind: "knight", x: 12, y: 64, speed: -0.18, size: 34 },
  { kind: "rook", x: 21, y: 86, speed: 0.09, size: 30 },
  { kind: "bishop", x: 30, y: 32, speed: -0.14, size: 32 },
  { kind: "pawn", x: 39, y: 74, speed: 0.2, size: 24 },
  { kind: "queen", x: 48, y: 10, speed: -0.1, size: 38 },
  { kind: "pawn", x: 57, y: 52, speed: 0.16, size: 26 },
  { kind: "king", x: 66, y: 90, speed: -0.08, size: 38 },
  { kind: "knight", x: 75, y: 28, speed: 0.22, size: 32 },
  { kind: "rook", x: 84, y: 66, speed: -0.13, size: 30 },
  { kind: "bishop", x: 92, y: 42, speed: 0.11, size: 32 },
  { kind: "pawn", x: 97, y: 6, speed: -0.2, size: 24 },
]

// Solid silhouettes in a 40x50 box.
const SHAPES: Record<Kind, string> = {
  pawn: "M20 5a6 6 0 1 1 0 12a6 6 0 1 1 0-12zM14 19h12l-2 5h-8zM16 25h8l3 14H13zM10 41h20l2 6H8z",
  rook: "M9 6h6v5h4V6h2v5h4V6h6v9l-3 2v16l3 2v7H9v-7l3-2V17l-3-2z",
  bishop: "M20 3a3 3 0 1 1 0 6a3 3 0 1 1 0-6zM20 10c7 4 9 12 5 20H15c-4-8-2-16 5-20zM13 31h14l2 5H11zM9 38h22l3 7H6z",
  knight:
    "M12 46c0-6 0-12 2-17c-4-1-7-4-8-7c-2-4 0-8 3-11c3-4 6-6 10-7c1-3 3-5 5-6c2 2 3 4 3 6c7 2 10 8 9 15c-1 8-3 14-3 20h-4l-2-10l-2 10h-3l-2-10l-2 10z",
  queen: "M20 2a3 3 0 1 1 0 6a3 3 0 1 1 0-6zM11 12l-4 16h26l-4-16l-4 8l-5-10l-5 10zM10 29h20l2 5H8zM12 35h16l4 11H8z",
  king: "M18 2h4v4h4v4h-4v4h-4v-4h-4V6h4zM13 15h14l2 10H11zM12 26h16l3 11H9zM10 38h20l3 9H7z",
}

export default function ChessboardBackdrop() {
  const refs = useRef<Array<SVGSVGElement | null>>([])

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let frame = 0

    const update = () => {
      frame = 0
      const height = window.innerHeight
      const scrolled = reduce ? 0 : window.scrollY
      PIECES.forEach((piece, i) => {
        const el = refs.current[i]
        if (!el) return
        const span = height + piece.size
        const y = ((((piece.y / 100) * height + scrolled * piece.speed) % span) + span) % span - piece.size
        el.style.transform = `translateY(${y.toFixed(1)}px)`
      })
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

  return (
    <>
      {/* Board: theme background + faint squares */}
      <div aria-hidden className="fixed inset-0 -z-20 bg-black board-pattern" />
      {/* Pieces drifting along their files */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden text-white opacity-[0.14]">
        {PIECES.map((piece, i) => (
          <svg
            key={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            viewBox="0 0 40 50"
            width={piece.size}
            height={piece.size * 1.25}
            className="absolute top-0 will-change-transform"
            style={{ left: `${piece.x}%`, transform: `translateY(${(piece.y / 100) * 800}px)` }}
          >
            <path d={SHAPES[piece.kind]} fill="currentColor" />
          </svg>
        ))}
      </div>
    </>
  )
}
