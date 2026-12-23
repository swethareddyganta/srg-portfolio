/** Solid chess-piece silhouettes in a 40x50 box, shared by the board and the backdrop. */
export type PieceKind = "pawn" | "rook" | "knight" | "bishop" | "queen" | "king"

export const PIECE_SHAPES: Record<PieceKind, { d: string; transform?: string }> = {
  pawn: { d: "M20 5a6 6 0 1 1 0 12a6 6 0 1 1 0-12zM14 19h12l-2 5h-8zM16 25h8l3 14H13zM10 41h20l2 6H8z" },
  rook: { d: "M9 6h6v5h4V6h2v5h4V6h6v9l-3 2v16l3 2v7H9v-7l3-2V17l-3-2z" },
  bishop: { d: "M20 3a3 3 0 1 1 0 6a3 3 0 1 1 0-6zM20 10c7 4 9 12 5 20H15c-4-8-2-16 5-20zM13 31h14l2 5H11zM9 38h22l3 7H6z" },
  knight: {
    d: "M30 114C30 104 30 92 30 84C24 84 16 84 12 80C6 74 8 62 14 54C20 46 26 40 34 34C36 28 38 22 42 18C46 22 47 26 48 30C64 34 80 46 80 68C80 86 76 100 72 114ZM20 118q30-8 60 0l4 12q-34 8-68 0z",
    transform: "translate(4 -1.5) scale(0.36)",
  },
  queen: { d: "M20 2a3 3 0 1 1 0 6a3 3 0 1 1 0-6zM11 12l-4 16h26l-4-16l-4 8l-5-10l-5 10zM10 29h20l2 5H8zM12 35h16l4 11H8z" },
  king: { d: "M18 2h4v4h4v4h-4v4h-4v-4h-4V6h4zM13 15h14l2 10H11zM12 26h16l3 11H9zM10 38h20l3 9H7z" },
}

export const FEN_PIECES: Record<string, PieceKind> = { p: "pawn", r: "rook", n: "knight", b: "bishop", q: "queen", k: "king" }
