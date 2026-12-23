import Link from "next/link"
import { GitCommitHorizontal, Trophy, Coffee } from "lucide-react"
import { getLive, timeAgo } from "@/lib/live"
import { CHESS_COM_PROFILE } from "@/lib/annotated-game"

/** Three live signals under the hero: the three C's as they stand right now. */
export default async function LiveStrip() {
  const live = await getLive()
  const game = live.lastGame
  const resultWord = game ? { win: "won", loss: "lost", draw: "drew" }[game.result] : undefined

  return (
    <section aria-label="Live now" className="container-xl -mt-2 mb-4">
      <div className="grid gap-3 rounded-2xl border border-gray-800 bg-black/30 p-3 font-mono text-xs sm:grid-cols-3">
        <Signal icon={<Trophy className="h-4 w-4 text-blue-400" />} label="chess · live">
          {live.rapid ? (
            <>
              <Link href={CHESS_COM_PROFILE} target="_blank" rel="noreferrer" className="text-white hover:underline">
                Rapid {live.rapid}
              </Link>
              {live.rapidBest ? <span className="text-gray-400"> (best {live.rapidBest})</span> : null}
              {live.blitz ? <span className="text-gray-400"> · Blitz {live.blitz}</span> : null}
              {game && resultWord ? (
                <span className="block text-gray-400">
                  last game: <span className={game.result === "win" ? "text-purple-300" : "text-white/80"}>{resultWord}</span> vs {game.opponent} ·{" "}
                  {timeAgo(game.endTime)}
                </span>
              ) : null}
            </>
          ) : (
            <span className="text-gray-400">Chess.com stats unavailable right now</span>
          )}
        </Signal>
        <Signal icon={<GitCommitHorizontal className="h-4 w-4 text-purple-400" />} label="code · latest push">
          {live.commit ? (
            <Link href={live.commit.url} target="_blank" rel="noreferrer" className="group block">
              <span className="text-white group-hover:underline">{live.commit.repo}</span>
              <span className="text-gray-400"> · {timeAgo(live.commit.at)}</span>
              <span className="block truncate text-gray-400">{live.commit.message}</span>
            </Link>
          ) : (
            <span className="text-gray-400">GitHub activity unavailable right now</span>
          )}
        </Signal>
        <Signal icon={<Coffee className="h-4 w-4 text-blue-300" />} label="coffee · status">
          <span className="text-white">Brewing.</span>
          <span className="block text-gray-400">Cups today: enough to beat the opening.</span>
        </Signal>
      </div>
    </section>
  )
}

function Signal({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-xl px-2 py-1.5">
      <div className="mt-0.5 shrink-0">{icon}</div>
      <div className="min-w-0">
        <div className="mb-0.5 text-[10px] uppercase tracking-[0.2em] text-gray-500">{label}</div>
        <div className="min-w-0 leading-relaxed">{children}</div>
      </div>
    </div>
  )
}
