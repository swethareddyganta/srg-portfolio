import "server-only"

/**
 * Live signals for the player card: Chess.com ratings and last game, and the
 * latest public GitHub push. Fetched on the server with a 30-minute revalidation
 * so the public APIs see a handful of requests a day, never one per visitor.
 * Every lookup degrades to "unknown" rather than failing the page.
 */

const UA = "srg-portfolio (https://www.swethareddyganta.com)"
const CHESS = "https://api.chess.com/pub/player/srg048"
const REVALIDATE = 1800

export type LastGame = {
  result: "win" | "loss" | "draw"
  opponent: string
  timeClass: string
  url: string
  endTime: number
  color: "white" | "black"
}

export type LatestCommit = { repo: string; message: string; at: string; url: string }

export type Live = {
  rapid?: number
  rapidBest?: number
  blitz?: number
  tacticsBest?: number
  lastGame?: LastGame
  commit?: LatestCommit
}

async function getJson<T>(url: string, headers: Record<string, string> = {}): Promise<T | undefined> {
  try {
    const res = await fetch(url, { headers: { "User-Agent": UA, ...headers }, next: { revalidate: REVALIDATE } })
    if (!res.ok) return undefined
    return (await res.json()) as T
  } catch {
    return undefined
  }
}

const DRAWS = new Set(["agreed", "repetition", "stalemate", "insufficient", "50move", "timevsinsufficient"])

export async function getLive(): Promise<Live> {
  const live: Live = {}

  type Stats = {
    chess_rapid?: { last?: { rating: number }; best?: { rating: number } }
    chess_blitz?: { last?: { rating: number } }
    tactics?: { highest?: { rating: number } }
  }
  const stats = await getJson<Stats>(`${CHESS}/stats`)
  if (stats) {
    live.rapid = stats.chess_rapid?.last?.rating
    live.rapidBest = stats.chess_rapid?.best?.rating
    live.blitz = stats.chess_blitz?.last?.rating
    live.tacticsBest = stats.tactics?.highest?.rating
  }

  type Side = { username: string; result: string }
  type Game = { url: string; end_time: number; time_class: string; white: Side; black: Side }
  const archives = await getJson<{ archives: string[] }>(`${CHESS}/games/archives`)
  const latestArchive = archives?.archives?.at(-1)
  const month = latestArchive ? await getJson<{ games: Game[] }>(latestArchive) : undefined
  const game = month?.games?.at(-1)
  if (game) {
    const color: "white" | "black" = game.white.username.toLowerCase() === "srg048" ? "white" : "black"
    const me = game[color]
    const them = game[color === "white" ? "black" : "white"]
    live.lastGame = {
      result: me.result === "win" ? "win" : DRAWS.has(me.result) ? "draw" : "loss",
      opponent: them.username,
      timeClass: game.time_class,
      url: game.url,
      endTime: game.end_time,
      color,
    }
  }

  // The public events feed lists pushes with the head sha but (since 2025) without the commit
  // list, so the message comes from one extra lookup of that commit.
  type Event = {
    type: string
    created_at: string
    repo: { name: string }
    payload?: { head?: string; ref?: string; commits?: Array<{ sha: string; message: string }> }
  }
  const gh = { Accept: "application/vnd.github+json" }
  const events = await getJson<Event[]>("https://api.github.com/users/swethareddyganta/events/public?per_page=30", gh)
  const push = events?.find((e) => e.type === "PushEvent")
  if (push) {
    const sha = push.payload?.head ?? push.payload?.commits?.at(-1)?.sha
    let message = push.payload?.commits?.at(-1)?.message
    if (sha && !message) {
      const detail = await getJson<{ commit?: { message?: string } }>(`https://api.github.com/repos/${push.repo.name}/commits/${sha}`, gh)
      message = detail?.commit?.message
    }
    const branch = push.payload?.ref?.replace(/^refs\/heads\//, "")
    live.commit = {
      repo: push.repo.name.replace(/^swethareddyganta\//, ""),
      message: (message?.split("\n")[0] ?? (branch ? `pushed to ${branch}` : "pushed")).slice(0, 90),
      at: push.created_at,
      url: sha ? `https://github.com/${push.repo.name}/commit/${sha}` : `https://github.com/${push.repo.name}`,
    }
  }

  return live
}

export function timeAgo(iso: string | number): string {
  const then = typeof iso === "number" ? iso * 1000 : Date.parse(iso)
  const minutes = Math.max(1, Math.round((Date.now() - then) / 60000))
  if (minutes < 60) return `${minutes} min ago`
  const hours = Math.round(minutes / 60)
  if (hours < 48) return `${hours} h ago`
  const days = Math.round(hours / 24)
  if (days < 30) return `${days} d ago`
  return `${Math.round(days / 30)} mo ago`
}
