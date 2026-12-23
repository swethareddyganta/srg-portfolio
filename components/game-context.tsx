"use client"

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react"

/**
 * Shared state for the annotated game: which chapter (milestone) is active and
 * whether a play-through was requested (e.g. from the opening move 1.c4). The
 * roadmap stops and the board both read and write it.
 */
type Ctx = {
  chapter: number
  setChapter: (index: number) => void
  autoplayRequest: number
  requestAutoplay: () => void
}

const GameContext = createContext<Ctx>({ chapter: 0, setChapter: () => {}, autoplayRequest: 0, requestAutoplay: () => {} })

export function GameProvider({ children }: { children: ReactNode }) {
  const [chapter, setChapter] = useState(0)
  const [autoplayRequest, setAutoplayRequest] = useState(0)
  const requestAutoplay = useCallback(() => setAutoplayRequest((n) => n + 1), [])
  const value = useMemo(() => ({ chapter, setChapter, autoplayRequest, requestAutoplay }), [chapter, autoplayRequest, requestAutoplay])
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame() {
  return useContext(GameContext)
}
