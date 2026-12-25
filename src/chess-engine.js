// Standard chess engine (castling, en passant, promotion, draws, undo) + alpha-beta bot.
import {
  cloneBoard,
  coordsToSquare,
  findKing,
  isInCheck,
  isSquareAttacked,
  parseFenBoard,
  pieceColor,
  squareToCoords,
} from "./chess-puzzles.js";

export const INITIAL_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

export const BOT_LEVELS = {
  casual: { label: "Casual", depth: 1 },
  club: { label: "Club", depth: 2 },
  strong: { label: "Strong", depth: 3 },
};

const ENGINE_PIECE_VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };
const ENGINE_MAT_UNITS = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const ENGINE_PROMO_ORDER = ["q", "r", "b", "n"];
const ENGINE_START_COUNTS = { p: 8, n: 2, b: 2, r: 2, q: 1 };

// Midgame piece-square tables from White's perspective (row 0 = rank 8).
const ENGINE_PST = {
  p: [
    0, 0, 0, 0, 0, 0, 0, 0,
    50, 50, 50, 50, 50, 50, 50, 50,
    10, 10, 20, 30, 30, 20, 10, 10,
    5, 5, 10, 25, 25, 10, 5, 5,
    0, 0, 0, 20, 20, 0, 0, 0,
    5, -5, -10, 0, 0, -10, -5, 5,
    5, 10, 10, -20, -20, 10, 10, 5,
    0, 0, 0, 0, 0, 0, 0, 0,
  ],
  n: [
    -50, -40, -30, -30, -30, -30, -40, -50,
    -40, -20, 0, 0, 0, 0, -20, -40,
    -30, 0, 10, 15, 15, 10, 0, -30,
    -30, 5, 15, 20, 20, 15, 5, -30,
    -30, 0, 15, 20, 20, 15, 0, -30,
    -30, 5, 10, 15, 15, 10, 5, -30,
    -40, -20, 0, 5, 5, 0, -20, -40,
    -50, -40, -30, -30, -30, -30, -40, -50,
  ],
  b: [
    -20, -10, -10, -10, -10, -10, -10, -20,
    -10, 0, 0, 0, 0, 0, 0, -10,
    -10, 0, 5, 10, 10, 5, 0, -10,
    -10, 5, 5, 10, 10, 5, 5, -10,
    -10, 0, 10, 10, 10, 10, 0, -10,
    -10, 10, 10, 10, 10, 10, 10, -10,
    -10, 5, 0, 0, 0, 0, 5, -10,
    -20, -10, -10, -10, -10, -10, -10, -20,
  ],
  r: [
    0, 0, 0, 0, 0, 0, 0, 0,
    5, 10, 10, 10, 10, 10, 10, 5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    0, 0, 0, 5, 5, 0, 0, 0,
  ],
  q: [
    -20, -10, -10, -5, -5, -10, -10, -20,
    -10, 0, 0, 0, 0, 0, 0, -10,
    -10, 0, 5, 5, 5, 5, 0, -10,
    -5, 0, 5, 5, 5, 5, 0, -5,
    0, 0, 5, 5, 5, 5, 0, -5,
    -10, 5, 5, 5, 5, 5, 0, -10,
    -10, 0, 5, 0, 0, 0, 0, -10,
    -20, -10, -10, -5, -5, -10, -10, -20,
  ],
  k: [
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -30, -40, -40, -50, -50, -40, -40, -30,
    -20, -30, -30, -40, -40, -30, -30, -20,
    -10, -20, -20, -20, -20, -20, -20, -10,
    20, 20, 0, 0, 0, 0, 20, 20,
    20, 30, 10, 0, 0, 10, 30, 20,
  ],
};

function canCaptureEnPassant(board, turn, epSquare) {
  if (!epSquare) return false;
  const ep = squareToCoords(epSquare);
  if (!ep || board[ep.row][ep.col] !== null) return false;
  const pawnChar = turn === "w" ? "P" : "p";
  const fromRow = turn === "w" ? ep.row + 1 : ep.row - 1;
  if (fromRow < 0 || fromRow > 7) return false;
  const enemyPawn = turn === "w" ? "p" : "P";
  if (board[fromRow][ep.col] !== enemyPawn) return false;
  for (const dc of [-1, 1]) {
    const fc = ep.col + dc;
    if (fc < 0 || fc > 7 || board[fromRow][fc] !== pawnChar) continue;
    const next = cloneBoard(board);
    next[ep.row][ep.col] = pawnChar;
    next[fromRow][fc] = null;
    next[fromRow][ep.col] = null;
    if (!isInCheck(next, turn)) return true;
  }
  return false;
}

function enginePositionKey(board, turn, castling, epSquare) {
  let rows = "";
  for (let r = 0; r < 8; r += 1) {
    let empty = 0;
    for (let c = 0; c < 8; c += 1) {
      const pc = board[r][c];
      if (!pc) {
        empty += 1;
      } else {
        if (empty) {
          rows += empty;
          empty = 0;
        }
        rows += pc;
      }
    }
    if (empty) rows += empty;
    if (r < 7) rows += "/";
  }
  const castleStr =
    `${castling.K ? "K" : ""}${castling.Q ? "Q" : ""}${castling.k ? "k" : ""}${castling.q ? "q" : ""}` || "-";
  const effectiveEp = epSquare && canCaptureEnPassant(board, turn, epSquare) ? epSquare : "-";
  return `${rows} ${turn} ${castleStr} ${effectiveEp}`;
}

function engineCloneSnapshot(state) {
  return {
    board: cloneBoard(state.board),
    turn: state.turn,
    castling: { ...state.castling },
    epSquare: state.epSquare,
    halfmoveClock: state.halfmoveClock,
    fullmoveNumber: state.fullmoveNumber,
    history: state.history.slice(),
    positionCounts: { ...state.positionCounts },
    lastMove: state.lastMove ? { ...state.lastMove } : null,
  };
}

export function createGameState(fen = INITIAL_FEN) {
  const parts = String(fen || INITIAL_FEN).trim().split(/\s+/);
  const board = parseFenBoard(parts[0]);
  const turn = parts[1] === "b" ? "b" : "w";
  const castleField = parts[2] || "-";
  const castling = {
    K: castleField.includes("K"),
    Q: castleField.includes("Q"),
    k: castleField.includes("k"),
    q: castleField.includes("q"),
  };
  const epSquare = parts[3] && parts[3] !== "-" && squareToCoords(parts[3]) ? parts[3].toLowerCase() : null;
  const halfmoveClock = Number.isInteger(Number(parts[4])) && Number(parts[4]) >= 0 ? Number(parts[4]) : 0;
  const fullmoveNumber = Number.isInteger(Number(parts[5])) && Number(parts[5]) >= 1 ? Number(parts[5]) : 1;
  const key = enginePositionKey(board, turn, castling, epSquare);
  return {
    board,
    turn,
    castling,
    epSquare,
    halfmoveClock,
    fullmoveNumber,
    history: [],
    positionCounts: { [key]: 1 },
    lastMove: null,
    undoStack: [],
  };
}

function applyRawMove(state, move) {
  const nextBoard = cloneBoard(state.board);
  const moving = nextBoard[move.fromRow][move.fromCol];
  nextBoard[move.fromRow][move.fromCol] = null;

  if (move.isEnPassant) {
    const capRow = state.turn === "w" ? move.toRow + 1 : move.toRow - 1;
    nextBoard[capRow][move.toCol] = null;
  }

  if (move.isCastle) {
    if (move.isCastle === "K") {
      nextBoard[7][5] = nextBoard[7][7];
      nextBoard[7][7] = null;
    } else if (move.isCastle === "Q") {
      nextBoard[7][3] = nextBoard[7][0];
      nextBoard[7][0] = null;
    } else if (move.isCastle === "k") {
      nextBoard[0][5] = nextBoard[0][7];
      nextBoard[0][7] = null;
    } else if (move.isCastle === "q") {
      nextBoard[0][3] = nextBoard[0][0];
      nextBoard[0][0] = null;
    }
  }

  const placedPiece = move.promo
    ? state.turn === "w"
      ? move.promo.toUpperCase()
      : move.promo.toLowerCase()
    : moving;
  nextBoard[move.toRow][move.toCol] = placedPiece;

  const nextCastling = { ...state.castling };
  if (moving === "K") {
    nextCastling.K = false;
    nextCastling.Q = false;
  } else if (moving === "k") {
    nextCastling.k = false;
    nextCastling.q = false;
  }
  if (move.from === "h1" || move.to === "h1") nextCastling.K = false;
  if (move.from === "a1" || move.to === "a1") nextCastling.Q = false;
  if (move.from === "h8" || move.to === "h8") nextCastling.k = false;
  if (move.from === "a8" || move.to === "a8") nextCastling.q = false;

  let nextEp = null;
  if (moving.toLowerCase() === "p" && Math.abs(move.toRow - move.fromRow) === 2) {
    const midRow = (move.fromRow + move.toRow) / 2;
    nextEp = coordsToSquare(midRow, move.fromCol);
  }

  const nextTurn = state.turn === "w" ? "b" : "w";
  const nextHalfmove = moving.toLowerCase() === "p" || move.captured ? 0 : state.halfmoveClock + 1;
  const nextFullmove = state.turn === "b" ? state.fullmoveNumber + 1 : state.fullmoveNumber;

  return {
    board: nextBoard,
    turn: nextTurn,
    castling: nextCastling,
    epSquare: nextEp,
    halfmoveClock: nextHalfmove,
    fullmoveNumber: nextFullmove,
  };
}

const ENGINE_KNIGHT_DELTAS = [
  [-2, -1], [-2, 1], [-1, -2], [-1, 2],
  [1, -2], [1, 2], [2, -1], [2, 1],
];
const ENGINE_BISHOP_DIRS = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const ENGINE_ROOK_DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
const ENGINE_KING_DIRS = [
  [-1, -1], [-1, 0], [-1, 1],
  [0, -1], [0, 1],
  [1, -1], [1, 0], [1, 1],
];

function pushCandidateMove(state, moves, turn, fr, fc, tr, tc, piece, target, capturesOnly) {
  const kind = piece.toLowerCase();
  const isPromo = kind === "p" && ((turn === "w" && tr === 0) || (turn === "b" && tr === 7));
  if (capturesOnly && !target && !isPromo) return;
  const candidate = {
    from: coordsToSquare(fr, fc),
    to: coordsToSquare(tr, tc),
    fromRow: fr,
    fromCol: fc,
    toRow: tr,
    toCol: tc,
    piece,
    captured: target || null,
    promo: isPromo ? "q" : null,
    isCastle: null,
    isEnPassant: false,
  };
  const after = applyRawMove(state, candidate);
  if (isInCheck(after.board, turn)) return;
  if (isPromo) {
    for (const p of ENGINE_PROMO_ORDER) {
      moves.push({ ...candidate, promo: p });
    }
  } else {
    moves.push(candidate);
  }
}

export function generateLegalMoves(state, capturesOnly = false) {
  const { board, turn, castling, epSquare } = state;
  const enemy = turn === "w" ? "b" : "w";
  const moves = [];
  const epCoords = epSquare ? squareToCoords(epSquare) : null;

  for (let fr = 0; fr < 8; fr += 1) {
    for (let fc = 0; fc < 8; fc += 1) {
      const piece = board[fr][fc];
      if (!piece || pieceColor(piece) !== turn) continue;
      const kind = piece.toLowerCase();

      if (kind === "p") {
        const dir = turn === "w" ? -1 : 1;
        const startRow = turn === "w" ? 6 : 1;
        const oneR = fr + dir;
        if (oneR >= 0 && oneR <= 7) {
          if (!board[oneR][fc]) {
            pushCandidateMove(state, moves, turn, fr, fc, oneR, fc, piece, null, capturesOnly);
            if (!capturesOnly && fr === startRow && !board[fr + 2 * dir][fc]) {
              pushCandidateMove(state, moves, turn, fr, fc, fr + 2 * dir, fc, piece, null, false);
            }
          }
          for (const dc of [-1, 1]) {
            const tc = fc + dc;
            if (tc < 0 || tc > 7) continue;
            const target = board[oneR][tc];
            if (target && pieceColor(target) === enemy) {
              pushCandidateMove(state, moves, turn, fr, fc, oneR, tc, piece, target, capturesOnly);
            } else if (
              epCoords &&
              oneR === epCoords.row &&
              tc === epCoords.col &&
              !target &&
              board[fr][tc] &&
              pieceColor(board[fr][tc]) === enemy &&
              board[fr][tc].toLowerCase() === "p"
            ) {
              const candidate = {
                from: coordsToSquare(fr, fc),
                to: epSquare,
                fromRow: fr,
                fromCol: fc,
                toRow: oneR,
                toCol: tc,
                piece,
                captured: board[fr][tc],
                promo: null,
                isCastle: null,
                isEnPassant: true,
              };
              const after = applyRawMove(state, candidate);
              if (!isInCheck(after.board, turn)) {
                moves.push(candidate);
              }
            }
          }
        }
      } else if (kind === "n") {
        for (const [dr, dc] of ENGINE_KNIGHT_DELTAS) {
          const tr = fr + dr;
          const tc = fc + dc;
          if (tr < 0 || tr > 7 || tc < 0 || tc > 7) continue;
          const target = board[tr][tc];
          if (target && pieceColor(target) === turn) continue;
          pushCandidateMove(state, moves, turn, fr, fc, tr, tc, piece, target, capturesOnly);
        }
      } else if (kind === "b" || kind === "r" || kind === "q") {
        const dirs =
          kind === "b"
            ? ENGINE_BISHOP_DIRS
            : kind === "r"
              ? ENGINE_ROOK_DIRS
              : ENGINE_KING_DIRS;
        for (const [dr, dc] of dirs) {
          let tr = fr + dr;
          let tc = fc + dc;
          while (tr >= 0 && tr <= 7 && tc >= 0 && tc <= 7) {
            const target = board[tr][tc];
            if (!target) {
              if (!capturesOnly) {
                pushCandidateMove(state, moves, turn, fr, fc, tr, tc, piece, null, false);
              }
            } else {
              if (pieceColor(target) === enemy) {
                pushCandidateMove(state, moves, turn, fr, fc, tr, tc, piece, target, capturesOnly);
              }
              break;
            }
            tr += dr;
            tc += dc;
          }
        }
      } else if (kind === "k") {
        for (const [dr, dc] of ENGINE_KING_DIRS) {
          const tr = fr + dr;
          const tc = fc + dc;
          if (tr < 0 || tr > 7 || tc < 0 || tc > 7) continue;
          const target = board[tr][tc];
          if (target && pieceColor(target) === turn) continue;
          pushCandidateMove(state, moves, turn, fr, fc, tr, tc, piece, target, capturesOnly);
        }

        if (!capturesOnly && !isInCheck(board, turn)) {
          const homeRow = turn === "w" ? 7 : 0;
          if (fr === homeRow && fc === 4) {
            const canK = turn === "w" ? castling.K : castling.k;
            const canQ = turn === "w" ? castling.Q : castling.q;
            const rookChar = turn === "w" ? "R" : "r";
            const fromSq = coordsToSquare(homeRow, 4);
            if (
              canK &&
              board[homeRow][7] === rookChar &&
              !board[homeRow][5] &&
              !board[homeRow][6] &&
              !isSquareAttacked(board, homeRow, 5, enemy) &&
              !isSquareAttacked(board, homeRow, 6, enemy)
            ) {
              moves.push({
                from: fromSq,
                to: coordsToSquare(homeRow, 6),
                fromRow: homeRow,
                fromCol: 4,
                toRow: homeRow,
                toCol: 6,
                piece,
                captured: null,
                promo: null,
                isCastle: turn === "w" ? "K" : "k",
                isEnPassant: false,
              });
            }
            if (
              canQ &&
              board[homeRow][0] === rookChar &&
              !board[homeRow][3] &&
              !board[homeRow][2] &&
              !board[homeRow][1] &&
              !isSquareAttacked(board, homeRow, 3, enemy) &&
              !isSquareAttacked(board, homeRow, 2, enemy)
            ) {
              moves.push({
                from: fromSq,
                to: coordsToSquare(homeRow, 2),
                fromRow: homeRow,
                fromCol: 4,
                toRow: homeRow,
                toCol: 2,
                piece,
                captured: null,
                promo: null,
                isCastle: turn === "w" ? "Q" : "q",
                isEnPassant: false,
              });
            }
          }
        }
      }
    }
  }
  return moves;
}

export function getLegalMovesFrom(state, square) {
  const seenTargets = new Set();
  const list = [];
  for (const m of generateLegalMoves(state)) {
    if (m.from !== square) continue;
    if (seenTargets.has(m.to)) continue;
    seenTargets.add(m.to);
    list.push(m);
  }
  return list;
}

function isInsufficientMaterial(board) {
  const minor = [];
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      const pc = board[r][c];
      if (!pc) continue;
      const k = pc.toLowerCase();
      if (k === "k") continue;
      if (k === "p" || k === "r" || k === "q") return false;
      minor.push({ kind: k, sqColor: (r + c) % 2 });
    }
  }
  if (minor.length <= 1) return true;
  if (minor.length === 2 && minor[0].kind === "b" && minor[1].kind === "b") {
    return minor[0].sqColor === minor[1].sqColor;
  }
  return false;
}

export function getGameStatus(state) {
  const legal = generateLegalMoves(state);
  const inCheck = isInCheck(state.board, state.turn);
  const opponent = state.turn === "w" ? "b" : "w";

  if (legal.length === 0) {
    if (inCheck) {
      return {
        over: true,
        result: "checkmate",
        winner: opponent,
        inCheck: true,
        reason: `Checkmate! ${opponent === "w" ? "White" : "Black"} wins.`,
      };
    }
    return {
      over: true,
      result: "stalemate",
      winner: null,
      inCheck: false,
      reason: "Draw by stalemate.",
    };
  }
  if (isInsufficientMaterial(state.board)) {
    return {
      over: true,
      result: "draw_insufficient",
      winner: null,
      inCheck,
      reason: "Draw by insufficient material.",
    };
  }
  if (state.halfmoveClock >= 100) {
    return {
      over: true,
      result: "draw_50move",
      winner: null,
      inCheck,
      reason: "Draw by 50-move rule.",
    };
  }
  const key = enginePositionKey(state.board, state.turn, state.castling, state.epSquare);
  if ((state.positionCounts?.[key] || 0) >= 3) {
    return {
      over: true,
      result: "draw_repetition",
      winner: null,
      inCheck,
      reason: "Draw by threefold repetition.",
    };
  }
  return {
    over: false,
    result: "playing",
    winner: null,
    inCheck,
    reason: inCheck
      ? `${state.turn === "w" ? "White" : "Black"} is in check.`
      : `${state.turn === "w" ? "White" : "Black"} to move.`,
  };
}

function formatSan(state, legalMoves, move, afterState) {
  let san = "";
  if (move.isCastle === "K" || move.isCastle === "k") {
    san = "O-O";
  } else if (move.isCastle === "Q" || move.isCastle === "q") {
    san = "O-O-O";
  } else {
    const kind = move.piece.toLowerCase();
    if (kind === "p") {
      if (move.captured) san += `${move.from[0]}x`;
      san += move.to;
    } else {
      san += kind.toUpperCase();
      const peers = legalMoves.filter(
        (m) => m.piece === move.piece && m.to === move.to && m.from !== move.from,
      );
      if (peers.length > 0) {
        const sameFile = peers.some((m) => m.from[0] === move.from[0]);
        const sameRank = peers.some((m) => m.from[1] === move.from[1]);
        if (!sameFile) san += move.from[0];
        else if (!sameRank) san += move.from[1];
        else san += move.from;
      }
      if (move.captured) san += "x";
      san += move.to;
    }
    if (move.promo) san += `=${move.promo.toUpperCase()}`;
  }

  const oppInCheck = isInCheck(afterState.board, afterState.turn);
  if (oppInCheck) {
    const oppMoves = generateLegalMoves(afterState);
    san += oppMoves.length === 0 ? "#" : "+";
  }
  return san;
}

export function applyGameMove(state, fromSq, toSq, promo = "q") {
  const legalMoves = generateLegalMoves(state);
  const chosen =
    legalMoves.find((m) => m.from === fromSq && m.to === toSq && (!m.promo || m.promo === promo)) ||
    legalMoves.find((m) => m.from === fromSq && m.to === toSq);
  if (!chosen) return null;

  const after = applyRawMove(state, chosen);
  const key = enginePositionKey(after.board, after.turn, after.castling, after.epSquare);
  const nextCounts = { ...state.positionCounts, [key]: (state.positionCounts?.[key] || 0) + 1 };
  const afterFull = {
    ...after,
    positionCounts: nextCounts,
    history: [],
    lastMove: { from: chosen.from, to: chosen.to },
    undoStack: [],
  };
  const san = formatSan(state, legalMoves, chosen, afterFull);
  afterFull.history = [...state.history, { san, from: chosen.from, to: chosen.to, color: state.turn }];
  afterFull.undoStack = [...state.undoStack, engineCloneSnapshot(state)];
  return afterFull;
}

export function undoLastMove(state) {
  if (!state.undoStack || state.undoStack.length === 0) return state;
  const prev = state.undoStack[state.undoStack.length - 1];
  return {
    ...prev,
    undoStack: state.undoStack.slice(0, -1),
  };
}

export function getCapturedAndMaterial(state) {
  const remainingW = { p: 0, n: 0, b: 0, r: 0, q: 0 };
  const remainingB = { p: 0, n: 0, b: 0, r: 0, q: 0 };
  let matW = 0;
  let matB = 0;

  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      const pc = state.board[r][c];
      if (!pc) continue;
      const k = pc.toLowerCase();
      if (k === "k") continue;
      if (pieceColor(pc) === "w") {
        remainingW[k] += 1;
        matW += ENGINE_MAT_UNITS[k] || 0;
      } else {
        remainingB[k] += 1;
        matB += ENGINE_MAT_UNITS[k] || 0;
      }
    }
  }

  const order = ["q", "r", "b", "n", "p"];
  let promotedW = 0;
  let promotedB = 0;
  for (const k of ["q", "r", "b", "n"]) {
    promotedW += Math.max(0, remainingW[k] - ENGINE_START_COUNTS[k]);
    promotedB += Math.max(0, remainingB[k] - ENGINE_START_COUNTS[k]);
  }
  const whiteCaptured = [];
  const blackCaptured = [];
  for (const k of order) {
    const rawMissingB = Math.max(0, ENGINE_START_COUNTS[k] - remainingB[k]);
    const missingB = k === "p" ? Math.max(0, rawMissingB - promotedB) : rawMissingB;
    for (let i = 0; i < missingB; i += 1) whiteCaptured.push(k);
    const rawMissingW = Math.max(0, ENGINE_START_COUNTS[k] - remainingW[k]);
    const missingW = k === "p" ? Math.max(0, rawMissingW - promotedW) : rawMissingW;
    for (let i = 0; i < missingW; i += 1) blackCaptured.push(k.toUpperCase());
  }

  return {
    whiteCaptured,
    blackCaptured,
    diff: matW - matB, // positive = White ahead
  };
}

function evaluateBoard(board, turn) {
  let scoreWhite = 0;
  for (let r = 0; r < 8; r += 1) {
    for (let c = 0; c < 8; c += 1) {
      const pc = board[r][c];
      if (!pc) continue;
      const kind = pc.toLowerCase();
      const isW = pieceColor(pc) === "w";
      const pstIdx = isW ? r * 8 + c : (7 - r) * 8 + c;
      const val = (ENGINE_PIECE_VALUES[kind] || 0) + (ENGINE_PST[kind]?.[pstIdx] || 0);
      scoreWhite += isW ? val : -val;
    }
  }
  return turn === "w" ? scoreWhite : -scoreWhite;
}

function scoreMoveOrder(m) {
  let s = 0;
  if (m.captured) {
    const vic = ENGINE_PIECE_VALUES[m.captured.toLowerCase()] || 0;
    const att = ENGINE_PIECE_VALUES[m.piece.toLowerCase()] || 0;
    s += 10000 + vic * 10 - att;
  }
  if (m.promo) s += 8000 + (ENGINE_PIECE_VALUES[m.promo] || 0);
  if (m.isCastle) s += 400;
  return s;
}

function orderMoves(moves) {
  return moves
    .filter((m) => !m.promo || m.promo === "q")
    .sort((a, b) => scoreMoveOrder(b) - scoreMoveOrder(a));
}

function quiesce(state, alpha, beta, qDepth, ctx) {
  ctx.nodes += 1;
  const standPat = evaluateBoard(state.board, state.turn);
  if (standPat >= beta) return beta;
  if (standPat > alpha) alpha = standPat;
  if (qDepth <= 0 || ctx.nodes >= ctx.maxNodes) return alpha;

  const caps = orderMoves(generateLegalMoves(state, true));
  for (const m of caps) {
    if (ctx.nodes >= ctx.maxNodes) break;
    const next = applyRawMove(state, m);
    const val = -quiesce(next, -beta, -alpha, qDepth - 1, ctx);
    if (val >= beta) return beta;
    if (val > alpha) alpha = val;
  }
  return alpha;
}

function negamax(state, depth, alpha, beta, ply, ctx) {
  if (depth <= 0 || ctx.nodes >= ctx.maxNodes) {
    if (isInCheck(state.board, state.turn) && generateLegalMoves(state, false).length === 0) {
      return -100000 + ply;
    }
    return ctx.useQuiesce ? quiesce(state, alpha, beta, 1, ctx) : evaluateBoard(state.board, state.turn);
  }
  ctx.nodes += 1;
  const legal = orderMoves(generateLegalMoves(state, false));
  if (legal.length === 0) {
    if (isInCheck(state.board, state.turn)) {
      return -100000 + ply;
    }
    return 0;
  }

  let best = -Infinity;
  for (const m of legal) {
    if (ctx.nodes >= ctx.maxNodes) break;
    const next = applyRawMove(state, m);
    const val = -negamax(next, depth - 1, -beta, -alpha, ply + 1, ctx);
    if (val > best) best = val;
    if (val > alpha) alpha = val;
    if (alpha >= beta) break;
  }
  return best === -Infinity ? evaluateBoard(state.board, state.turn) : best;
}

export function chooseBotMove(state, level = "club") {
  const cfg = BOT_LEVELS[level] || BOT_LEVELS.club;
  const legal = orderMoves(generateLegalMoves(state, false));
  if (legal.length === 0) return null;
  if (legal.length === 1) return legal[0];

  const ctx = {
    nodes: 0,
    maxNodes: cfg.depth >= 3 ? 4500 : cfg.depth === 2 ? 2500 : 800,
    useQuiesce: cfg.depth >= 3,
  };

  const scored = [];
  let alpha = -Infinity;
  const beta = Infinity;

  for (const m of legal) {
    const next = applyRawMove(state, m);
    const val = -negamax(next, cfg.depth - 1, -beta, -alpha, 1, ctx);
    scored.push({ move: m, score: val });
    if (cfg.depth >= 2 && val > alpha) {
      alpha = val;
    }
    if (ctx.nodes >= ctx.maxNodes && scored.length >= 4) break;
  }

  scored.sort((a, b) => b.score - a.score);
  const topScore = scored[0].score;

  // Immediate checkmate is always played regardless of difficulty.
  if (topScore >= 99000) return scored[0].move;

  if (level === "casual") {
    const pool = scored.slice(0, 3).filter((item) => topScore - item.score <= 140);
    return pool[Math.floor(Math.random() * pool.length)].move;
  }
  if (level === "club") {
    const pool = scored.slice(0, 2).filter((item) => topScore - item.score <= 12);
    return pool[Math.floor(Math.random() * pool.length)].move;
  }
  return scored[0].move;
}

export function findCheckedKingSquare(board, turn) {
  if (!isInCheck(board, turn)) return null;
  const k = findKing(board, turn);
  return k ? coordsToSquare(k.row, k.col) : null;
}
