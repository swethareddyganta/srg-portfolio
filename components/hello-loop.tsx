"use client"

import { useEffect, useMemo, useState } from "react"

const greetings = [
  { word: "Hello", lang: "English", accent: "#c9a66b" },
  { word: "नमस्ते", lang: "Hindi", accent: "#d6935a" },
  { word: "Hola", lang: "Spanish", accent: "#b5753f" },
  { word: "Bonjour", lang: "French", accent: "#8a5846" },
] as const

/** Cycling multilingual "Hello" - the design-loop slot-cycle mechanic, repurposed as the site's opening statement. */
export function HelloLoop() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % greetings.length)
    }, 1900)
    return () => window.clearInterval(interval)
  }, [])

  const rows = useMemo(
    () =>
      greetings.map((greeting, index) => ({
        ...greeting,
        distance: index - activeIndex,
        isActive: index === activeIndex,
      })),
    [activeIndex],
  )

  return (
    <span
      className="relative inline-grid align-bottom overflow-hidden"
      style={{ height: "1.15em", gridTemplateAreas: '"word"' }}
    >
      {rows.map(({ word, lang, accent, distance, isActive }) => (
        <span
          key={lang}
          aria-hidden={!isActive}
          className="whitespace-nowrap"
          style={{
            gridArea: "word",
            transform: `translateY(${distance * 100}%)`,
            opacity: isActive ? 1 : 0,
            color: isActive ? accent : undefined,
            transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 450ms ease, color 450ms ease",
          }}
        >
          {word}
        </span>
      ))}
      <span className="sr-only">Hello</span>
    </span>
  )
}
