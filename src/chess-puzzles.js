// 12 verified Mate-in-1 tactical positions with pure move/checkmate validation and Staunton SVGs.

export const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];

export const CHESS_PUZZLES = [
  {
    id: "back-rank-white",
    title: "Back-Rank Corridor",
    motif: "Back-rank mate",
    turn: "w",
    fen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1",
    from: "d1",
    to: "d8",
    san: "Rd8#",
    hint: "Use the open d-file to trap the king behind its own pawns.",
  },
  {
    id: "opera-finale",
    title: "Morphy's Opera Finale",
    motif: "Bishop-supported rook mate",
    turn: "w",
    fen: "1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4",
    from: "d1",
    to: "d8",
    san: "Rd8#",
    hint: "The dark-squared bishop on g5 already guards the landing square.",
  },
  {
    id: "arabian-mate",
    title: "Arabian Corner",
    motif: "Rook and knight coordination",
    turn: "w",
    fen: "7k/R7/5N2/8/8/8/8/6K1",
    from: "a7",
    to: "h7",
    san: "Rh7#",
    hint: "The knight on f6 defends h7 and cuts off the g8 escape square.",
  },
  {
    id: "smothered-mate",
    title: "Philidor's Smothered Mate",
    motif: "Smothered knight mate",
    turn: "w",
    fen: "6rk/6pp/8/4N3/8/8/8/6K1",
    from: "e5",
    to: "f7",
    san: "Nf7#",
    hint: "The black king is completely boxed in by its own rook and pawns.",
  },
  {
    id: "anastasia-mate",
    title: "Anastasia's Mate",
    motif: "Knight cages king on the edge",
    turn: "w",
    fen: "6r1/4N1pk/8/8/8/4R3/8/6K1",
    from: "e3",
    to: "h3",
    san: "Rh3#",
    hint: "Slide the rook to the h-file while the knight covers g8 and g6.",
  },
  {
    id: "bodens-mate",
    title: "Boden's Criss-Cross",
    motif: "Twin bishop diagonal mate",
    turn: "w",
    fen: "2kr4/p2p4/8/8/5B2/8/4B3/6K1",
    from: "e2",
    to: "a6",
    san: "Ba6#",
    hint: "Swing the light-squared bishop along the outer diagonal.",
  },
  {
    id: "epaulette-mate",
    title: "Epaulette Mate",
    motif: "Rooks block king flanks",
    turn: "w",
    fen: "3rkr2/8/8/8/8/1Q6/8/6K1",
    from: "b3",
    to: "e6",
    san: "Qe6#",
    hint: "Both black rooks block their own king's lateral escapes.",
  },
  {
    id: "scholars-mate",
    title: "Scholar's Strike",
    motif: "Queen and bishop attack f7",
    turn: "w",
    fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR",
    from: "h5",
    to: "f7",
    san: "Qxf7#",
    hint: "Target the weakest square around the uncastled black king.",
  },
  {
    id: "damiano-mate",
    title: "Damiano's Mate",
    motif: "Pawn-supported queen mate",
    turn: "w",
    fen: "5r1k/7p/6P1/8/8/7Q/8/6K1",
    from: "h3",
    to: "h7",
    san: "Qxh7#",
    hint: "Your g6 pawn defends the decisive check on the h-file.",
  },
  {
    id: "battery-mate",
    title: "Long-Diagonal Battery",
    motif: "Bishop and queen battery",
    turn: "w",
    fen: "r5k1/5ppp/8/8/8/6Q1/1B6/6K1",
    from: "g3",
    to: "g7",
    san: "Qxg7#",
    hint: "Follow the diagonal laser drawn by your bishop on b2.",
  },
  {
    id: "fools-mate",
    title: "Fool's Mate",
    motif: "Exposed e1-h4 diagonal",
    turn: "b",
    fen: "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR",
    from: "d8",
    to: "h4",
    san: "Qh4#",
    hint: "Punish the weakened kingside diagonal with the queen.",
  },
  {
    id: "back-rank-black",
    title: "Shadow Back Rank",
    motif: "Black rook corridor mate",
    turn: "b",
    fen: "3r2k1/5ppp/8/8/8/8/5PPP/6K1",
    from: "d8",
    to: "d1",
    san: "Rd1#",
    hint: "Drive the rook down the d-file to mate on the first rank.",
  },
];

export function squareToCoords(sq) {
  if (typeof sq !== "string" || sq.length !== 2) return null;
  const file = FILES.indexOf(sq[0].toLowerCase());
  const rankNum = Number(sq[1]);
  if (file < 0 || !Number.isInteger(rankNum) || rankNum < 1 || rankNum > 8) {
    return null;
  }
  return { row: 8 - rankNum, col: file };
}

export function coordsToSquare(row, col) {
  if (row < 0 || row > 7 || col < 0 || col > 7) return null;
  return `${FILES[col]}${8 - row}`;
}

export function parseFenBoard(fenPlacement) {
  const rows = String(fenPlacement || "").trim().split(" ")[0].split("/");
  if (rows.length !== 8) {
    throw new Error(`Invalid FEN placement: ${fenPlacement}`);
  }
  const board = [];
  for (let r = 0; r < 8; r += 1) {
    const rank = [];
    for (const ch of rows[r]) {
      if (ch >= "1" && ch <= "8") {
        const count = Number(ch);
        for (let i = 0; i < count; i += 1) {
          rank.push(null);
        }
      } else if (/^[prnbqkPRNBQK]$/.test(ch)) {
        rank.push(ch);
      } else {
        throw new Error(`Invalid FEN char '${ch}' in ${fenPlacement}`);
      }
    }
    if (rank.length !== 8) {
      throw new Error(`Invalid FEN rank length (${rank.length}) in ${fenPlacement}`);
    }
    board.push(rank);
  }
  return board;
}

export function pieceColor(piece) {
  if (!piece) return null;
  return piece === piece.toUpperCase() ? "w" : "b";
}

function isClearRay(board, fromRow, fromCol, toRow, toCol) {
  const stepR = Math.sign(toRow - fromRow);
  const stepC = Math.sign(toCol - fromCol);
  let r = fromRow + stepR;
  let c = fromCol + stepC;
  while (r !== toRow || c !== toCol) {
    if (board[r][c] !== null) return false;
    r += stepR;
    c += stepC;
  }
  return true;
}

export function isPseudoLegalMove(board, fromRow, fromCol, toRow, toCol, turn, attackOnly = false) {
  if (fromRow === toRow && fromCol === toCol) return false;
  if (toRow < 0 || toRow > 7 || toCol < 0 || toCol > 7) return false;
  const piece = board[fromRow][fromCol];
  if (!piece || pieceColor(piece) !== turn) return false;
  const target = board[toRow][toCol];
  if (!attackOnly && target && pieceColor(target) === turn) return false;

  const dr = toRow - fromRow;
  const dc = toCol - fromCol;
  const adr = Math.abs(dr);
  const adc = Math.abs(dc);
  const kind = piece.toLowerCase();

  if (kind === "p") {
    const dir = turn === "w" ? -1 : 1;
    const startRow = turn === "w" ? 6 : 1;
    if (attackOnly) {
      return dr === dir && adc === 1;
    }
    if (dc === 0 && dr === dir && !target) return true;
    if (dc === 0 && dr === 2 * dir && fromRow === startRow && !target && !board[fromRow + dir][fromCol]) {
      return true;
    }
    if (adc === 1 && dr === dir && target && pieceColor(target) !== turn) return true;
    return false;
  }
  if (kind === "n") {
    return (adr === 2 && adc === 1) || (adr === 1 && adc === 2);
  }
  if (kind === "b") {
    return adr === adc && isClearRay(board, fromRow, fromCol, toRow, toCol);
  }
  if (kind === "r") {
    return (dr === 0 || dc === 0) && isClearRay(board, fromRow, fromCol, toRow, toCol);
  }
  if (kind === "q") {
    return (dr === 0 || dc === 0 || adr === adc) && isClearRay(board, fromRow, fromCol, toRow, toCol);
  }
  if (kind === "k") {
    return adr <= 1 && adc <= 1;
  }
  return false;
}

export function cloneBoard(board) {
  return board.map((row) => row.slice());
}

export function applyBoardMove(board, fromRow, fromCol, toRow, toCol) {
  const next = cloneBoard(board);
  next[toRow][toCol] = next[fromRow][fromCol];
  next[fromRow][fromCol] = null;
  return next;
}

export function findKing(board, color) {
  const target = color === "w" ? "K" : "k";
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      if (board[r][c] === target) return { row: r, col: c };
    }
  }
  return null;
}

export function isSquareAttacked(board, targetRow, targetCol, byColor) {
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      const piece = board[r][c];
      if (!piece || pieceColor(piece) !== byColor) continue;
      if (isPseudoLegalMove(board, r, c, targetRow, targetCol, byColor, true)) {
        return true;
      }
    }
  }
  return false;
}

export function isInCheck(board, color) {
  const king = findKing(board, color);
  if (!king) return false;
  const enemy = color === "w" ? "b" : "w";
  return isSquareAttacked(board, king.row, king.col, enemy);
}

export function hasAnyLegalMove(board, color) {
  for (let fr = 0; fr < 8; fr += 1) {
    for (let fc = 0; fc < 8; fc += 1) {
      const piece = board[fr][fc];
      if (!piece || pieceColor(piece) !== color) continue;
      for (let tr = 0; tr < 8; tr += 1) {
        for (let tc = 0; tc < 8; tc += 1) {
          if (!isPseudoLegalMove(board, fr, fc, tr, tc, color, false)) continue;
          const after = applyBoardMove(board, fr, fc, tr, tc);
          if (!isInCheck(after, color)) {
            return true;
          }
        }
      }
    }
  }
  return false;
}

export function isCheckmate(board, victimColor) {
  return isInCheck(board, victimColor) && !hasAnyLegalMove(board, victimColor);
}

export function evaluatePuzzleMove(puzzle, fromSq, toSq) {
  const from = squareToCoords(fromSq);
  const to = squareToCoords(toSq);
  if (!from || !to) {
    return { valid: false, solved: false, reason: "Select a valid piece and target square." };
  }
  const board = parseFenBoard(puzzle.fen);
  const piece = board[from.row][from.col];
  if (!piece || pieceColor(piece) !== puzzle.turn) {
    return {
      valid: false,
      solved: false,
      reason: `Move a ${puzzle.turn === "w" ? "White" : "Black"} piece.`,
    };
  }
  if (!isPseudoLegalMove(board, from.row, from.col, to.row, to.col, puzzle.turn, false)) {
    return { valid: false, solved: false, reason: "That piece cannot move there." };
  }
  const after = applyBoardMove(board, from.row, from.col, to.row, to.col);
  if (isInCheck(after, puzzle.turn)) {
    return { valid: false, solved: false, reason: "That move leaves your own king in check." };
  }
  const enemy = puzzle.turn === "w" ? "b" : "w";
  if (isCheckmate(after, enemy)) {
    const matchedSan = fromSq === puzzle.from && toSq === puzzle.to ? puzzle.san : `${fromSq}-${toSq}#`;
    return {
      valid: true,
      solved: true,
      san: matchedSan,
      toSq,
      reason: `Checkmate! ${matchedSan}`,
    };
  }
  return {
    valid: true,
    solved: false,
    reason: isInCheck(after, enemy)
      ? "Check, but the king can still escape. Try again."
      : "Not mate in one. Try another move.",
  };
}

// High-contrast crisp inline SVG Staunton silhouettes (legible on both dark & light squares).
const PIECE_PATHS = {
  k: '<path d="M22.5 11.63V6M20 8h5" fill="none" stroke-width="2" stroke-linecap="round"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M12.5 37c5.5 3.5 14.5 3.5 20 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-2.5-7.5-12-10.5-16-4-3 6 6 10.5 6 10.5v7z"/><path d="M12.5 30c5.5-3 14.5-3 20 0M12.5 33.5c5.5-3 14.5-3 20 0M12.5 37c5.5-3 14.5-3 20 0" fill="none" stroke-width="1.5"/>',
  q: '<circle cx="6" cy="12" r="2.2"/><circle cx="14" cy="9" r="2.2"/><circle cx="22.5" cy="8" r="2.2"/><circle cx="31" cy="9" r="2.2"/><circle cx="39" cy="12" r="2.2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/>',
  r: '<path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM14 29.5v-13h17v13H14zM14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11zM12 32l2-2.5h17l2 2.5H12z"/>',
  b: '<path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/><path d="M17.5 26h10M15 30h15M22.5 15.5v5M20 18h5" fill="none" stroke-width="1.6" stroke-linecap="round"/>',
  n: '<path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/>',
  p: '<path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z"/>',
};

export function renderPieceSvg(piece) {
  if (!piece) return "";
  const isWhite = piece === piece.toUpperCase();
  const kind = piece.toLowerCase();
  const body = PIECE_PATHS[kind];
  if (!body) return "";
  const fill = isWhite ? "#FAF6EE" : "#1C1814";
  const stroke = isWhite ? "#211B16" : "#E8D7B4";
  return `<svg class="mmts-chess-piece mmts-chess-piece--${isWhite ? "w" : "b"}" viewBox="0 0 45 45" width="32" height="32" aria-hidden="true" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round">${body}</svg>`;
}

export function knightGlyphSvg(size = 16) {
  return `<svg viewBox="0 0 45 45" width="${size}" height="${size}" aria-hidden="true" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/></svg>`;
}

const PIECE_NAMES = {
  k: "King",
  q: "Queen",
  r: "Rook",
  b: "Bishop",
  n: "Knight",
  p: "Pawn",
};

export function describePiece(piece) {
  if (!piece) return "";
  const color = piece === piece.toUpperCase() ? "White" : "Black";
  const name = PIECE_NAMES[piece.toLowerCase()] || "Piece";
  return `${color} ${name}`;
}
