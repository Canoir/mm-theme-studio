import {
  CHESS_SOLVED_STORAGE_KEY,
  CHESS_STATS_STORAGE_KEY,
  CHESS_VISION_BEST_STORAGE_KEY,
} from "./config.js";
import {
  CHESS_PUZZLES,
  FILES,
  coordsToSquare,
  describePiece,
  evaluatePuzzleMove,
  getPuzzleLegalTargets,
  knightGlyphSvg,
  parseFenBoard,
  pieceColor,
  renderPieceSvg,
} from "./chess-puzzles.js";
import {
  BOT_LEVELS,
  applyGameMove,
  chooseBotMove,
  createGameState,
  findCheckedKingSquare,
  getCapturedAndMaterial,
  getGameStatus,
  getLegalMovesFrom,
  undoLastMove,
} from "./chess-engine.js";

const FOCUS_PRESETS_MIN = [3, 5, 15, 25];
const BLITZ_PRESETS = [
  { id: "180:2", label: "3+2", baseSec: 180, incSec: 2 },
  { id: "300:0", label: "5+0", baseSec: 300, incSec: 0 },
  { id: "300:3", label: "5+3", baseSec: 300, incSec: 3 },
  { id: "600:0", label: "10+0", baseSec: 600, incSec: 0 },
];
const CAPTURED_GLYPHS = {
  q: "\u265B",
  r: "\u265C",
  b: "\u265D",
  n: "\u265E",
  p: "\u265F",
  Q: "\u2655",
  R: "\u2656",
  B: "\u2657",
  N: "\u2658",
  P: "\u2659",
};

function loadSolvedSet() {
  try {
    const raw = window.localStorage.getItem(CHESS_SOLVED_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((id) => typeof id === "string"));
    }
  } catch {
    // Ignore storage restriction.
  }
  return new Set();
}

function saveSolvedSet(solvedSet) {
  try {
    window.localStorage.setItem(CHESS_SOLVED_STORAGE_KEY, JSON.stringify(Array.from(solvedSet)));
  } catch {
    // Ignore storage restriction.
  }
}

function loadStats() {
  try {
    const raw = window.localStorage.getItem(CHESS_STATS_STORAGE_KEY);
    if (!raw) return { w: 0, d: 0, l: 0 };
    const parsed = JSON.parse(raw);
    return {
      w: Number.isInteger(parsed?.w) && parsed.w >= 0 ? parsed.w : 0,
      d: Number.isInteger(parsed?.d) && parsed.d >= 0 ? parsed.d : 0,
      l: Number.isInteger(parsed?.l) && parsed.l >= 0 ? parsed.l : 0,
    };
  } catch {
    return { w: 0, d: 0, l: 0 };
  }
}

function saveStats(stats) {
  try {
    window.localStorage.setItem(CHESS_STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage restriction.
  }
}

function loadVisionBest() {
  try {
    const raw = Number(window.localStorage.getItem(CHESS_VISION_BEST_STORAGE_KEY));
    return Number.isInteger(raw) && raw >= 0 ? raw : 0;
  } catch {
    return 0;
  }
}

function saveVisionBest(best) {
  try {
    window.localStorage.setItem(CHESS_VISION_BEST_STORAGE_KEY, String(best));
  } catch {
    // Ignore storage restriction.
  }
}

function formatClockMMSS(totalSeconds) {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatBlitzMMSS(totalSeconds) {
  const clamped = totalSeconds <= 0 ? 0 : Math.ceil(totalSeconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatLocalHHMM(now = new Date()) {
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function pickRandomSquare(excludeSq = null) {
  for (let i = 0; i < 12; i += 1) {
    const sq = `${FILES[Math.floor(Math.random() * 8)]}${1 + Math.floor(Math.random() * 8)}`;
    if (sq !== excludeSq) return sq;
  }
  return excludeSq === "e4" ? "d5" : "e4";
}

function formatMoveHistory(history) {
  if (!history || history.length === 0) return "";
  const pairs = [];
  for (let i = 0; i < history.length; i += 2) {
    const num = Math.floor(i / 2) + 1;
    const wMove = history[i]?.san || "";
    const bMove = history[i + 1]?.san || "";
    pairs.push(`${num}. ${wMove}${bMove ? ` ${bMove}` : ""}`);
  }
  return pairs.join("  ");
}

export class ChessWidget {
  constructor() {
    this.isOpen = false;
    this.activeTab = "play";

    // Play vs Bot state
    this.botLevel = "club";
    this.playerColor = "w";
    this.gameFlipped = false;
    this.gameState = createGameState();
    this.gameSelected = null;
    this.gameLegalTargets = new Set();
    this.gameStats = loadStats();
    this.gameStatRecorded = false;
    this.botThinking = false;
    this.botMoveTimer = null;

    // Tactics state (50 verified unique Mate-in-1 puzzles)
    this.puzzleIndex = 0;
    this.tacticsFilter = "all"; // "all" | "unsolved"
    this.selectedSquare = null;
    this.tacticsLegalTargets = new Set();
    this.hintShown = false;
    this.solvedSet = loadSolvedSet();
    this.tacticsStreak = 0;
    this.statusMessage = "";
    this.statusKind = "info";
    this.solvedCurrent = false;
    this.solvedToSquare = null;
    this.boardState = null;

    // Vision Coordinate Drill state
    this.visionActive = false;
    this.visionRemainingSec = 30;
    this.visionEndAtMs = null;
    this.visionTarget = pickRandomSquare();
    this.visionScore = 0;
    this.visionAttempts = 0;
    this.visionBest = loadVisionBest();
    this.visionShowLabels = true;
    this.visionFlipped = false;
    this.visionLastFlashSq = null;
    this.visionLastFlashKind = null;
    this.visionFlashTimer = null;
    this.visionStatus = "Press Start to train square coordinates.";

    // Clock state (Focus Timer + 2P Blitz)
    this.clockMode = "focus"; // "focus" | "blitz"
    this.clockDurationSec = 5 * 60;
    this.clockRemainingSec = 5 * 60;
    this.clockRunning = false;
    this.clockEndAtMs = null;
    this.clockDone = false;

    this.blitzPresetId = "180:2";
    this.blitzBaseSec = 180;
    this.blitzIncSec = 2;
    this.blitzWhiteSec = 180;
    this.blitzBlackSec = 180;
    this.blitzTurn = "w";
    this.blitzRunning = false;
    this.blitzStarted = false;
    this.blitzFlagged = null; // "w" | "b" | null
    this.blitzLastTickMs = null;
    this.blitzWhiteMoves = 0;
    this.blitzBlackMoves = 0;

    this.tickTimer = null;
    this.dockEl = null;
    this.dockBtn = null;
    this.dockTimeEl = null;
    this.dockBadgeEl = null;
    this.drawerEl = null;
    this.onKeyDownBound = (e) => this.handleKeyDown(e);
  }

  mount() {
    if (this.dockEl) return;

    this.dockEl = document.createElement("div");
    this.dockEl.id = "mmts-chess-dock";
    this.dockEl.className = "mmts-dock mmts-dock--chess";
    this.dockEl.innerHTML = `
      <button type="button" class="mmts-dock-btn mmts-dock-btn--chess" aria-expanded="false" aria-controls="mmts-chess-drawer" aria-label="Open Grandmaster Studio">
        <span class="mmts-dock-icon">${knightGlyphSvg(17)}</span>
        <span class="mmts-dock-label" id="mmts-chess-dock-time">${formatLocalHHMM()}</span>
        <span class="mmts-dock-count" id="mmts-chess-dock-count" hidden></span>
      </button>
    `;

    this.dockBtn = this.dockEl.querySelector("button");
    this.dockTimeEl = this.dockEl.querySelector("#mmts-chess-dock-time");
    this.dockBadgeEl = this.dockEl.querySelector("#mmts-chess-dock-count");
    this.dockBtn.addEventListener("click", () => this.toggleDrawer());

    this.drawerEl = document.createElement("div");
    this.drawerEl.id = "mmts-chess-drawer";
    this.drawerEl.className = "mmts-drawer mmts-drawer--chess";
    this.drawerEl.setAttribute("role", "dialog");
    this.drawerEl.setAttribute("aria-label", "Grandmaster Chess Studio");
    this.drawerEl.hidden = true;

    document.body.appendChild(this.dockEl);
    document.body.appendChild(this.drawerEl);
    document.addEventListener("keydown", this.onKeyDownBound);

    this.loadPuzzle(this.puzzleIndex);
    this.updateDock();
    this.startTickLoop();
  }

  startTickLoop() {
    if (this.tickTimer !== null) return;
    this.tickTimer = window.setInterval(() => {
      const nowMs = Date.now();
      let needClockRender = false;

      if (this.clockRunning && this.clockEndAtMs !== null) {
        const nextRemaining = Math.max(0, Math.ceil((this.clockEndAtMs - nowMs) / 1000));
        this.clockRemainingSec = nextRemaining;
        if (nextRemaining === 0) {
          this.clockRunning = false;
          this.clockEndAtMs = null;
          this.clockDone = true;
          needClockRender = true;
        } else if (this.isOpen && this.activeTab === "clock" && this.clockMode === "focus") {
          const readout = this.drawerEl?.querySelector("#mmts-clock-readout");
          if (readout) readout.textContent = formatClockMMSS(this.clockRemainingSec);
        }
      }

      if (this.blitzRunning && !this.blitzFlagged && this.blitzLastTickMs !== null) {
        const dtSec = Math.max(0, (nowMs - this.blitzLastTickMs) / 1000);
        this.blitzLastTickMs = nowMs;
        if (this.blitzTurn === "w") {
          this.blitzWhiteSec = Math.max(0, this.blitzWhiteSec - dtSec);
          if (this.blitzWhiteSec === 0) {
            this.blitzFlagged = "w";
            this.blitzRunning = false;
            this.blitzLastTickMs = null;
            needClockRender = true;
          }
        } else {
          this.blitzBlackSec = Math.max(0, this.blitzBlackSec - dtSec);
          if (this.blitzBlackSec === 0) {
            this.blitzFlagged = "b";
            this.blitzRunning = false;
            this.blitzLastTickMs = null;
            needClockRender = true;
          }
        }
        if (this.isOpen && this.activeTab === "clock" && this.clockMode === "blitz" && !needClockRender) {
          const wEl = this.drawerEl?.querySelector("#mmts-blitz-white-time");
          const bEl = this.drawerEl?.querySelector("#mmts-blitz-black-time");
          if (wEl) wEl.textContent = formatBlitzMMSS(this.blitzWhiteSec);
          if (bEl) bEl.textContent = formatBlitzMMSS(this.blitzBlackSec);
        }
      }

      if (this.visionActive && this.visionEndAtMs !== null) {
        const rem = Math.max(0, Math.ceil((this.visionEndAtMs - nowMs) / 1000));
        this.visionRemainingSec = rem;
        if (rem === 0) {
          this.visionActive = false;
          this.visionEndAtMs = null;
          const acc = this.visionAttempts > 0 ? Math.round((this.visionScore / this.visionAttempts) * 100) : 0;
          this.visionStatus = `Time up! Final score: ${this.visionScore} (${acc}% accuracy).`;
          if (this.isOpen && this.activeTab === "vision") {
            this.renderDrawer();
          }
        } else if (this.isOpen && this.activeTab === "vision") {
          const tEl = this.drawerEl?.querySelector("#mmts-vision-time");
          if (tEl) tEl.textContent = `${rem}s`;
        }
      }

      if (needClockRender && this.isOpen && this.activeTab === "clock") {
        this.renderDrawer();
      }
      this.updateDock();
    }, 250);
  }

  updateTheme() {
    if (this.isOpen) {
      this.renderDrawer();
    }
  }

  updateDock() {
    if (!this.dockTimeEl || !this.dockBadgeEl) return;
    if (this.blitzRunning && !this.blitzFlagged) {
      const activeSec = this.blitzTurn === "w" ? this.blitzWhiteSec : this.blitzBlackSec;
      this.dockTimeEl.textContent = `${this.blitzTurn === "w" ? "W" : "B"} ${formatBlitzMMSS(activeSec)}`;
      this.dockBtn?.classList.add("is-clock-running");
    } else if (this.clockRunning) {
      this.dockTimeEl.textContent = formatClockMMSS(this.clockRemainingSec);
      this.dockBtn?.classList.add("is-clock-running");
    } else {
      this.dockTimeEl.textContent = formatLocalHHMM();
      this.dockBtn?.classList.remove("is-clock-running");
    }
    const solvedCount = this.solvedSet.size;
    if (solvedCount > 0) {
      this.dockBadgeEl.hidden = false;
      this.dockBadgeEl.textContent = `${solvedCount}/${CHESS_PUZZLES.length}`;
    } else {
      this.dockBadgeEl.hidden = true;
      this.dockBadgeEl.textContent = "";
    }
  }

  handleKeyDown(event) {
    if (event.key === "Escape" && this.isOpen) {
      event.preventDefault();
      this.closeDrawer(true);
    }
  }

  toggleDrawer() {
    if (this.isOpen) {
      this.closeDrawer(false);
    } else {
      this.openDrawer();
    }
  }

  openDrawer() {
    if (!this.drawerEl || !this.dockBtn) return;
    this.isOpen = true;
    this.drawerEl.hidden = false;
    this.dockBtn.setAttribute("aria-expanded", "true");
    this.renderDrawer();
    const firstFocusable = this.drawerEl.querySelector("button");
    if (firstFocusable) firstFocusable.focus();
  }

  closeDrawer(restoreFocus = true) {
    if (!this.drawerEl || !this.dockBtn) return;
    this.isOpen = false;
    this.drawerEl.hidden = true;
    this.dockBtn.setAttribute("aria-expanded", "false");
    if (restoreFocus) {
      this.dockBtn.focus();
    }
  }

  // ---------- PLAY VS BOT ----------
  clearBotTimer() {
    if (this.botMoveTimer !== null) {
      window.clearTimeout(this.botMoveTimer);
      this.botMoveTimer = null;
    }
    this.botThinking = false;
  }

  recordGameOutcome(status) {
    if (!status.over || this.gameStatRecorded) return;
    this.gameStatRecorded = true;
    if (status.winner === null) {
      this.gameStats.d += 1;
    } else if (status.winner === this.playerColor) {
      this.gameStats.w += 1;
    } else {
      this.gameStats.l += 1;
    }
    saveStats(this.gameStats);
  }

  startNewGame(side = this.playerColor) {
    this.clearBotTimer();
    this.playerColor = side === "b" ? "b" : "w";
    this.gameFlipped = this.playerColor === "b";
    this.gameState = createGameState();
    this.gameSelected = null;
    this.gameLegalTargets = new Set();
    this.gameStatRecorded = false;
    if (this.playerColor === "b") {
      this.scheduleBotMove();
    }
    if (this.isOpen && this.activeTab === "play") {
      this.renderDrawer();
    }
  }

  scheduleBotMove() {
    const status = getGameStatus(this.gameState);
    if (status.over || this.gameState.turn === this.playerColor) return;
    this.clearBotTimer();
    this.botThinking = true;
    this.botMoveTimer = window.setTimeout(() => {
      this.botMoveTimer = null;
      const liveStatus = getGameStatus(this.gameState);
      if (liveStatus.over || this.gameState.turn === this.playerColor) {
        this.botThinking = false;
        if (this.isOpen && this.activeTab === "play") this.renderDrawer();
        return;
      }
      const chosen = chooseBotMove(this.gameState, this.botLevel);
      if (chosen) {
        const next = applyGameMove(this.gameState, chosen.from, chosen.to, chosen.promo || "q");
        if (next) this.gameState = next;
      }
      this.botThinking = false;
      this.gameSelected = null;
      this.gameLegalTargets = new Set();
      this.recordGameOutcome(getGameStatus(this.gameState));
      if (this.isOpen && this.activeTab === "play") {
        this.renderDrawer();
      }
    }, 150);
  }

  undoGameMove() {
    this.clearBotTimer();
    if (this.gameState.undoStack.length === 0) return;
    let next = undoLastMove(this.gameState);
    // Step back another ply so the player lands on their own turn when possible.
    if (next.turn !== this.playerColor && next.undoStack.length > 0) {
      next = undoLastMove(next);
    }
    this.gameState = next;
    this.gameSelected = null;
    this.gameLegalTargets = new Set();
    this.gameStatRecorded = false;
    if (this.gameState.turn !== this.playerColor) {
      this.scheduleBotMove();
    }
    this.renderDrawer();
  }

  handlePlaySquareClick(square) {
    if (this.botThinking) return;
    const status = getGameStatus(this.gameState);
    if (status.over || this.gameState.turn !== this.playerColor) return;

    const col = FILES.indexOf(square[0]);
    const row = 8 - Number(square[1]);
    const piece = this.gameState.board[row]?.[col] || null;

    if (!this.gameSelected) {
      if (piece && pieceColor(piece) === this.playerColor) {
        this.gameSelected = square;
        this.gameLegalTargets = new Set(getLegalMovesFrom(this.gameState, square).map((m) => m.to));
        this.renderDrawer();
      }
      return;
    }

    if (this.gameSelected === square) {
      this.gameSelected = null;
      this.gameLegalTargets = new Set();
      this.renderDrawer();
      return;
    }

    if (piece && pieceColor(piece) === this.playerColor) {
      this.gameSelected = square;
      this.gameLegalTargets = new Set(getLegalMovesFrom(this.gameState, square).map((m) => m.to));
      this.renderDrawer();
      return;
    }

    if (this.gameLegalTargets.has(square)) {
      const next = applyGameMove(this.gameState, this.gameSelected, square, "q");
      if (next) {
        this.gameState = next;
        this.gameSelected = null;
        this.gameLegalTargets = new Set();
        const afterStatus = getGameStatus(this.gameState);
        this.recordGameOutcome(afterStatus);
        if (!afterStatus.over) {
          this.scheduleBotMove();
        }
        this.renderDrawer();
      }
      return;
    }

    this.gameSelected = null;
    this.gameLegalTargets = new Set();
    this.renderDrawer();
  }

  // ---------- TACTICS ----------
  getFilteredIndices() {
    const out = [];
    for (let i = 0; i < CHESS_PUZZLES.length; i += 1) {
      if (this.tacticsFilter === "unsolved" && this.solvedSet.has(CHESS_PUZZLES[i].id)) continue;
      out.push(i);
    }
    return out.length > 0 ? out : CHESS_PUZZLES.map((_, i) => i);
  }

  loadPuzzle(index) {
    const safeIdx = ((index % CHESS_PUZZLES.length) + CHESS_PUZZLES.length) % CHESS_PUZZLES.length;
    this.puzzleIndex = safeIdx;
    const puzzle = CHESS_PUZZLES[safeIdx];
    this.boardState = parseFenBoard(puzzle.fen);
    this.selectedSquare = null;
    this.tacticsLegalTargets = new Set();
    this.hintShown = false;
    this.solvedCurrent = false;
    this.solvedToSquare = null;
    this.statusKind = "info";
    this.statusMessage = `${puzzle.turn === "w" ? "White" : "Black"} to move. Find mate in 1.`;
  }

  stepPuzzle(delta) {
    const list = this.getFilteredIndices();
    const pos = list.indexOf(this.puzzleIndex);
    const nextPos = pos < 0 ? 0 : (pos + delta + list.length) % list.length;
    this.loadPuzzle(list[nextPos]);
    this.renderDrawer();
  }

  shufflePuzzle() {
    const unsolved = [];
    for (let i = 0; i < CHESS_PUZZLES.length; i += 1) {
      if (!this.solvedSet.has(CHESS_PUZZLES[i].id) && i !== this.puzzleIndex) {
        unsolved.push(i);
      }
    }
    const pool =
      unsolved.length > 0
        ? unsolved
        : CHESS_PUZZLES.map((_, i) => i).filter((i) => i !== this.puzzleIndex);
    const chosen = pool[Math.floor(Math.random() * pool.length)] ?? 0;
    this.loadPuzzle(chosen);
    this.renderDrawer();
  }

  handleTacticsSquareClick(square) {
    const puzzle = CHESS_PUZZLES[this.puzzleIndex];
    if (this.solvedCurrent) return;
    const col = FILES.indexOf(square[0]);
    const row = 8 - Number(square[1]);
    const piece = this.boardState[row]?.[col] || null;

    if (!this.selectedSquare) {
      if (piece && pieceColor(piece) === puzzle.turn) {
        this.selectedSquare = square;
        this.tacticsLegalTargets = new Set(getPuzzleLegalTargets(this.boardState, square, puzzle.turn));
        this.statusKind = "info";
        this.statusMessage = `Selected ${describePiece(piece)} on ${square}. Choose destination.`;
        this.renderDrawer();
      }
      return;
    }

    if (this.selectedSquare === square) {
      this.selectedSquare = null;
      this.tacticsLegalTargets = new Set();
      this.statusKind = "info";
      this.statusMessage = `${puzzle.turn === "w" ? "White" : "Black"} to move. Find mate in 1.`;
      this.renderDrawer();
      return;
    }

    if (piece && pieceColor(piece) === puzzle.turn) {
      this.selectedSquare = square;
      this.tacticsLegalTargets = new Set(getPuzzleLegalTargets(this.boardState, square, puzzle.turn));
      this.statusKind = "info";
      this.statusMessage = `Selected ${describePiece(piece)} on ${square}. Choose destination.`;
      this.renderDrawer();
      return;
    }

    const fromSq = this.selectedSquare;
    const result = evaluatePuzzleMove(puzzle, fromSq, square);
    if (result.solved) {
      const fCol = FILES.indexOf(fromSq[0]);
      const fRow = 8 - Number(fromSq[1]);
      this.boardState[row][col] = this.boardState[fRow][fCol];
      this.boardState[fRow][fCol] = null;
      this.selectedSquare = null;
      this.tacticsLegalTargets = new Set();
      this.solvedCurrent = true;
      this.solvedToSquare = result.toSq || square;
      this.statusKind = "success";
      this.statusMessage = result.reason;
      this.tacticsStreak += 1;
      this.solvedSet.add(puzzle.id);
      saveSolvedSet(this.solvedSet);
      this.updateDock();
    } else {
      this.selectedSquare = null;
      this.tacticsLegalTargets = new Set();
      this.tacticsStreak = 0;
      this.statusKind = "error";
      this.statusMessage = result.reason;
    }
    this.renderDrawer();
  }

  // ---------- VISION DRILL ----------
  startVision() {
    this.visionActive = true;
    this.visionRemainingSec = 30;
    this.visionEndAtMs = Date.now() + 30_000;
    this.visionScore = 0;
    this.visionAttempts = 0;
    this.visionTarget = pickRandomSquare(this.visionTarget);
    this.visionLastFlashSq = null;
    this.visionLastFlashKind = null;
    this.visionStatus = `Click ${this.visionTarget}!`;
    this.renderDrawer();
  }

  stopVision() {
    this.visionActive = false;
    this.visionEndAtMs = null;
    if (this.visionFlashTimer !== null) {
      window.clearTimeout(this.visionFlashTimer);
      this.visionFlashTimer = null;
    }
    this.visionLastFlashSq = null;
    this.visionLastFlashKind = null;
    this.visionStatus = "Stopped. Press Start to train square coordinates.";
    if (this.isOpen && this.activeTab === "vision") {
      this.renderDrawer();
    }
  }

  handleVisionSquareClick(square) {
    if (!this.visionActive) return;
    this.visionAttempts += 1;
    if (this.visionFlashTimer !== null) {
      window.clearTimeout(this.visionFlashTimer);
      this.visionFlashTimer = null;
    }
    if (square === this.visionTarget) {
      this.visionScore += 1;
      if (this.visionScore > this.visionBest) {
        this.visionBest = this.visionScore;
        saveVisionBest(this.visionBest);
      }
      this.visionLastFlashSq = square;
      this.visionLastFlashKind = "hit";
      const next = pickRandomSquare(this.visionTarget);
      this.visionTarget = next;
      this.visionStatus = `Hit ${square}! Next: ${next}`;
    } else {
      this.visionLastFlashSq = square;
      this.visionLastFlashKind = "miss";
      this.visionStatus = `Clicked ${square}. Target is ${this.visionTarget}.`;
    }
    this.renderDrawer();
    this.visionFlashTimer = window.setTimeout(() => {
      this.visionFlashTimer = null;
      this.visionLastFlashSq = null;
      this.visionLastFlashKind = null;
      if (this.isOpen && this.activeTab === "vision") {
        this.drawerEl
          ?.querySelectorAll(".is-vision-hit, .is-vision-miss")
          .forEach((el) => el.classList.remove("is-vision-hit", "is-vision-miss"));
      }
    }, 320);
  }

  // ---------- 2P BLITZ CLOCK ----------
  startBlitz() {
    if (this.blitzFlagged || this.blitzRunning) return;
    this.blitzStarted = true;
    this.blitzRunning = true;
    this.blitzLastTickMs = Date.now();
    this.updateDock();
    this.renderDrawer();
  }

  pressBlitzPad(side) {
    if (this.blitzFlagged) return;
    if (!this.blitzStarted) {
      // Standard chess clock: pressing Black's pad (or Start) begins White's clock with 0 moves and no increment.
      if (side === "b" || side === "w") {
        this.startBlitz();
      }
      return;
    }
    if (!this.blitzRunning || side !== this.blitzTurn) return;
    if (side === "w") {
      this.blitzWhiteSec += this.blitzIncSec;
      this.blitzWhiteMoves += 1;
      this.blitzTurn = "b";
    } else {
      this.blitzBlackSec += this.blitzIncSec;
      this.blitzBlackMoves += 1;
      this.blitzTurn = "w";
    }
    this.blitzLastTickMs = Date.now();
    this.updateDock();
    this.renderDrawer();
  }

  resetBlitz(baseSec = this.blitzBaseSec, incSec = this.blitzIncSec, presetId = this.blitzPresetId) {
    this.blitzPresetId = presetId;
    this.blitzBaseSec = baseSec;
    this.blitzIncSec = incSec;
    this.blitzWhiteSec = baseSec;
    this.blitzBlackSec = baseSec;
    this.blitzTurn = "w";
    this.blitzRunning = false;
    this.blitzStarted = false;
    this.blitzFlagged = null;
    this.blitzLastTickMs = null;
    this.blitzWhiteMoves = 0;
    this.blitzBlackMoves = 0;
    this.updateDock();
    if (this.isOpen && this.activeTab === "clock") {
      this.renderDrawer();
    }
  }

  // ---------- FOCUS PRESERVATION ----------
  captureFocusSelector() {
    const el = document.activeElement;
    if (!el || !this.drawerEl || !this.drawerEl.contains(el)) return null;
    if (el.id) return `#${el.id}`;
    for (const attr of ["data-sq", "data-min", "data-diff", "data-side", "data-clock-mode", "data-blitz", "data-tactics-filter"]) {
      const val = el.getAttribute(attr);
      if (val !== null) return `[${attr}="${val}"]`;
    }
    return null;
  }

  restoreFocusSelector(selector) {
    if (!selector || !this.drawerEl || !this.isOpen) return;
    const target = this.drawerEl.querySelector(selector);
    if (target && !target.disabled && typeof target.focus === "function") {
      target.focus();
      return;
    }
    const fallback = this.drawerEl.querySelector(
      "#mmts-play-new, #mmts-chess-next, #mmts-vision-toggle, #mmts-blitz-pause, button:not([disabled])",
    );
    if (fallback && typeof fallback.focus === "function") {
      fallback.focus();
    }
  }

  renderBoardSquares({ board, flipped, selectedSq, legalTargets, lastMove, checkSq, hintSq, solvedSq, showLabels, flashSq, flashKind }) {
    const rowsOrder = flipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
    const colsOrder = flipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
    const out = [];
    for (let ri = 0; ri < 8; ri += 1) {
      const r = rowsOrder[ri];
      for (let ci = 0; ci < 8; ci += 1) {
        const c = colsOrder[ci];
        const sq = coordsToSquare(r, c);
        const isLight = (r + c) % 2 === 0;
        const piece = board ? board[r][c] : null;
        const isSelected = selectedSq === sq;
        const isHint = hintSq === sq;
        const isSolvedTarget = solvedSq === sq;
        const isLastFrom = lastMove?.from === sq;
        const isLastTo = lastMove?.to === sq;
        const isCheck = checkSq === sq;
        const isLegal = legalTargets && legalTargets.has(sq);
        const isFlashHit = flashSq === sq && flashKind === "hit";
        const isFlashMiss = flashSq === sq && flashKind === "miss";
        const classes = ["mmts-sq", isLight ? "is-light" : "is-dark"];
        if (isLastFrom) classes.push("is-last-from");
        if (isLastTo) classes.push("is-last-to");
        if (isCheck) classes.push("is-in-check");
        if (isSelected) classes.push("is-selected");
        if (isHint) classes.push("is-hint");
        if (isSolvedTarget) classes.push("is-solved-target");
        if (isLegal) classes.push(piece ? "is-legal-capture" : "is-legal-dot");
        if (isFlashHit) classes.push("is-vision-hit");
        if (isFlashMiss) classes.push("is-vision-miss");

        const rankLabel = showLabels && ci === 0 ? `<span class="mmts-sq-rank" aria-hidden="true">${8 - r}</span>` : "";
        const fileLabel = showLabels && ri === 7 ? `<span class="mmts-sq-file" aria-hidden="true">${FILES[c]}</span>` : "";
        const label = showLabels
          ? piece
            ? `${sq}: ${describePiece(piece)}`
            : `${sq}: empty`
          : "Board square";
        out.push(`
          <button
            type="button"
            class="${classes.join(" ")}"
            data-sq="${sq}"
            aria-label="${label}"
            aria-pressed="${isSelected ? "true" : "false"}"
          >${rankLabel}${fileLabel}${renderPieceSvg(piece)}</button>
        `);
      }
    }
    return out.join("");
  }

  renderDrawer() {
    if (!this.drawerEl) return;
    const prevFocus = this.captureFocusSelector();

    const headerHtml = `
      <div class="mmts-drawer__header">
        <div class="mmts-drawer__title">
          <span class="mmts-drawer__glyph">${knightGlyphSvg(16)}</span>
          <span>Grandmaster Studio</span>
        </div>
        <button type="button" class="mmts-icon-btn" id="mmts-chess-close" aria-label="Close Grandmaster Studio">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>
        </button>
      </div>
      <div class="mmts-tabs mmts-tabs--4" role="tablist" aria-label="Grandmaster Studio tools">
        <button type="button" role="tab" id="mmts-tab-play" aria-controls="mmts-chess-panel" class="mmts-tab ${this.activeTab === "play" ? "is-active" : ""}" aria-selected="${this.activeTab === "play" ? "true" : "false"}">Play</button>
        <button type="button" role="tab" id="mmts-tab-tactics" aria-controls="mmts-chess-panel" class="mmts-tab ${this.activeTab === "tactics" ? "is-active" : ""}" aria-selected="${this.activeTab === "tactics" ? "true" : "false"}">Tactics</button>
        <button type="button" role="tab" id="mmts-tab-vision" aria-controls="mmts-chess-panel" class="mmts-tab ${this.activeTab === "vision" ? "is-active" : ""}" aria-selected="${this.activeTab === "vision" ? "true" : "false"}">Vision</button>
        <button type="button" role="tab" id="mmts-tab-clock" aria-controls="mmts-chess-panel" class="mmts-tab ${this.activeTab === "clock" ? "is-active" : ""}" aria-selected="${this.activeTab === "clock" ? "true" : "false"}">Clock</button>
      </div>
    `;

    let bodyHtml = "";
    if (this.activeTab === "play") {
      const status = getGameStatus(this.gameState);
      const cap = getCapturedAndMaterial(this.gameState);
      const checkSq = findCheckedKingSquare(this.gameState.board, this.gameState.turn);
      const movesText = formatMoveHistory(this.gameState.history);
      const capW = cap.whiteCaptured.map((k) => CAPTURED_GLYPHS[k] || "").join("");
      const capB = cap.blackCaptured.map((k) => CAPTURED_GLYPHS[k] || "").join("");
      const matText =
        cap.diff === 0 ? "Equal" : cap.diff > 0 ? `W +${cap.diff}` : `B +${Math.abs(cap.diff)}`;

      const diffBtns = Object.entries(BOT_LEVELS)
        .map(
          ([key, cfg]) =>
            `<button type="button" class="mmts-seg-btn${this.botLevel === key ? " is-active" : ""}" data-diff="${key}" aria-pressed="${this.botLevel === key ? "true" : "false"}">${cfg.label}</button>`,
        )
        .join("");

      const statusKind = status.over ? "success" : status.inCheck ? "error" : "info";
      const statusMsg = this.botThinking ? "Bot thinking..." : status.reason;

      bodyHtml = `
        <div class="mmts-drawer__body" id="mmts-chess-panel" role="tabpanel" aria-labelledby="mmts-tab-play">
          <div class="mmts-puzzle-meta">
            <div class="mmts-seg-row mmts-seg-row--compact" role="group" aria-label="Bot difficulty">${diffBtns}</div>
            <span class="mmts-turn-tag">${this.gameStats.w}W · ${this.gameStats.d}D · ${this.gameStats.l}L</span>
          </div>
          <div class="mmts-play-side-row">
            <div class="mmts-seg-row mmts-seg-row--compact" role="group" aria-label="Play as">
              <button type="button" class="mmts-seg-btn${this.playerColor === "w" ? " is-active" : ""}" data-side="w" aria-pressed="${this.playerColor === "w" ? "true" : "false"}">White</button>
              <button type="button" class="mmts-seg-btn${this.playerColor === "b" ? " is-active" : ""}" data-side="b" aria-pressed="${this.playerColor === "b" ? "true" : "false"}">Black</button>
            </div>
            <span class="mmts-captured-bar" aria-label="Material advantage">${capW || capB ? `${capW}${capW && capB ? " | " : ""}${capB} · ` : ""}${matText}</span>
          </div>
          <div class="mmts-board" role="group" aria-label="Playable chessboard vs bot">
            ${this.renderBoardSquares({
              board: this.gameState.board,
              flipped: this.gameFlipped,
              selectedSq: this.gameSelected,
              legalTargets: this.gameLegalTargets,
              lastMove: this.gameState.lastMove,
              checkSq,
              showLabels: true,
            })}
          </div>
          <div class="mmts-status mmts-status--${statusKind}" role="status" aria-live="polite">${statusMsg}</div>
          <div class="mmts-moves-strip" aria-label="Move history">${movesText || "Make your opening move."}</div>
          <div class="mmts-btn-row">
            <button type="button" class="mmts-btn" id="mmts-play-undo"${this.gameState.undoStack.length === 0 ? " disabled" : ""}>Undo</button>
            <button type="button" class="mmts-btn" id="mmts-play-flip">Flip</button>
            <button type="button" class="mmts-btn mmts-btn--primary" id="mmts-play-new">New Game</button>
          </div>
        </div>
      `;
    } else if (this.activeTab === "tactics") {
      const puzzle = CHESS_PUZZLES[this.puzzleIndex];
      const isSolvedEver = this.solvedSet.has(puzzle.id);
      const flipped = puzzle.turn === "b";
      bodyHtml = `
        <div class="mmts-drawer__body" id="mmts-chess-panel" role="tabpanel" aria-labelledby="mmts-tab-tactics">
          <div class="mmts-puzzle-meta">
            <div>
              <div class="mmts-puzzle-title">${puzzle.title}</div>
              <div class="mmts-puzzle-sub">#${this.puzzleIndex + 1}/${CHESS_PUZZLES.length} · ${puzzle.motif}${isSolvedEver ? " · Solved" : ""}</div>
            </div>
            <span class="mmts-turn-tag">${this.solvedSet.size}/${CHESS_PUZZLES.length} · Streak ${this.tacticsStreak}</span>
          </div>
          <div class="mmts-seg-row" role="group" aria-label="Puzzle filter">
            <button type="button" class="mmts-seg-btn${this.tacticsFilter === "all" ? " is-active" : ""}" data-tactics-filter="all" aria-pressed="${this.tacticsFilter === "all" ? "true" : "false"}">All (${CHESS_PUZZLES.length})</button>
            <button type="button" class="mmts-seg-btn${this.tacticsFilter === "unsolved" ? " is-active" : ""}" data-tactics-filter="unsolved" aria-pressed="${this.tacticsFilter === "unsolved" ? "true" : "false"}">Unsolved (${Math.max(0, CHESS_PUZZLES.length - this.solvedSet.size)})</button>
          </div>
          <div class="mmts-board" role="group" aria-label="Chessboard for ${puzzle.title}">
            ${this.renderBoardSquares({
              board: this.boardState,
              flipped,
              selectedSq: this.selectedSquare,
              legalTargets: this.tacticsLegalTargets,
              hintSq: this.hintShown ? puzzle.from : null,
              solvedSq: this.solvedCurrent ? this.solvedToSquare || puzzle.to : null,
              showLabels: true,
            })}
          </div>
          <div class="mmts-status mmts-status--${this.statusKind}" role="status" aria-live="polite">
            ${this.statusMessage}${this.hintShown ? ` Hint: ${puzzle.hint}` : ""}
          </div>
          <div class="mmts-btn-row">
            <button type="button" class="mmts-btn" id="mmts-chess-prev">Prev</button>
            <button type="button" class="mmts-btn" id="mmts-chess-hint">${this.hintShown ? "Hint On" : "Hint"}</button>
            <button type="button" class="mmts-btn" id="mmts-chess-shuffle">Shuffle</button>
            <button type="button" class="mmts-btn mmts-btn--primary" id="mmts-chess-next">Next</button>
          </div>
        </div>
      `;
    } else if (this.activeTab === "vision") {
      const acc = this.visionAttempts > 0 ? Math.round((this.visionScore / this.visionAttempts) * 100) : 0;
      bodyHtml = `
        <div class="mmts-drawer__body" id="mmts-chess-panel" role="tabpanel" aria-labelledby="mmts-tab-vision">
          <div class="mmts-vision-bar">
            <div class="mmts-vision-target">${this.visionActive ? `Find <strong>${this.visionTarget}</strong>` : "Coordinate Drill"}</div>
            <div class="mmts-vision-meta">
              <span id="mmts-vision-time">${this.visionRemainingSec}s</span>
              <span>Score ${this.visionScore}</span>
              <span>Best ${this.visionBest}</span>
            </div>
          </div>
          <div class="mmts-board" role="group" aria-label="Coordinate vision trainer board">
            ${this.renderBoardSquares({
              board: null,
              flipped: this.visionFlipped,
              showLabels: this.visionShowLabels,
              flashSq: this.visionLastFlashSq,
              flashKind: this.visionLastFlashKind,
            })}
          </div>
          <div class="mmts-status mmts-status--info" role="status" aria-live="polite">
            ${this.visionStatus}${this.visionAttempts > 0 ? ` (${acc}% acc)` : ""}
          </div>
          <div class="mmts-btn-row">
            <button type="button" class="mmts-btn mmts-btn--primary" id="mmts-vision-toggle">${this.visionActive ? "Stop" : "Start 30s"}</button>
            <button type="button" class="mmts-btn" id="mmts-vision-labels">Labels: ${this.visionShowLabels ? "On" : "Off"}</button>
            <button type="button" class="mmts-btn" id="mmts-vision-side">${this.visionFlipped ? "Black" : "White"}</button>
          </div>
        </div>
      `;
    } else {
      const modeSwitch = `
        <div class="mmts-seg-row" role="group" aria-label="Clock mode">
          <button type="button" class="mmts-seg-btn${this.clockMode === "focus" ? " is-active" : ""}" data-clock-mode="focus" aria-pressed="${this.clockMode === "focus" ? "true" : "false"}">Focus</button>
          <button type="button" class="mmts-seg-btn${this.clockMode === "blitz" ? " is-active" : ""}" data-clock-mode="blitz" aria-pressed="${this.clockMode === "blitz" ? "true" : "false"}">2P Blitz</button>
        </div>
      `;
      if (this.clockMode === "focus") {
        const presetButtons = FOCUS_PRESETS_MIN.map((m) => {
          const active = this.clockDurationSec === m * 60;
          return `<button type="button" class="mmts-seg-btn${active ? " is-active" : ""}" data-min="${m}" aria-pressed="${active ? "true" : "false"}">${m}m</button>`;
        }).join("");
        bodyHtml = `
          <div class="mmts-drawer__body" id="mmts-chess-panel" role="tabpanel" aria-labelledby="mmts-tab-clock">
            ${modeSwitch}
            <div class="mmts-clock-face">
              <div class="mmts-clock-label">${this.clockDone ? "Time complete" : this.clockRunning ? "Focus clock running" : "Ready"}</div>
              <div class="mmts-clock-readout" id="mmts-clock-readout">${formatClockMMSS(this.clockRemainingSec)}</div>
              <div class="mmts-clock-sub">Mirrors to the corner DGT clock while running.</div>
            </div>
            <div class="mmts-seg-row" role="group" aria-label="Clock presets">${presetButtons}</div>
            <div class="mmts-btn-row">
              <button type="button" class="mmts-btn mmts-btn--primary" id="mmts-clock-toggle">${this.clockRunning ? "Pause" : this.clockRemainingSec === 0 ? "Restart" : "Start"}</button>
              <button type="button" class="mmts-btn" id="mmts-clock-reset">Reset</button>
            </div>
          </div>
        `;
      } else {
        const blitzPresets = BLITZ_PRESETS.map((p) => {
          const active = this.blitzPresetId === p.id;
          return `<button type="button" class="mmts-seg-btn${active ? " is-active" : ""}" data-blitz="${p.id}" aria-pressed="${active ? "true" : "false"}">${p.label}</button>`;
        }).join("");
        const bState =
          this.blitzFlagged === "b"
            ? "Flagged"
            : this.blitzRunning && this.blitzTurn === "b"
              ? "Active (tap)"
              : !this.blitzStarted
                ? "Tap to start White"
                : "Waiting";
        const wState =
          this.blitzFlagged === "w"
            ? "Flagged"
            : this.blitzRunning && this.blitzTurn === "w"
              ? "Active (tap)"
              : !this.blitzStarted
                ? "White ready"
                : "Waiting";
        bodyHtml = `
          <div class="mmts-drawer__body" id="mmts-chess-panel" role="tabpanel" aria-labelledby="mmts-tab-clock">
            ${modeSwitch}
            <div class="mmts-seg-row" role="group" aria-label="Blitz time controls">${blitzPresets}</div>
            <div class="mmts-blitz-stack">
              <button type="button" id="mmts-blitz-black" class="mmts-blitz-pad${this.blitzTurn === "b" && this.blitzRunning ? " is-active" : ""}${this.blitzFlagged === "b" ? " is-flagged" : ""}">
                <span class="mmts-blitz-meta"><span>Black</span><span>${bState} · ${this.blitzBlackMoves} moves</span></span>
                <strong class="mmts-blitz-time" id="mmts-blitz-black-time">${formatBlitzMMSS(this.blitzBlackSec)}</strong>
              </button>
              <button type="button" id="mmts-blitz-white" class="mmts-blitz-pad${this.blitzTurn === "w" && this.blitzRunning ? " is-active" : ""}${this.blitzFlagged === "w" ? " is-flagged" : ""}">
                <span class="mmts-blitz-meta"><span>White</span><span>${wState} · ${this.blitzWhiteMoves} moves</span></span>
                <strong class="mmts-blitz-time" id="mmts-blitz-white-time">${formatBlitzMMSS(this.blitzWhiteSec)}</strong>
              </button>
            </div>
            <div class="mmts-btn-row">
              <button type="button" class="mmts-btn mmts-btn--primary" id="mmts-blitz-pause"${this.blitzFlagged ? " disabled" : ""}>${this.blitzRunning ? "Pause" : this.blitzStarted ? "Resume" : "Start"}</button>
              <button type="button" class="mmts-btn" id="mmts-blitz-reset">Reset</button>
            </div>
          </div>
        `;
      }
    }

    this.drawerEl.innerHTML = `${headerHtml}${bodyHtml}`;

    this.drawerEl.querySelector("#mmts-chess-close")?.addEventListener("click", () => this.closeDrawer(true));
    for (const tab of ["play", "tactics", "vision", "clock"]) {
      this.drawerEl.querySelector(`#mmts-tab-${tab}`)?.addEventListener("click", () => {
        if (this.activeTab !== tab) {
          this.activeTab = tab;
          this.renderDrawer();
        }
      });
    }

    if (this.activeTab === "play") {
      this.drawerEl.querySelectorAll("[data-diff]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const level = btn.getAttribute("data-diff");
          if (!level || !BOT_LEVELS[level]) return;
          this.botLevel = level;
          this.renderDrawer();
        });
      });
      this.drawerEl.querySelectorAll("[data-side]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const side = btn.getAttribute("data-side");
          if (side === "w" || side === "b") {
            this.startNewGame(side);
          }
        });
      });
      this.drawerEl.querySelectorAll(".mmts-sq").forEach((btn) => {
        btn.addEventListener("click", () => this.handlePlaySquareClick(btn.getAttribute("data-sq")));
      });
      this.drawerEl.querySelector("#mmts-play-undo")?.addEventListener("click", () => this.undoGameMove());
      this.drawerEl.querySelector("#mmts-play-flip")?.addEventListener("click", () => {
        this.gameFlipped = !this.gameFlipped;
        this.renderDrawer();
      });
      this.drawerEl.querySelector("#mmts-play-new")?.addEventListener("click", () => this.startNewGame(this.playerColor));
    } else if (this.activeTab === "tactics") {
      this.drawerEl.querySelectorAll("[data-tactics-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const f = btn.getAttribute("data-tactics-filter");
          if (f !== "all" && f !== "unsolved") return;
          this.tacticsFilter = f;
          const allowed = this.getFilteredIndices();
          if (!allowed.includes(this.puzzleIndex)) {
            this.loadPuzzle(allowed[0]);
          }
          this.renderDrawer();
        });
      });
      this.drawerEl.querySelectorAll(".mmts-sq").forEach((btn) => {
        btn.addEventListener("click", () => this.handleTacticsSquareClick(btn.getAttribute("data-sq")));
      });
      this.drawerEl.querySelector("#mmts-chess-prev")?.addEventListener("click", () => this.stepPuzzle(-1));
      this.drawerEl.querySelector("#mmts-chess-next")?.addEventListener("click", () => this.stepPuzzle(1));
      this.drawerEl.querySelector("#mmts-chess-shuffle")?.addEventListener("click", () => this.shufflePuzzle());
      this.drawerEl.querySelector("#mmts-chess-hint")?.addEventListener("click", () => {
        this.hintShown = true;
        this.renderDrawer();
      });
    } else if (this.activeTab === "vision") {
      this.drawerEl.querySelectorAll(".mmts-sq").forEach((btn) => {
        btn.addEventListener("click", () => this.handleVisionSquareClick(btn.getAttribute("data-sq")));
      });
      this.drawerEl.querySelector("#mmts-vision-toggle")?.addEventListener("click", () => {
        if (this.visionActive) this.stopVision();
        else this.startVision();
      });
      this.drawerEl.querySelector("#mmts-vision-labels")?.addEventListener("click", () => {
        this.visionShowLabels = !this.visionShowLabels;
        this.renderDrawer();
      });
      this.drawerEl.querySelector("#mmts-vision-side")?.addEventListener("click", () => {
        this.visionFlipped = !this.visionFlipped;
        this.renderDrawer();
      });
    } else {
      this.drawerEl.querySelectorAll("[data-clock-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const m = btn.getAttribute("data-clock-mode");
          if (m !== "focus" && m !== "blitz") return;
          this.clockMode = m;
          this.renderDrawer();
        });
      });
      if (this.clockMode === "focus") {
        this.drawerEl.querySelectorAll("[data-min]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const mins = Number(btn.getAttribute("data-min"));
            if (!Number.isFinite(mins) || mins <= 0) return;
            this.clockRunning = false;
            this.clockEndAtMs = null;
            this.clockDone = false;
            this.clockDurationSec = mins * 60;
            this.clockRemainingSec = mins * 60;
            this.updateDock();
            this.renderDrawer();
          });
        });
        this.drawerEl.querySelector("#mmts-clock-toggle")?.addEventListener("click", () => {
          if (this.clockRunning) {
            this.clockRunning = false;
            this.clockEndAtMs = null;
          } else {
            if (this.clockRemainingSec === 0) {
              this.clockRemainingSec = this.clockDurationSec;
            }
            this.clockDone = false;
            this.clockRunning = true;
            this.clockEndAtMs = Date.now() + this.clockRemainingSec * 1000;
          }
          this.updateDock();
          this.renderDrawer();
        });
        this.drawerEl.querySelector("#mmts-clock-reset")?.addEventListener("click", () => {
          this.clockRunning = false;
          this.clockEndAtMs = null;
          this.clockDone = false;
          this.clockRemainingSec = this.clockDurationSec;
          this.updateDock();
          this.renderDrawer();
        });
      } else {
        this.drawerEl.querySelectorAll("[data-blitz]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-blitz");
            const preset = BLITZ_PRESETS.find((p) => p.id === id);
            if (!preset) return;
            this.resetBlitz(preset.baseSec, preset.incSec, preset.id);
          });
        });
        this.drawerEl.querySelector("#mmts-blitz-black")?.addEventListener("click", () => this.pressBlitzPad("b"));
        this.drawerEl.querySelector("#mmts-blitz-white")?.addEventListener("click", () => this.pressBlitzPad("w"));
        this.drawerEl.querySelector("#mmts-blitz-pause")?.addEventListener("click", () => {
          if (this.blitzFlagged) return;
          if (!this.blitzStarted) {
            this.startBlitz();
            return;
          }
          if (this.blitzRunning) {
            this.blitzRunning = false;
            this.blitzLastTickMs = null;
          } else {
            this.blitzRunning = true;
            this.blitzLastTickMs = Date.now();
          }
          this.updateDock();
          this.renderDrawer();
        });
        this.drawerEl.querySelector("#mmts-blitz-reset")?.addEventListener("click", () => this.resetBlitz());
      }
    }

    this.restoreFocusSelector(prevFocus);
  }

  destroy() {
    this.clearBotTimer();
    if (this.visionFlashTimer !== null) {
      window.clearTimeout(this.visionFlashTimer);
      this.visionFlashTimer = null;
    }
    if (this.tickTimer !== null) {
      window.clearInterval(this.tickTimer);
      this.tickTimer = null;
    }
    document.removeEventListener("keydown", this.onKeyDownBound);
    this.dockEl?.remove();
    this.drawerEl?.remove();
    this.dockEl = null;
    this.dockBtn = null;
    this.dockTimeEl = null;
    this.dockBadgeEl = null;
    this.drawerEl = null;
    this.isOpen = false;
  }
}
