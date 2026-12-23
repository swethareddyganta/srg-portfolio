import { FEN_PIECES, PIECE_SHAPES } from "@/lib/piece-shapes"
import { cn } from "@/lib/utils"

type Props = {
  fen: string
  className?: string
  /** Squares to tint (e.g. the last move's from/to), in algebraic notation. */
  highlight?: string[]
  /** Show the board from Black's side. */
  flipped?: boolean
  title?: string
}

const LIGHT = "#EEE4CE"
const DARK = "#81B64C" // chess.com green, the same as the hero name
const MARK = "rgba(255, 196, 0, 0.45)"

function squares(fen: string): (string | null)[][] {
  const rows = fen.split(" ")[0].split("/")
  return rows.map((row) => {
    const out: (string | null)[] = []
    for (const ch of row) {
      if (/\d/.test(ch)) for (let i = 0; i < Number(ch); i++) out.push(null)
      else out.push(ch)
    }
    return out
  })
}

/** A static SVG chessboard rendered from a FEN string. Pure markup: usable from server and client components. */
export default function ChessBoard({ fen, className, highlight = [], flipped = false, title }: Props) {
  const board = squares(fen)
  const files = "abcdefgh"
  const marks = new Set(highlight)
  return (
    <svg viewBox="0 0 8 8" className={cn("block w-full", className)} role="img" aria-label={title ?? "Chess position"}>
      {board.map((row, r) =>
        row.map((piece, c) => {
          const x = flipped ? 7 - c : c
          const y = flipped ? 7 - r : r
          const name = `${files[c]}${8 - r}`
          const dark = (r + c) % 2 === 1
          const kind = piece ? FEN_PIECES[piece.toLowerCase()] : undefined
          const white = piece ? piece === piece.toUpperCase() : false
          const shape = kind ? PIECE_SHAPES[kind] : undefined
          return (
            <g key={name}>
              <rect x={x} y={y} width="1" height="1" fill={dark ? DARK : LIGHT} />
              {marks.has(name) && <rect x={x} y={y} width="1" height="1" fill={MARK} />}
              {shape && (
                <g transform={`translate(${x + 0.18} ${y + 0.1}) scale(0.016)`}>
                  <path
                    d={shape.d}
                    transform={shape.transform}
                    fill={white ? "#F6ECD6" : "#2A1B12"}
                    stroke={white ? "#2A1B12" : "#F6ECD6"}
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                </g>
              )}
            </g>
          )
        }),
      )}
    </svg>
  )
}
