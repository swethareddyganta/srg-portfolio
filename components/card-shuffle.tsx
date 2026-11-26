"use client"

import { ArrowRight, Sparkles } from "lucide-react"
import { useEffect, useMemo, useState } from "react"

const cards = [
  {
    index: "01",
    title: "Focus",
    subtitle: "Deep work, no p…",
    tag: "Flow",
    gradient: "from-violet-700 via-indigo-600 to-fuchsia-500",
    accent: "bg-violet-400/20 text-violet-200",
  },
  {
    index: "02",
    title: "Build",
    subtitle: "Ship ideas into motion",
    tag: "Craft",
    gradient: "from-amber-400 via-yellow-300 to-orange-400",
    accent: "bg-amber-400/20 text-amber-100",
  },
  {
    index: "03",
    title: "Explore",
    subtitle: "Wander through ideas",
    tag: "Atlas",
    gradient: "from-emerald-300 via-cyan-300 to-indigo-400",
    accent: "bg-emerald-400/20 text-emerald-100",
  },
  {
    index: "04",
    title: "Shape",
    subtitle: "Tune the system",
    tag: "Refine",
    gradient: "from-emerald-500 via-green-400 to-teal-400",
    accent: "bg-emerald-500/20 text-emerald-100",
  },
  {
    index: "05",
    title: "Ship",
    subtitle: "Share it with the world",
    tag: "Launch",
    gradient: "from-amber-200 via-yellow-100 to-violet-200",
    accent: "bg-yellow-500/15 text-yellow-200",
  },
] as const

export function CardShuffle() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % cards.length)
    }, 2600)

    return () => window.clearInterval(timer)
  }, [])

  const activeCard = cards[activeIndex]

  const cardOffsets = useMemo(
    () =>
      cards.map((card, index) => {
        const rawDistance = (index - activeIndex + cards.length) % cards.length
        const distance = rawDistance > cards.length / 2 ? rawDistance - cards.length : rawDistance
        return {
          ...card,
          distance,
          isActive: distance === 0,
        }
      }),
    [activeIndex],
  )

  return (
    <section className="section border-t border-gray-800 bg-black/95">
      <div className="container-xl">
        <div className="mb-10 text-center">
          <div className="inline-block rounded-full border border-violet-500/40 bg-violet-500/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.28em] text-violet-300">
            RIFF 28
          </div>
          <h2 className="mt-4 text-3xl font-medium text-white md:text-4xl">Card shuffle</h2>
        </div>

        <div className="relative mx-auto flex h-[420px] max-w-[430px] items-center justify-center">
          <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top_left,rgba(168,85,247,0.18),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(163,230,53,0.12),transparent_36%)] blur-2xl" />

          {cardOffsets.map(({ gradient, accent, index, title, subtitle, tag, distance, isActive }) => {
            const offset = Math.abs(distance) * 28
            const translateY = isActive ? 0 : distance * 34
            const translateX = isActive ? 0 : distance * 16
            const scale = isActive ? 1 : 1 - Math.abs(distance) * 0.08
            const rotate = isActive ? -4 : distance * 4.5
            const opacity = isActive ? 1 : Math.max(0.18, 1 - Math.abs(distance) * 0.22)

            return (
              <div
                key={index}
                className="absolute left-1/2 top-1/2 h-[300px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-[28px] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-all duration-500 ease-out"
                style={{
                  transform: `translate(${translateX}px, ${translateY}px) rotate(${rotate}deg) scale(${scale})`,
                  opacity,
                  zIndex: isActive ? 20 : 10 - Math.abs(distance),
                  filter: isActive ? "saturate(1.1)" : "saturate(0.9)",
                  willChange: "transform, opacity",
                }}
              >
                <div
                  className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br ${gradient} p-5 text-white`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.22),transparent_24%),linear-gradient(135deg,rgba(255,255,255,0.10),transparent_38%,rgba(0,0,0,0.08))]" />

                  <div className="relative z-10 flex items-start justify-between">
                    <div className="text-[70px] font-light leading-none tracking-[-0.06em] text-white/80">{index}</div>
                    <div className={`rounded-full border border-white/20 ${accent} px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.22em]`}>
                      {tag}
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center justify-center opacity-30">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/25">
                      <div className="h-10 w-10 rounded-full border border-white/20" />
                      <div className="absolute h-2.5 w-2.5 rounded-full bg-white/70" />
                    </div>
                  </div>

                  <div className="relative z-10 mt-auto flex items-end justify-between gap-3">
                    <div>
                      <div className="text-[34px] font-medium leading-none tracking-[-0.05em] text-white">{title}</div>
                      <div className="mt-2 text-[12px] text-white/75">{subtitle}</div>
                    </div>

                    {isActive && (
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label={`Advance to next card`}
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-black/55 text-white shadow-[0_8px_30px_rgba(0,0,0,0.32)] ring-1 ring-white/20 transition-transform hover:scale-105"
                      >
                        <ArrowRight className="h-5 w-5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-10 flex items-center justify-center gap-2">
          {cards.map((card, index) => (
            <button
              key={card.tag}
              type="button"
              aria-label={`Go to ${card.title}`}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === activeIndex ? "w-8 bg-white" : "w-2.5 bg-white/25 hover:bg-white/45"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )

  function goNext() {
    setActiveIndex((current) => (current + 1) % cards.length)
  }
}
