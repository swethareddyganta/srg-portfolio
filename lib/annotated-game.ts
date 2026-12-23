/**
 * The game that runs through the home page: one of Swetha's own rapid wins on
 * Chess.com, played as Black. Moves only (clock comments stripped); the board
 * replays it with chess.js on the client.
 */
export const GAME = {
  url: "https://www.chess.com/game/live/187023854174",
  date: "12 Nov 2026",
  white: { name: "escarosa", rating: 616 },
  black: { name: "Srg048", rating: 623 },
  result: "0–1",
  termination: "Black wins by checkmate",
  timeControl: "Rapid · 10 min",
  opening: "Nimzowitsch-Larsen Attack, Modern Variation (A01)",
  accuracy: { white: 71.9, black: 86.2 },
  plies: 72,
  finalFen: "k7/r7/5b2/8/8/1P4P1/P1P5/1K3r2 w - - 0 37",
  pgn:
    "1. e3 e5 2. b3 Nc6 3. Bb2 Nge7 4. Qh5 Rg8 5. Bxe5 g6 6. Qxh7 Nxe5 7. Bc4 d5 8. Bb5+ Bd7 9. Bxd7+ Qxd7 10. Qh3 O-O-O 11. Qxd7+ Rxd7 12. Nc3 g5 13. d4 N5c6 14. Nf3 g4 15. Nh4 f5 16. O-O-O Rh8 17. g3 Bg7 18. f3 gxf3 19. Nxf3 Na5 20. Ng5 b6 21. Nb5 c5 22. Nxa7+ Rxa7 23. Ne6 Bf6 24. dxc5 bxc5 25. Nxc5 Bg5 26. Kb1 Bxe3 27. Rhe1 Bxc5 28. Rxe7 Bxe7 29. Rxd5 Nc6 30. Rxf5 Rxh2 31. Rf4 Nd4 32. Rxd4 Bf6 33. Rc4+ Kb7 34. Rb4+ Ka8 35. Rf4 Rh1+ 36. Rf1 Rxf1# 0-1",
} as const

export const CHESS_COM_USERNAME = "Srg048"
export const CHESS_COM_PROFILE = `https://www.chess.com/member/${CHESS_COM_USERNAME}`
export const CHESS_COM_CHALLENGE = `https://www.chess.com/play/online/new?opponent=${CHESS_COM_USERNAME}`

export const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
export const OPENING_FENS = {
  e4: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
  d4: "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1",
  c4: "rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b KQkq - 0 1",
} as const
