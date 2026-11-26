"use client"

import { useEffect, useMemo, useState } from "react"

const stages = [
  { name: "Research", hint: "01", accent: "#a78bfa" },
  { name: "Empathize", hint: "02", accent: "#c4b5fd" },
  { name: "Define", hint: "03", accent: "#fbbf24" },
  { name: "Ideate", hint: "04", accent: "#f59e0b" },
  { name: "Sketch", hint: "05", accent: "#34d399" },
  { name: "Wireframe", hint: "06", accent: "#22d3ee" },
  { name: "Prototype", hint: "07", accent: "#60a5fa" },
  { name: "Test", hint: "08", accent: "#f472b6" },
  { name: "Iterate", hint: "09", accent: "#fb7185" },
  { name: "Refine", hint: "10", accent: "#facc15" },
  { name: "Handoff", hint: "11", accent: "#2dd4bf" },
  { name: "Launch", hint: "12", accent: "#c084fc" },
] as const

export function KineticDesignLoop() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % stages.length)
    }, 760)

    return () => window.clearInterval(interval)
  }, [])

  const stageRows = useMemo(
    () =>
      stages.map((stage, index) => {
        const distance = index - activeIndex
        return {
          ...stage,
          distance,
          opacity: index === activeIndex ? 1 : Math.max(0, 1 - Math.abs(distance) * 0.28),
          translateY: distance * 54,
          scale: index === activeIndex ? 1 : 1 - Math.abs(distance) * 0.08,
          isActive: index === activeIndex,
        }
      }),
    [activeIndex],
  )

  return (
    <section className="section border-t border-gray-800 bg-black/95">
      <div className="container-xl">
        <div className="text-center">
          <div className="mb-3 text-[10px] font-medium uppercase tracking-[0.32em] text-gray-400">Design loop</div>
          <div className="mx-auto inline-block bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-[clamp(2.2rem,5vw,4rem)] font-black uppercase tracking-[-0.08em] text-transparent">
            Think.Design.Repeat.
          </div>
        </div>

        <div className="relative mx-auto mt-8 h-[450px] max-w-[480px] overflow-hidden rounded-[2rem] border border-white/5 bg-[#0b0b0d]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.06),transparent_58%)] opacity-60" />
          <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.1)_0.7px,transparent_0.7px)] [background-size:16px_16px]" />

          <div className="absolute inset-0 px-10 pt-20 pb-16">
            {stageRows.map(({ name, hint, accent, distance, opacity, translateY, scale, isActive }) => {
              const textColor = isActive ? "text-white" : "text-slate-500"

              return (
                <div
                  key={name}
                  className={`kinetic-stage absolute left-0 right-0 flex items-center gap-4 ${textColor}`}
                  style={{
                    opacity,
                    transform: `translateY(${translateY}px) scale(${scale})`,
                    transition: "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 520ms ease",
                    filter: isActive ? "brightness(1.2)" : "brightness(0.7)",
                  }}
                >
                  <div className="relative flex h-8 w-8 flex-shrink-0 items-center justify-center">
                    {isActive && (
                      <div
                        className="absolute inset-0 rounded-full border border-white/10"
                        style={{
                          background: `radial-gradient(circle, ${accent} 0%, rgba(255,255,255,0.1) 50%, transparent 72%)`,
                          boxShadow: `0 0 20px ${accent}66`,
                        }}
                      />
                    )}
                    <span
                      className="relative text-[10px] font-medium uppercase tracking-[0.22em]"
                      style={{ color: isActive ? accent : "rgba(148,163,184,0.6)" }}
                    >
                      {hint}
                    </span>
                  </div>

                  <div className="relative flex-1 overflow-hidden">
                    <div
                      className={`kinetic-word relative inline-block text-[clamp(2.2rem,5vw,4rem)] font-black leading-none tracking-[-0.08em] ${
                        isActive ? "text-white" : "text-slate-500"
                      }`}
                    >
                      <span
                        className="absolute inset-0 -left-4 rounded-md bg-gradient-to-r from-transparent via-white/18 to-transparent opacity-0"
                        style={{
                          transform: isActive ? "translateX(0)" : "translateX(-100%)",
                          transition: "transform 500ms ease-out, opacity 400ms ease",
                          opacity: isActive ? 1 : 0,
                          mixBlendMode: "screen",
                          background: "linear-gradient(110deg, transparent 0%, rgba(255,255,255,0.28) 35%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0.12) 60%, transparent 100%)",
                        }}
                      />
                      {name}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
