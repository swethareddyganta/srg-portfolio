"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import Link from "next/link"
import { Briefcase, Code, ExternalLink, GraduationCap, X } from "lucide-react"
import { cn } from "@/lib/utils"

type RoadmapItem = {
  id: string
  date: string
  title: string
  subtitle?: string
  type: "education" | "experience" | "project" | "internship"
  description: string
  location?: string
  image?: string
  links?: Array<{ label: string; href: string; external?: boolean; type: "paper" | "certificate" | "github" }>
  tags?: string[]
  status?: "active" | "cancelled" | "completed"
  isCurrent?: boolean
}

/**
 * The professional roadmap as a snake road: stops are laid out in rows that
 * alternate direction (left→right, then right→left), and one continuous road
 * runs through every stop with a U-turn at the end of each row. The road is an
 * SVG path drawn from the measured stop positions, so it follows the grid at
 * every viewport width (4 stops per row on desktop, 3 on tablet, 2 on phones).
 */
export default function InteractiveRoadmap({ items }: { items: RoadmapItem[] }) {
  const boardRef = useRef<HTMLDivElement | null>(null)
  const stopRefs = useRef<Array<HTMLDivElement | null>>([])
  const [cols, setCols] = useState(4)
  const [road, setRoad] = useState<{ d: string; w: number; h: number } | null>(null)
  const [active, setActive] = useState<string | null>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const measure = useCallback(() => {
    const board = boardRef.current
    if (!board) return
    const box = board.getBoundingClientRect()
    const points: Array<{ x: number; y: number }> = []
    for (let i = 0; i < items.length; i++) {
      const el = stopRefs.current[i]
      if (!el) return
      const r = el.getBoundingClientRect()
      points.push({ x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 })
    }
    if (points.length < 2) return
    // Wide enough that the turn clears the labels under the end-of-row stops.
    const bulge = Math.max(56, (box.width / cols) * 0.58)
    let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1]
      const b = points[i]
      if (i % cols !== 0) {
        d += ` L ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
      } else {
        // End of a row: U-turn that bulges outward in the direction the row was travelling.
        const dir = Math.floor((i - 1) / cols) % 2 === 0 ? 1 : -1
        const cx = (a.x + dir * bulge).toFixed(1)
        d += ` C ${cx} ${a.y.toFixed(1)}, ${cx} ${b.y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
      }
    }
    setRoad({ d, w: box.width, h: box.height })
  }, [cols, items.length])

  // Columns follow the board's width; the road is re-measured whenever anything moves.
  useLayoutEffect(() => {
    const board = boardRef.current
    if (!board) return
    const update = () => {
      const w = board.clientWidth
      setCols(w >= 900 ? 4 : w >= 560 ? 3 : 2)
      measure()
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(board)
    return () => observer.disconnect()
  }, [measure])

  useEffect(() => {
    measure()
    document.fonts?.ready.then(measure)
  }, [measure, cols])

  const show = (id: string) => {
    if (hideTimer.current) clearTimeout(hideTimer.current)
    setActive(id)
  }
  const hide = () => {
    hideTimer.current = setTimeout(() => setActive(null), 250)
  }
  useEffect(() => () => {
    if (hideTimer.current) clearTimeout(hideTimer.current)
  }, [])

  return (
    <section id="roadmap" className="section border-t border-gray-800">
      <div className="container-xl">
        <div className="text-center mb-10">
          <div className="inline-block text-sm font-medium text-purple-400 mb-3 px-3 py-1 bg-purple-400/10 rounded-full">
            Journey
          </div>
          <h2 className="headline">My Professional Roadmap</h2>
          <p className="subheadline mx-auto">The path that led me to where I am today</p>
        </div>

        <div className="text-center mb-10 text-sm text-gray-400">
          <span className="inline-flex items-center gap-2 mr-5"><span className="w-3 h-3 rounded-full bg-blue-500" />Education</span>
          <span className="inline-flex items-center gap-2 mr-5"><span className="w-3 h-3 rounded-full bg-orange-500" />Internship</span>
          <span className="inline-flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-purple-500" />Experience</span>
        </div>

        <div ref={boardRef} className="relative px-2 py-4">
          {/* The road, drawn through the measured stop centres */}
          {road && (
            <svg
              aria-hidden
              className="pointer-events-none absolute inset-0 z-0"
              width={road.w}
              height={road.h}
              viewBox={`0 0 ${road.w} ${road.h}`}
            >
              <path d={road.d} fill="none" className="stroke-gray-800" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
              <path d={road.d} fill="none" className="stroke-gray-700/70" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
              <path d={road.d} fill="none" className="stroke-white/60 path-anim" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}

          <div className="relative z-10 grid gap-y-14 gap-x-2" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
            {items.map((item, i) => {
              const row = Math.floor(i / cols)
              const col = row % 2 === 0 ? i % cols : cols - 1 - (i % cols)
              const Icon = item.type === "education" ? GraduationCap : item.type === "experience" ? Briefcase : Code
              const tint =
                item.status === "cancelled"
                  ? "border-red-500 bg-red-500/20"
                  : item.type === "education"
                    ? "border-blue-500 bg-blue-500/20"
                    : item.type === "experience"
                      ? "border-purple-500 bg-purple-500/20"
                      : "border-orange-500 bg-orange-500/20"
              const open = active === item.id && item.status !== "cancelled"
              return (
                <div key={item.id} className="relative flex flex-col items-center" style={{ gridColumn: col + 1, gridRow: row + 1 }}>
                  {/* Stop: solid page-colour disc so the road does not show through, tinted ring on top */}
                  <div
                    ref={(el) => {
                      stopRefs.current[i] = el
                    }}
                    className="rounded-full bg-black"
                    onMouseEnter={() => show(item.id)}
                    onMouseLeave={hide}
                    onClick={() => setActive(active === item.id ? null : item.id)}
                  >
                    <div
                      className={cn(
                        "relative flex h-16 w-16 md:h-20 md:w-20 cursor-pointer items-center justify-center rounded-full border-2 transition-all duration-300 hover:scale-[1.04] hover:shadow-lg hover:shadow-purple-500/30",
                        tint,
                      )}
                    >
                      {item.status === "cancelled" ? <X className="h-7 w-7 text-red-500" /> : <Icon className="h-7 w-7 md:h-8 md:w-8 text-white" />}
                      {item.isCurrent && <span className="absolute -top-1.5 -right-1.5 h-3.5 w-3.5 rounded-full bg-green-500 animate-pulse" />}
                    </div>
                  </div>

                  <div className="mt-3 max-w-[124px] sm:max-w-[150px] md:max-w-[170px] px-1 text-center">
                    <h4 className="text-sm font-medium leading-tight text-white">{item.title}</h4>
                    {item.subtitle && <p className="mt-0.5 text-xs leading-tight text-purple-300">{item.subtitle}</p>}
                    <p className="mt-1 text-xs leading-tight text-gray-400">{item.date}</p>
                    {item.location && <p className="text-xs leading-tight text-gray-500">{item.location}</p>}
                  </div>

                  {open && (
                    <div
                      className="absolute top-full z-20 mt-2 w-64 max-w-[80vw] rounded-lg border border-gray-800 bg-card p-4 shadow-xl"
                      onMouseEnter={() => show(item.id)}
                      onMouseLeave={hide}
                    >
                      <div className="mb-3 text-sm text-white">{item.description}</div>
                      {item.links && item.links.length > 0 && (
                        <div className="space-y-2">
                          {item.links.map((link, k) => (
                            <Link
                              key={k}
                              href={link.href}
                              target={link.external ? "_blank" : undefined}
                              rel={link.external ? "noreferrer" : undefined}
                              className="block text-sm text-purple-400 transition-colors hover:text-purple-300"
                            >
                              <ExternalLink className="mr-2 inline h-3.5 w-3.5" />
                              {link.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <p className="mt-14 text-center text-sm text-gray-400">Hover or tap a stop to see what happened there.</p>
      </div>
    </section>
  )
}
