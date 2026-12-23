"use client"

import { OPENING_FENS } from "@/lib/annotated-game"
import ChessBoard from "@/components/chess-board"
import { useGame } from "@/components/game-context"
import { useReadingMode } from "@/components/reading-mode"

/**
 * The first move is the visitor's. Each opening is a different way through the
 * site: 1.e4 for the thirty-second version, 1.d4 straight to the work, 1.c4 to
 * watch the game play out.
 */
const OPENINGS = [
  { move: "1. e4", fen: OPENING_FENS.e4, who: "I'm hiring", what: "The 30-second version", target: "summary", mode: "espresso" as const },
  { move: "1. d4", fen: OPENING_FENS.d4, who: "I'm an engineer", what: "Straight to the studies", target: "studies", mode: "pourover" as const },
  { move: "1. c4", fen: OPENING_FENS.c4, who: "I play chess", what: "Watch the game play out", target: "game", mode: "pourover" as const },
]

function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
}

export default function OpeningMoves() {
  const { setMode } = useReadingMode()
  const { requestAutoplay, setChapter } = useGame()

  const choose = (opening: (typeof OPENINGS)[number]) => {
    setMode(opening.mode)
    if (opening.target === "game") {
      setChapter(0)
      requestAutoplay()
    }
    // Let the mode change render first, then scroll to the right act.
    window.setTimeout(() => scrollTo(opening.target), 60)
  }

  return (
    <div>
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-gray-400">Your move. Pick an opening:</p>
      <div className="grid grid-cols-3 gap-3 max-w-xl">
        {OPENINGS.map((o) => (
          <button
            key={o.move}
            type="button"
            onClick={() => choose(o)}
            className="group rounded-2xl border border-gray-800 bg-white/5 p-3 text-left transition-colors hover:border-purple-500/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/60"
          >
            <ChessBoard fen={o.fen} className="rounded-md overflow-hidden" title={`Position after ${o.move}`} />
            <div className="mt-2 font-mono text-sm text-white">{o.move}</div>
            <div className="text-sm font-medium text-white/90 leading-tight">{o.who}</div>
            <div className="text-xs text-gray-400 leading-tight">{o.what}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
