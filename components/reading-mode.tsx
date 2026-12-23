"use client"

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react"
import { Coffee, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * Two ways to read the site. "Espresso" is the thirty-second version: a one-screen
 * summary and the endgame. "Pour-over" is the whole annotated game. The choice is
 * remembered per browser.
 */
export type ReadingMode = "espresso" | "pourover"

type Ctx = { mode: ReadingMode; setMode: (mode: ReadingMode) => void; ready: boolean }
const ReadingModeContext = createContext<Ctx>({ mode: "pourover", setMode: () => {}, ready: false })
const KEY = "srg-reading-mode"

export function ReadingModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ReadingMode>("pourover")
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY)
      if (saved === "espresso" || saved === "pourover") setModeState(saved)
    } catch {}
    setReady(true)
  }, [])

  const setMode = useCallback((next: ReadingMode) => {
    setModeState(next)
    try {
      localStorage.setItem(KEY, next)
    } catch {}
  }, [])

  return <ReadingModeContext.Provider value={{ mode, setMode, ready }}>{children}</ReadingModeContext.Provider>
}

export function useReadingMode() {
  return useContext(ReadingModeContext)
}

/** Renders its children only in pour-over mode. */
export function PourOverOnly({ children }: { children: ReactNode }) {
  const { mode } = useReadingMode()
  return mode === "pourover" ? <>{children}</> : null
}

/** Renders its children only in espresso mode. */
export function EspressoOnly({ children }: { children: ReactNode }) {
  const { mode } = useReadingMode()
  return mode === "espresso" ? <>{children}</> : null
}

export function ReadingModeToggle({ className }: { className?: string }) {
  const { mode, setMode } = useReadingMode()
  const espresso = mode === "espresso"
  return (
    <button
      type="button"
      onClick={() => setMode(espresso ? "pourover" : "espresso")}
      aria-pressed={espresso}
      title={espresso ? "Switch to the full story" : "Switch to the 30-second version"}
      className={cn(
        "inline-flex items-center gap-2 h-9 px-3.5 rounded-full border border-gray-800 text-xs font-medium text-white/90 hover:text-white hover:border-gray-700 transition-colors",
        className,
      )}
    >
      {espresso ? <Zap className="h-4 w-4" /> : <Coffee className="h-4 w-4" />}
      <span>{espresso ? "Espresso" : "Pour-over"}</span>
    </button>
  )
}
