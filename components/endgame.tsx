import Link from "next/link"
import { FileText, Github, Mail, Swords } from "lucide-react"
import ChessBoard from "@/components/chess-board"
import { RESUME_HREF } from "@/components/social-dock"
import { CHESS_COM_CHALLENGE, GAME } from "@/lib/annotated-game"

/** The site ends on purpose: the final position, what comes next, and three real moves. */
export default function Endgame() {
  return (
    <section id="endgame" className="section border-t border-gray-800">
      <div className="container-xl grid items-center gap-10 lg:grid-cols-[320px_1fr]">
        <div className="mx-auto w-full max-w-[320px]">
          <ChessBoard fen={GAME.finalFen} flipped highlight={["f1"]} className="rounded-xl overflow-hidden border border-gray-800" title="Final position: checkmate" />
          <div className="mt-2 text-center font-mono text-xs text-gray-400">36… Rxf1# · {GAME.result}</div>
        </div>
        <div>
          <div className="inline-block text-sm font-medium text-purple-400 mb-4 px-3 py-1 bg-purple-400/10 rounded-full">Endgame</div>
          <h2 className="headline">Checkmate. The next game is open.</h2>
          <p className="subheadline mb-6">
            I&apos;m looking for engineering work where agents meet production systems: multi-agent orchestration, MCP, and the unglamorous reliability
            work that turns a demo into something a team can depend on.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="mailto:swethaganta0408@gmail.com" className="button-primary inline-flex items-center gap-2">
              <Mail className="h-4 w-4" /> Email me
            </Link>
            <Link href={RESUME_HREF} target="_blank" rel="noreferrer" className="button-secondary inline-flex items-center gap-2">
              <FileText className="h-4 w-4" /> Résumé
            </Link>
            <Link href={CHESS_COM_CHALLENGE} target="_blank" rel="noreferrer" className="button-secondary inline-flex items-center gap-2">
              <Swords className="h-4 w-4" /> Challenge me on Chess.com
            </Link>
            <Link href="https://github.com/swethareddyganta" target="_blank" rel="noreferrer" className="button-secondary inline-flex items-center gap-2">
              <Github className="h-4 w-4" /> GitHub
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
