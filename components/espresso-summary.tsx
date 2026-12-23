"use client"

import Link from "next/link"
import { ArrowRight, Coffee, FileText, Mail } from "lucide-react"
import { useReadingMode } from "@/components/reading-mode"
import { RESUME_HREF } from "@/components/social-dock"

/** The thirty-second version, shown in espresso mode: everything a recruiter needs on one card. */
export default function EspressoSummary() {
  const { mode, setMode } = useReadingMode()
  if (mode !== "espresso") return null
  return (
    <section id="summary" className="section border-t border-gray-800">
      <div className="container-xl">
        <div className="card p-6 md:p-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-gray-400">Espresso · the position in 30 seconds</div>
            <button type="button" onClick={() => setMode("pourover")} className="inline-flex items-center gap-2 text-sm text-purple-300 hover:text-white">
              <Coffee className="h-4 w-4" /> Read the whole game instead
            </button>
          </div>
          <h2 className="font-serif text-3xl italic text-white md:text-4xl">Full-stack and AI engineer, shipping agents into production.</h2>
          <ul className="mt-6 grid gap-3 text-sm text-gray-300 md:grid-cols-3">
            <li className="rounded-xl border border-gray-800 bg-white/5 p-4">
              <span className="block text-white">Walmart Global Tech, now.</span>
              Replaced a 3–4 month manual assessment cycle across 4,500 applications with a Java/Spring Boot + Next.js platform that does it in two minutes.
            </li>
            <li className="rounded-xl border border-gray-800 bg-white/5 p-4">
              <span className="block text-white">Agents that hold up.</span>
              Multi-agent incident root-cause analysis on Google ADK and A2A; a RAG policy-search MCP server with hybrid retrieval.
            </li>
            <li className="rounded-xl border border-gray-800 bg-white/5 p-4">
              <span className="block text-white">Two shipped MCP products.</span>
              <Link href="https://pr-council.vercel.app" target="_blank" rel="noreferrer" className="text-purple-300 hover:text-white">PR Council</Link> (multi-agent code review) and{" "}
              <Link href="https://dossier-research.vercel.app" target="_blank" rel="noreferrer" className="text-purple-300 hover:text-white">Dossier</Link> (research with claim-level citation audit).
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={RESUME_HREF} target="_blank" rel="noreferrer" className="button-primary inline-flex items-center gap-2">
              <FileText className="h-4 w-4" /> Résumé
            </Link>
            <Link href="mailto:swethaganta0408@gmail.com" className="button-secondary inline-flex items-center gap-2">
              <Mail className="h-4 w-4" /> Email
            </Link>
            <Link href="/projects" className="button-secondary inline-flex items-center gap-2">
              All projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
