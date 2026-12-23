"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import Link from "next/link"
import { Briefcase, Code, ExternalLink, GraduationCap, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { useGame } from "@/components/game-context"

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

type Point = { x: number; y: number }

/**
 * The professional roadmap as one winding road: stops alternate between the
 * crest and the trough of a wave that sweeps left to right and ends in an
 * arrow pointing onward. Labels sit above crest stops and below trough stops.
 * On narrow screens the same wave runs top to bottom with stops alternating
 * left and right. Geometry is computed from the board width, so the road is
 * exact at every size.
 */
export default function InteractiveRoadmap({ items }: { items: RoadmapItem[] }) {
  const boardRef = useRef<HTMLDivElement | null>(null)
  const [width, setWidth] = useState(0)
  const [active, setActive] = useState<string | null>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const game = useGame() // the board above follows whichever stop is hovered

  useLayoutEffect(() => {
    const board = boardRef.current
    if (!board) return
    const update = () => setWidth(board.clientWidth)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(board)
    return () => observer.disconnect()
  }, [])

  useEffect(() => () => {
    if (hideTimer.current) clearTimeout(hideTimer.current)
  }, [])

  const show = (id: string) => {
    if (hideTimer.current) clearTimeout(hideTimer.current)
    setActive(id)
  }
  const hide = () => {
    hideTimer.current = setTimeout(() => setActive(null), 250)
  }

  // ---- geometry -----------------------------------------------------------
  const n = items.length
  const horizontal = width >= 900
  const points: Point[] = []
  let height = 0
  let road = ""
  let tail = ""
  let head: Point[] = []
  let crest = new Set<number>()

  const fmt = (p: Point) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`
  const arrowHead = (from: Point, to: Point) => {
    const vx = to.x - from.x
    const vy = to.y - from.y
    const len = Math.hypot(vx, vy) || 1
    const ux = vx / len
    const uy = vy / len
    const tip = { x: to.x + ux * 20, y: to.y + uy * 20 }
    return [tip, { x: to.x - ux * 2 - uy * 15, y: to.y - uy * 2 + ux * 15 }, { x: to.x - ux * 2 + uy * 15, y: to.y - uy * 2 - ux * 15 }]
  }

  if (width > 0 && n > 1) {
    if (horizontal) {
      // A gentle meander: uneven spacing, stops at varied heights between the two lines
      // (levels alternate low/high so every stop is still a soft crest or trough), and
      // low amplitude so the bends stay rounded rather than pointed.
      const padX = 70
      const arrowRoom = 96
      const weights = [1, 0.82, 1.22, 0.9, 1.12, 0.8, 1.18, 0.95, 1.05, 0.88]
      const levels = [0.92, 0.08, 0.7, 0, 1, 0.22, 0.62, 0.05, 0.85, 0.15] // 0 = top line, 1 = bottom line
      const start = n % 2 === 1 ? 1 : 0 // keeps the last stop high so the arrow climbs
      const usable = width - 2 * padX - arrowRoom
      let total = 0
      for (let i = 0; i < n - 1; i++) total += weights[i % weights.length]
      const top = 120
      const amp = 130
      let x = padX
      for (let i = 0; i < n; i++) {
        if (i > 0) x += (usable * weights[(i - 1) % weights.length]) / total
        const level = levels[(i + start) % levels.length]
        if (level < 0.5) crest.add(i)
        points.push({ x, y: top + amp * level })
      }
      height = top + amp + 125
      road = `M ${fmt(points[0])}`
      for (let i = 1; i < n; i++) {
        const a = points[i - 1]
        const b = points[i]
        const h = (b.x - a.x) * 0.5
        road += ` C ${(a.x + h).toFixed(1)} ${a.y.toFixed(1)}, ${(b.x - h).toFixed(1)} ${b.y.toFixed(1)}, ${fmt(b)}`
      }
      const last = points[n - 1]
      const c2 = { x: last.x + 52, y: last.y - 34 }
      const end = { x: last.x + 76, y: last.y - 62 }
      tail = `M ${fmt(last)} C ${last.x + 40} ${last.y}, ${fmt(c2)}, ${fmt(end)}`
      head = arrowHead(c2, end)
    } else {
      // Same meander turned vertical: stops alternate sides at slightly varied x, uneven gaps.
      const xs = [0.3, 0.72, 0.26, 0.7, 0.33, 0.75, 0.28, 0.7, 0.31, 0.73]
      const gaps = [1, 0.9, 1.1, 0.95, 1.05, 0.9, 1, 1.08, 0.92, 1.04]
      const pitch = 178
      const top = 48
      let y = top
      for (let i = 0; i < n; i++) {
        if (i > 0) y += pitch * gaps[(i - 1) % gaps.length]
        points.push({ x: width * xs[i % xs.length], y })
      }
      height = y + 170
      road = `M ${fmt(points[0])}`
      for (let i = 1; i < n; i++) {
        const a = points[i - 1]
        const b = points[i]
        const reach = (b.x - a.x) * 0.55
        road += ` C ${(a.x + reach).toFixed(1)} ${a.y.toFixed(1)}, ${(b.x - reach).toFixed(1)} ${b.y.toFixed(1)}, ${fmt(b)}`
      }
      const last = points[n - 1]
      const dir = last.x < width / 2 ? 1 : -1
      const c2 = { x: last.x + dir * 26, y: last.y + 70 }
      const end = { x: last.x + dir * 40, y: last.y + 104 }
      tail = `M ${fmt(last)} C ${last.x} ${last.y + 44}, ${fmt(c2)}, ${fmt(end)}`
      head = arrowHead(c2, end)
    }
  }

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

        <div className="text-center mb-8 text-sm text-gray-400">
          <span className="inline-flex items-center gap-2 mr-5"><span className="w-3 h-3 rounded-full bg-blue-500" />Education</span>
          <span className="inline-flex items-center gap-2 mr-5"><span className="w-3 h-3 rounded-full bg-orange-500" />Internship</span>
          <span className="inline-flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-purple-500" />Experience</span>
        </div>

        <div ref={boardRef} className="relative" style={{ height: height || 420 }}>
          {width > 0 && (
            <svg aria-hidden className="pointer-events-none absolute inset-0 z-0" width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
              <path d={`${road} ${tail}`} fill="none" className="stroke-gray-800" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
              <path d={`${road} ${tail}`} fill="none" className="stroke-gray-700/70" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
              {/* Centre line stays cream in both themes (the ink flips to espresso on latte) */}
              <path d={road} fill="none" className="stroke-gray-100/75 path-anim" strokeWidth="2" strokeLinecap="round" />
              {head.length === 3 && (
                <polygon points={head.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")} className="fill-gray-800 stroke-gray-800" strokeWidth="6" strokeLinejoin="round" />
              )}
            </svg>
          )}

          {points.map((p, i) => {
            const item = items[i]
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
            const labelAbove = horizontal && crest.has(i)
            const onLeft = !horizontal && p.x < width / 2
            return (
              <div
                key={item.id}
                className="absolute z-10 h-16 w-16 -translate-x-1/2 -translate-y-1/2 md:h-20 md:w-20"
                style={{ left: p.x, top: p.y }}
              >
                {/* Stop: solid page-colour disc so the road does not show through, tinted ring on top */}
                <div
                  className="h-full w-full rounded-full bg-black"
                  onMouseEnter={() => {
                    show(item.id)
                    game.setChapter(i)
                  }}
                  onMouseLeave={hide}
                  onClick={() => {
                    setActive(active === item.id ? null : item.id)
                    game.setChapter(i)
                  }}
                >
                  <div
                    className={cn(
                      "relative flex h-full w-full cursor-pointer items-center justify-center rounded-full border-2 transition-all duration-300 hover:scale-[1.04] hover:shadow-lg hover:shadow-purple-500/30",
                      tint,
                    )}
                  >
                    {item.status === "cancelled" ? <X className="h-7 w-7 text-red-500" /> : <Icon className="h-7 w-7 md:h-8 md:w-8 text-white" />}
                    {item.isCurrent && <span className="absolute -top-1.5 -right-1.5 h-3.5 w-3.5 rounded-full bg-green-500 animate-pulse" />}
                  </div>
                </div>

                <div
                  className={cn(
                    "absolute left-1/2 w-36 -translate-x-1/2 px-1 text-center md:w-44",
                    labelAbove ? "bottom-[calc(100%+10px)]" : "top-[calc(100%+10px)]",
                  )}
                >
                  <h4 className="text-sm font-medium leading-tight text-white">{item.title}</h4>
                  {item.subtitle && <p className="mt-0.5 text-xs leading-tight text-purple-300">{item.subtitle}</p>}
                  <p className="mt-1 text-xs leading-tight text-gray-400">{item.date}</p>
                  {item.location && <p className="text-xs leading-tight text-gray-500">{item.location}</p>}
                </div>

                {open && (
                  <div
                    className={cn(
                      "absolute z-20 w-64 max-w-[80vw] rounded-lg border border-gray-800 bg-card p-4 shadow-xl",
                      horizontal
                        ? cn("left-1/2 -translate-x-1/2", labelAbove ? "top-[calc(100%+10px)]" : "bottom-[calc(100%+10px)]")
                        : cn("top-0", onLeft ? "left-[calc(100%+12px)]" : "right-[calc(100%+12px)]"),
                    )}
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

        <p className="mt-10 text-center text-sm text-gray-400">Hover or tap a stop to see what happened there.</p>
      </div>
    </section>
  )
}
