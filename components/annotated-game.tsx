"use client"

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react"
import Link from "next/link"
import { Chess } from "chess.js"
import { ChevronFirst, ChevronLast, ChevronLeft, ChevronRight, ExternalLink, Pause, Play } from "lucide-react"
import ChessBoard from "@/components/chess-board"
import { useGame } from "@/components/game-context"
import { GAME, START_FEN } from "@/lib/annotated-game"
import { MILESTONES } from "@/lib/milestones"
import { cn } from "@/lib/utils"

/**
 * The game act: the board replays one of Swetha's own games, and each career
 * milestone is a move in it. Click a move in the list (or hover a stop on the
 * roadmap below) to jump the board there; play through to watch the whole game.
 */
export default function AnnotatedGame() {
  const { chapter, setChapter, autoplayRequest } = useGame()
  const [ply, setPly] = useState(MILESTONES[0].ply)
  const [playing, setPlaying] = useState(false)
  const sectionRef = useRef<HTMLDivElement | null>(null)

  const moves = useMemo(() => {
    const chess = new Chess()
    chess.loadPgn(GAME.pgn)
    return chess.history({ verbose: true })
  }, [])
  const fens = useMemo(() => [START_FEN, ...moves.map((m) => m.after)], [moves])
  const last = ply > 0 ? moves[ply - 1] : undefined

  // Chapter changes (from the list, the roadmap or the opening move) move the board.
  useEffect(() => {
    setPly(MILESTONES[chapter]?.ply ?? 0)
  }, [chapter])

  // A play-through request (1.c4) starts from the first move.
  useEffect(() => {
    if (autoplayRequest > 0) {
      setPly(0)
      setPlaying(true)
    }
  }, [autoplayRequest])

  // Auto-play: one half-move at a time; chapters light up as the game passes them.
  useEffect(() => {
    if (!playing) return
    if (ply >= moves.length) {
      setPlaying(false)
      return
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const timer = window.setTimeout(() => setPly((p) => p + 1), reduce ? 250 : 650)
    return () => window.clearTimeout(timer)
  }, [playing, ply, moves.length])

  useEffect(() => {
    const reached = MILESTONES.reduce((acc, m, i) => (ply >= m.ply ? i : acc), 0)
    if (reached !== chapter) setChapter(reached)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ply])

  const step = (delta: number) => {
    setPlaying(false)
    setPly((p) => Math.min(moves.length, Math.max(0, p + delta)))
  }

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      step(1)
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      step(-1)
    } else if (e.key === " ") {
      e.preventDefault()
      setPlaying((p) => !p)
    }
  }

  const active = MILESTONES[chapter]
  const moveLabel = (p: number) => (p === 0 ? "Start" : `${Math.ceil(p / 2)}${p % 2 ? "." : "…"} ${moves[p - 1].san}`)

  return (
    <div
      ref={sectionRef}
      tabIndex={0}
      onKeyDown={onKey}
      aria-label="Annotated game: use the left and right arrow keys to step through the moves, space to play or pause"
      className="grid gap-8 lg:grid-cols-[minmax(0,420px)_1fr] lg:items-start focus-visible:outline-none"
    >
      {/* Board */}
      <div>
        <div className="rounded-2xl border border-gray-800 bg-black/40 p-3 shadow-[0_0_40px_rgb(var(--gray-950)/0.4)]">
          <ChessBoard
            fen={fens[ply]}
            flipped
            highlight={last ? [last.from, last.to] : []}
            className="rounded-lg overflow-hidden"
            title={`Position after ${moveLabel(ply)}`}
          />
          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="font-mono text-sm text-white">{moveLabel(ply)}</div>
            <div className="flex items-center gap-1">
              <IconButton label="Start" onClick={() => { setPlaying(false); setPly(0) }}><ChevronFirst className="h-4 w-4" /></IconButton>
              <IconButton label="Previous move" onClick={() => step(-1)}><ChevronLeft className="h-4 w-4" /></IconButton>
              <IconButton label={playing ? "Pause" : "Play through"} onClick={() => { if (ply >= moves.length) setPly(0); setPlaying((p) => !p) }} emphasis>
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </IconButton>
              <IconButton label="Next move" onClick={() => step(1)}><ChevronRight className="h-4 w-4" /></IconButton>
              <IconButton label="End" onClick={() => { setPlaying(false); setPly(moves.length) }}><ChevronLast className="h-4 w-4" /></IconButton>
            </div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-gray-400">
          <span className="text-white/80">{GAME.black.name} ({GAME.black.rating})</span>
          <span>vs</span>
          <span className="text-white/80">{GAME.white.name} ({GAME.white.rating})</span>
          <span>·</span>
          <span>{GAME.result}, {GAME.termination.toLowerCase()}</span>
          <span>·</span>
          <span>{GAME.timeControl}</span>
          <span>·</span>
          <span>{GAME.date}</span>
          <span>·</span>
          <span>accuracy {GAME.accuracy.black}% vs {GAME.accuracy.white}%</span>
          <Link href={GAME.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-purple-300 hover:text-white">
            <ExternalLink className="h-3 w-3" /> chess.com
          </Link>
        </div>
      </div>

      {/* Moves = chapters */}
      <div>
        <ol className="divide-y divide-gray-800 rounded-2xl border border-gray-800 bg-black/30 font-mono text-sm">
          {MILESTONES.map((m, i) => {
            const isActive = i === chapter
            const number = Math.ceil(m.ply / 2)
            const san = moves[m.ply - 1]?.san ?? ""
            return (
              <li key={m.id}>
                <button
                  type="button"
                  onClick={() => { setPlaying(false); setChapter(i) }}
                  onMouseEnter={() => { if (!playing) setChapter(i) }}
                  aria-current={isActive ? "step" : undefined}
                  className={cn(
                    "grid w-full grid-cols-[6.5rem_1fr_auto] items-baseline gap-3 px-4 py-3 text-left transition-colors hover:bg-white/5",
                    isActive && "bg-purple-500/10",
                  )}
                >
                  <span className={cn("tabular-nums", isActive ? "text-white" : "text-gray-400")}>
                    {number}… {san}
                    <span className="text-blue-400">{m.glyph}</span>
                  </span>
                  <span className="font-sans">
                    <span className={cn("block leading-tight", isActive ? "text-white" : "text-white/80")}>{m.title}</span>
                    <span className="block text-xs leading-tight text-purple-300">{m.subtitle}</span>
                  </span>
                  <span className="text-xs text-gray-500">{m.date.split("–")[0].trim()}</span>
                </button>
              </li>
            )
          })}
        </ol>
        {active && (
          <div className="mt-4 rounded-2xl border border-gray-800 bg-card p-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">
              Annotation · {Math.ceil(active.ply / 2)}… {moves[active.ply - 1]?.san}
              <span className="text-blue-400">{active.glyph}</span>
            </div>
            <p className="mt-2 font-serif text-lg italic leading-relaxed text-white/90">{active.note}</p>
            <p className="mt-2 text-sm text-gray-400">{active.description}</p>
          </div>
        )}
        <p className="mt-3 text-xs text-gray-500">Arrow keys step through the moves when the board has focus; space plays and pauses. Hovering a stop on the road below moves the board too.</p>
      </div>
    </div>
  )
}

function IconButton({ label, onClick, children, emphasis }: { label: string; onClick: () => void; children: React.ReactNode; emphasis?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center rounded-full border border-gray-800 text-white/80 transition-colors hover:border-gray-700 hover:text-white",
        emphasis && "border-purple-500/60 bg-purple-500/15 text-white",
      )}
    >
      {children}
    </button>
  )
}
