import { CHESS_SOLVED_STORAGE_KEY } from "./config.js";
import {
  CHESS_PUZZLES,
  FILES,
  coordsToSquare,
  describePiece,
  evaluatePuzzleMove,
  knightGlyphSvg,
  parseFenBoard,
  pieceColor,
  renderPieceSvg,
} from "./chess-puzzles.js";

const FOCUS_PRESETS_MIN = [3, 5, 15, 25];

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

function formatClockMMSS(totalSeconds) {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatLocalHHMM(now = new Date()) {
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

export class ChessWidget {
  constructor() {
    this.isOpen = false;
    this.activeTab = "tactics";
    this.puzzleIndex = 0;
    this.selectedSquare = null;
    this.hintShown = false;
    this.solvedSet = loadSolvedSet();
    this.statusMessage = "";
    this.statusKind = "info";
    this.solvedCurrent = false;
    this.solvedToSquare = null;
    this.boardState = null;

    this.clockDurationSec = 5 * 60;
    this.clockRemainingSec = 5 * 60;
    this.clockRunning = false;
    this.clockEndAtMs = null;
    this.clockDone = false;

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
      <button type="button" class="mmts-dock-btn mmts-dock-btn--chess" aria-expanded="false" aria-controls="mmts-chess-drawer" aria-label="Open Chess Clock and Tactics Studio">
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
    this.drawerEl.setAttribute("aria-label", "Chess Clock and Tactics Studio");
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
      if (this.clockRunning && this.clockEndAtMs !== null) {
        const nextRemaining = Math.max(0, Math.ceil((this.clockEndAtMs - Date.now()) / 1000));
        this.clockRemainingSec = nextRemaining;
        if (nextRemaining === 0) {
          this.clockRunning = false;
          this.clockEndAtMs = null;
          this.clockDone = true;
          if (this.isOpen && this.activeTab === "clock") {
            this.renderDrawer();
          }
        } else if (this.isOpen && this.activeTab === "clock") {
          const readout = this.drawerEl?.querySelector("#mmts-clock-readout");
          if (readout) readout.textContent = formatClockMMSS(this.clockRemainingSec);
        }
      }
      this.updateDock();
    }, 1000);
  }

  updateTheme() {
    if (this.isOpen) {
      this.renderDrawer();
    }
  }

  updateDock() {
    if (!this.dockTimeEl || !this.dockBadgeEl) return;
    if (this.clockRunning) {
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

  loadPuzzle(index) {
    const safeIdx = ((index % CHESS_PUZZLES.length) + CHESS_PUZZLES.length) % CHESS_PUZZLES.length;
    this.puzzleIndex = safeIdx;
    const puzzle = CHESS_PUZZLES[safeIdx];
    this.boardState = parseFenBoard(puzzle.fen);
    this.selectedSquare = null;
    this.hintShown = false;
    this.solvedCurrent = false;
    this.solvedToSquare = null;
    this.statusKind = "info";
    this.statusMessage = `${puzzle.turn === "w" ? "White" : "Black"} to move. Find mate in 1.`;
  }

  handleSquareClick(square) {
    const puzzle = CHESS_PUZZLES[this.puzzleIndex];
    if (this.solvedCurrent) {
      return;
    }
    const col = FILES.indexOf(square[0]);
    const row = 8 - Number(square[1]);
    const piece = this.boardState[row]?.[col] || null;

    if (!this.selectedSquare) {
      if (piece && pieceColor(piece) === puzzle.turn) {
        this.selectedSquare = square;
        this.statusKind = "info";
        this.statusMessage = `Selected ${describePiece(piece)} on ${square}. Choose destination.`;
        this.renderDrawer();
      }
      return;
    }

    if (this.selectedSquare === square) {
      this.selectedSquare = null;
      this.statusKind = "info";
      this.statusMessage = `${puzzle.turn === "w" ? "White" : "Black"} to move. Find mate in 1.`;
      this.renderDrawer();
      return;
    }

    if (piece && pieceColor(piece) === puzzle.turn) {
      this.selectedSquare = square;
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
      this.solvedCurrent = true;
      this.solvedToSquare = result.toSq || square;
      this.statusKind = "success";
      this.statusMessage = result.reason;
      this.solvedSet.add(puzzle.id);
      saveSolvedSet(this.solvedSet);
      this.updateDock();
    } else {
      this.selectedSquare = null;
      this.statusKind = "error";
      this.statusMessage = result.reason;
    }
    this.renderDrawer();
  }

  captureFocusSelector() {
    const el = document.activeElement;
    if (!el || !this.drawerEl || !this.drawerEl.contains(el)) return null;
    if (el.id) return `#${el.id}`;
    const sq = el.getAttribute("data-sq");
    if (sq) return `.mmts-sq[data-sq="${sq}"]`;
    const min = el.getAttribute("data-min");
    if (min) return `.mmts-seg-btn[data-min="${min}"]`;
    return null;
  }

  restoreFocusSelector(selector) {
    if (!selector || !this.drawerEl || !this.isOpen) return;
    const target = this.drawerEl.querySelector(selector);
    if (target && !target.disabled && typeof target.focus === "function") {
      target.focus();
    }
  }

  renderDrawer() {
    if (!this.drawerEl) return;
    const prevFocus = this.captureFocusSelector();
    const puzzle = CHESS_PUZZLES[this.puzzleIndex];
    const isSolvedEver = this.solvedSet.has(puzzle.id);

    const headerHtml = `
      <div class="mmts-drawer__header">
        <div class="mmts-drawer__title">
          <span class="mmts-drawer__glyph">${knightGlyphSvg(16)}</span>
          <span>Grandmaster Studio</span>
        </div>
        <button type="button" class="mmts-icon-btn" id="mmts-chess-close" aria-label="Close Chess Studio">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>
        </button>
      </div>
      <div class="mmts-tabs" role="tablist" aria-label="Chess Studio tools">
        <button type="button" role="tab" id="mmts-tab-tactics" aria-controls="mmts-chess-panel" class="mmts-tab ${this.activeTab === "tactics" ? "is-active" : ""}" aria-selected="${this.activeTab === "tactics" ? "true" : "false"}">Tactics (${this.solvedSet.size}/${CHESS_PUZZLES.length})</button>
        <button type="button" role="tab" id="mmts-tab-clock" aria-controls="mmts-chess-panel" class="mmts-tab ${this.activeTab === "clock" ? "is-active" : ""}" aria-selected="${this.activeTab === "clock" ? "true" : "false"}">Focus Clock</button>
      </div>
    `;

    let bodyHtml = "";
    if (this.activeTab === "tactics") {
      const flipped = puzzle.turn === "b";
      const rowsOrder = flipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];
      const colsOrder = flipped ? [7, 6, 5, 4, 3, 2, 1, 0] : [0, 1, 2, 3, 4, 5, 6, 7];

      const squaresHtml = [];
      for (let ri = 0; ri < 8; ri += 1) {
        const r = rowsOrder[ri];
        for (let ci = 0; ci < 8; ci += 1) {
          const c = colsOrder[ci];
          const sq = coordsToSquare(r, c);
          const isLight = (r + c) % 2 === 0;
          const piece = this.boardState[r][c];
          const isSelected = this.selectedSquare === sq;
          const isHint = this.hintShown && sq === puzzle.from;
          const isSolvedTarget = this.solvedCurrent && sq === (this.solvedToSquare || puzzle.to);
          const rankLabel = ci === 0 ? `<span class="mmts-sq-rank" aria-hidden="true">${8 - r}</span>` : "";
          const fileLabel = ri === 7 ? `<span class="mmts-sq-file" aria-hidden="true">${FILES[c]}</span>` : "";
          const label = piece ? `${sq}: ${describePiece(piece)}` : `${sq}: empty`;
          squaresHtml.push(`
            <button
              type="button"
              class="mmts-sq ${isLight ? "is-light" : "is-dark"}${isSelected ? " is-selected" : ""}${isHint ? " is-hint" : ""}${isSolvedTarget ? " is-solved-target" : ""}"
              data-sq="${sq}"
              aria-label="${label}"
              aria-pressed="${isSelected ? "true" : "false"}"
            >${rankLabel}${fileLabel}${renderPieceSvg(piece)}</button>
          `);
        }
      }

      bodyHtml = `
        <div class="mmts-drawer__body" id="mmts-chess-panel" role="tabpanel" aria-labelledby="mmts-tab-tactics">
          <div class="mmts-puzzle-meta">
            <div>
              <div class="mmts-puzzle-title">${puzzle.title}</div>
              <div class="mmts-puzzle-sub">#${this.puzzleIndex + 1} · ${puzzle.motif}${isSolvedEver ? " · Solved" : ""}</div>
            </div>
            <span class="mmts-turn-tag">${puzzle.turn === "w" ? "White" : "Black"}</span>
          </div>
          <div class="mmts-board" role="group" aria-label="Chessboard for ${puzzle.title}">
            ${squaresHtml.join("")}
          </div>
          <div class="mmts-status mmts-status--${this.statusKind}" role="status" aria-live="polite">
            ${this.statusMessage}${this.hintShown ? ` Hint: ${puzzle.hint}` : ""}
          </div>
          <div class="mmts-btn-row">
            <button type="button" class="mmts-btn" id="mmts-chess-prev">Prev</button>
            <button type="button" class="mmts-btn" id="mmts-chess-hint">${this.hintShown ? "Hint shown" : "Hint"}</button>
            <button type="button" class="mmts-btn" id="mmts-chess-reset">Reset</button>
            <button type="button" class="mmts-btn mmts-btn--primary" id="mmts-chess-next">Next</button>
          </div>
        </div>
      `;
    } else {
      const presetButtons = FOCUS_PRESETS_MIN.map((m) => {
        const active = this.clockDurationSec === m * 60;
        return `<button type="button" class="mmts-seg-btn${active ? " is-active" : ""}" data-min="${m}" aria-pressed="${active ? "true" : "false"}">${m}m</button>`;
      }).join("");
      bodyHtml = `
        <div class="mmts-drawer__body" id="mmts-chess-panel" role="tabpanel" aria-labelledby="mmts-tab-clock">
          <div class="mmts-clock-face">
            <div class="mmts-clock-label">${this.clockDone ? "Time complete" : this.clockRunning ? "Focus clock running" : "Ready"}</div>
            <div class="mmts-clock-readout" id="mmts-clock-readout">${formatClockMMSS(this.clockRemainingSec)}</div>
            <div class="mmts-clock-sub">Mirrors to the corner DGT clock while running.</div>
          </div>
          <div class="mmts-seg-row" role="group" aria-label="Clock presets">
            ${presetButtons}
          </div>
          <div class="mmts-btn-row">
            <button type="button" class="mmts-btn mmts-btn--primary" id="mmts-clock-toggle">${this.clockRunning ? "Pause" : this.clockRemainingSec === 0 ? "Restart" : "Start"}</button>
            <button type="button" class="mmts-btn" id="mmts-clock-reset">Reset</button>
          </div>
        </div>
      `;
    }

    this.drawerEl.innerHTML = `${headerHtml}${bodyHtml}`;

    this.drawerEl.querySelector("#mmts-chess-close")?.addEventListener("click", () => this.closeDrawer(true));
    this.drawerEl.querySelector("#mmts-tab-tactics")?.addEventListener("click", () => {
      this.activeTab = "tactics";
      this.renderDrawer();
    });
    this.drawerEl.querySelector("#mmts-tab-clock")?.addEventListener("click", () => {
      this.activeTab = "clock";
      this.renderDrawer();
    });

    if (this.activeTab === "tactics") {
      this.drawerEl.querySelectorAll(".mmts-sq").forEach((btn) => {
        btn.addEventListener("click", () => this.handleSquareClick(btn.getAttribute("data-sq")));
      });
      this.drawerEl.querySelector("#mmts-chess-prev")?.addEventListener("click", () => {
        this.loadPuzzle(this.puzzleIndex - 1);
        this.renderDrawer();
      });
      this.drawerEl.querySelector("#mmts-chess-next")?.addEventListener("click", () => {
        this.loadPuzzle(this.puzzleIndex + 1);
        this.renderDrawer();
      });
      this.drawerEl.querySelector("#mmts-chess-reset")?.addEventListener("click", () => {
        this.loadPuzzle(this.puzzleIndex);
        this.renderDrawer();
      });
      this.drawerEl.querySelector("#mmts-chess-hint")?.addEventListener("click", () => {
        this.hintShown = true;
        this.renderDrawer();
      });
    } else {
      this.drawerEl.querySelectorAll(".mmts-seg-btn").forEach((btn) => {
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
    }

    this.restoreFocusSelector(prevFocus);
  }

  destroy() {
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
