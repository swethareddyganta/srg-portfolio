"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import {
  Award,
  BookOpen,
  Coffee,
  Crown,
  FileText,
  Flag,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Milk,
  Play,
  Swords,
  Zap,
} from "lucide-react"
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@/components/ui/command"
import { RESUME_HREF } from "@/components/social-dock"
import { useReadingMode } from "@/components/reading-mode"
import { useGame } from "@/components/game-context"
import { CHESS_COM_CHALLENGE, CHESS_COM_PROFILE } from "@/lib/annotated-game"

export const PALETTE_EVENT = "srg:palette"

/** ⌘K / Ctrl+K: every move on the site from the keyboard. */
export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const { mode, setMode } = useReadingMode()
  const { requestAutoplay, setChapter } = useGame()

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener("keydown", onKey)
    window.addEventListener(PALETTE_EVENT, onOpen)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener(PALETTE_EVENT, onOpen)
    }
  }, [])

  const run = (fn: () => void) => () => {
    setOpen(false)
    fn()
  }

  const goTo = (id: string) => {
    const scroll = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
    }
    if (window.location.pathname === "/") scroll()
    else {
      router.push(`/#${id}`)
      window.setTimeout(scroll, 400)
    }
  }

  const openExternal = (href: string) => window.open(href, "_blank", "noopener,noreferrer")

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Type a move…  (sections, actions, links)" />
      <CommandList>
        <CommandEmpty>No such move.</CommandEmpty>
        <CommandGroup heading="Moves on this page">
          <CommandItem onSelect={run(() => goTo("top"))}><Flag /> Opening <CommandShortcut>hero</CommandShortcut></CommandItem>
          <CommandItem onSelect={run(() => { setMode("pourover"); goTo("game") })}><Crown /> The game <CommandShortcut>career</CommandShortcut></CommandItem>
          <CommandItem onSelect={run(() => { setMode("pourover"); goTo("studies") })}><BookOpen /> Studies <CommandShortcut>projects</CommandShortcut></CommandItem>
          <CommandItem onSelect={run(() => { setMode("pourover"); goTo("repertoire") })}><Swords /> Repertoire <CommandShortcut>skills</CommandShortcut></CommandItem>
          <CommandItem onSelect={run(() => goTo("endgame"))}><Award /> Endgame <CommandShortcut>contact</CommandShortcut></CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem onSelect={run(() => { setMode("pourover"); setChapter(0); requestAutoplay(); goTo("game") })}><Play /> Play the game through</CommandItem>
          <CommandItem onSelect={run(() => setMode(mode === "espresso" ? "pourover" : "espresso"))}>
            {mode === "espresso" ? <Coffee /> : <Zap />} {mode === "espresso" ? "Switch to pour-over (full story)" : "Switch to espresso (30 seconds)"}
          </CommandItem>
          <CommandItem onSelect={run(() => setTheme(resolvedTheme === "latte" ? "roast" : "latte"))}>
            {resolvedTheme === "latte" ? <Coffee /> : <Milk />} {resolvedTheme === "latte" ? "Dark roast theme" : "Light latte theme"}
          </CommandItem>
          <CommandItem onSelect={run(() => { navigator.clipboard?.writeText("swethaganta0408@gmail.com") })}><Mail /> Copy email address</CommandItem>
          <CommandItem onSelect={run(() => openExternal(RESUME_HREF))}><FileText /> Open résumé</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Elsewhere">
          <CommandItem onSelect={run(() => openExternal("https://github.com/swethareddyganta"))}><Github /> GitHub</CommandItem>
          <CommandItem onSelect={run(() => openExternal("https://www.linkedin.com/in/swetha-reddy-ganta"))}><Linkedin /> LinkedIn</CommandItem>
          <CommandItem onSelect={run(() => openExternal(CHESS_COM_PROFILE))}><Crown /> Chess.com profile</CommandItem>
          <CommandItem onSelect={run(() => openExternal(CHESS_COM_CHALLENGE))}><Swords /> Challenge me to a game</CommandItem>
          <CommandItem onSelect={run(() => openExternal("https://scholar.google.com/citations?user=46_UcSkAAAAJ&hl=en"))}><GraduationCap /> Google Scholar</CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}

export function PaletteButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(PALETTE_EVENT))}
      className={className}
      aria-label="Open the command palette"
      title="Command palette (⌘K)"
    >
      <span className="font-mono text-xs">⌘K</span>
    </button>
  )
}
