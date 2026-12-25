import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import {
  MOTION_MODES,
  PLUGIN_ID,
  STYLE_ELEMENT_ID,
  THEME_PRESETS,
  THEME_REGISTRY,
  USER_SETTINGS_PREF_CATEGORY,
} from "../src/config.js";
import { resolveThemeConfig } from "../src/resolver.js";
import {
  CHESS_PUZZLES,
  applyBoardMove,
  evaluatePuzzleMove,
  hasAnyLegalMove,
  isCheckmate,
  isInCheck,
  isPseudoLegalMove,
  parseFenBoard,
  pieceColor,
  squareToCoords,
} from "../src/chess-puzzles.js";
import { computeHolidayCountdown } from "../src/christmas-widget.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function relLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fg, bg) {
  const l1 = relLuminance(fg);
  const l2 = relLuminance(bg);
  const [hi, lo] = l1 >= l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

test("plugin preference category stays within Mattermost 32-char limit", () => {
  assert.equal(USER_SETTINGS_PREF_CATEGORY, `pp_${PLUGIN_ID}`);
  assert.ok(USER_SETTINGS_PREF_CATEGORY.length <= 32, `Length ${USER_SETTINGS_PREF_CATEGORY.length} > 32`);
});

test("resolveThemeConfig defaults cleanly to zero-impact default", () => {
  assert.equal(resolveThemeConfig(null).preset, THEME_PRESETS.DEFAULT);
  assert.equal(resolveThemeConfig(null).entry, null);
  assert.equal(resolveThemeConfig({}).preset, THEME_PRESETS.DEFAULT);

  const corruptState = {
    entities: {
      preferences: {
        myPreferences: {
          [`${USER_SETTINGS_PREF_CATEGORY}--theme_preset`]: { value: "invalid-theme" },
          [`${USER_SETTINGS_PREF_CATEGORY}--ambient_motion`]: { value: "bogus" },
        },
      },
    },
  };
  const cfg = resolveThemeConfig(corruptState);
  assert.equal(cfg.preset, THEME_PRESETS.DEFAULT);
  assert.equal(cfg.effectiveMotion, MOTION_MODES.FULL);
});

test("resolveThemeConfig honors valid preset and prefers-reduced-motion", () => {
  const state = {
    entities: {
      preferences: {
        myPreferences: {
          [`${USER_SETTINGS_PREF_CATEGORY}--theme_preset`]: { value: "christmas-dark" },
          [`${USER_SETTINGS_PREF_CATEGORY}--ambient_motion`]: { value: "full" },
        },
      },
    },
  };
  const normal = resolveThemeConfig(state, { prefersReducedMotion: false });
  assert.equal(normal.preset, "christmas-dark");
  assert.equal(normal.effectiveMotion, "full");
  assert.equal(normal.entry.family, "christmas");
  assert.equal(normal.entry.polarity, "dark");

  const reduced = resolveThemeConfig(state, { prefersReducedMotion: true });
  assert.equal(reduced.preset, "christmas-dark");
  assert.equal(reduced.effectiveMotion, "static");
});

test("all 12 chess puzzles are mathematically verified Mate-in-1 positions", () => {
  assert.equal(CHESS_PUZZLES.length, 12);
  const seenIds = new Set();
  for (const p of CHESS_PUZZLES) {
    assert.ok(!seenIds.has(p.id), `Duplicate puzzle id: ${p.id}`);
    seenIds.add(p.id);

    const board = parseFenBoard(p.fen);
    const from = squareToCoords(p.from);
    const to = squareToCoords(p.to);
    assert.ok(from && to, `Invalid coords in ${p.id}`);

    const piece = board[from.row][from.col];
    assert.ok(piece, `No piece on ${p.from} in ${p.id}`);
    assert.equal(pieceColor(piece), p.turn, `Wrong turn piece in ${p.id}`);
    const enemy = p.turn === "w" ? "b" : "w";
    assert.equal(isInCheck(board, p.turn), false, `Mover starts in check in ${p.id}`);
    assert.equal(isInCheck(board, enemy), false, `Opponent illegally starts in check in ${p.id}`);
    assert.equal(
      isPseudoLegalMove(board, from.row, from.col, to.row, to.col, p.turn, false),
      true,
      `Solution move ${p.from}->${p.to} illegal in ${p.id}`,
    );

    const after = applyBoardMove(board, from.row, from.col, to.row, to.col);
    assert.equal(isInCheck(after, p.turn), false, `Mover left own king in check in ${p.id}`);
    assert.equal(isInCheck(after, enemy), true, `Enemy not in check after ${p.san} in ${p.id}`);
    assert.equal(hasAnyLegalMove(after, enemy), false, `Enemy has escape move after ${p.san} in ${p.id}`);
    assert.equal(isCheckmate(after, enemy), true, `Not checkmate in ${p.id}`);

    // Verify strictly unique Mate-in-1 move
    const mateMoves = [];
    for (let fr = 0; fr < 8; fr += 1) {
      for (let fc = 0; fc < 8; fc += 1) {
        const pc = board[fr][fc];
        if (!pc || pieceColor(pc) !== p.turn) continue;
        for (let tr = 0; tr < 8; tr += 1) {
          for (let tc = 0; tc < 8; tc += 1) {
            if (!isPseudoLegalMove(board, fr, fc, tr, tc, p.turn, false)) continue;
            const nextB = applyBoardMove(board, fr, fc, tr, tc);
            if (!isInCheck(nextB, p.turn) && isCheckmate(nextB, enemy)) {
              mateMoves.push(`${fr},${fc}->${tr},${tc}`);
            }
          }
        }
      }
    }
    assert.equal(mateMoves.length, 1, `Expected 1 unique mate-in-1 in ${p.id}, found ${mateMoves.length}: ${mateMoves.join(" ")}`);

    const evalOk = evaluatePuzzleMove(p, p.from, p.to);
    assert.equal(evalOk.solved, true, `evaluatePuzzleMove failed for ${p.id}`);
    assert.equal(evaluatePuzzleMove(p, p.to, p.from).solved, false);
  }
});

test("computeHolidayCountdown handles Dec 24, Dec 25, Dec 26, and Jan 1", () => {
  const dec24 = computeHolidayCountdown(new Date(2026, 11, 24, 12, 0, 0));
  assert.equal(dec24.isChristmasDay, false);
  assert.equal(dec24.xmasDays, 0);
  assert.equal(dec24.xmasHours, 12);
  assert.equal(dec24.dockLabel, "Xmas 12h");

  const dec25 = computeHolidayCountdown(new Date(2026, 11, 25, 9, 0, 0));
  assert.equal(dec25.isChristmasDay, true);
  assert.equal(dec25.dockLabel, "Dec 25");

  const dec26 = computeHolidayCountdown(new Date(2026, 11, 26, 0, 0, 0));
  assert.equal(dec26.isChristmasDay, false);
  assert.equal(dec26.xmasDays, 364);
  assert.equal(dec26.nyDays, 6);
  assert.equal(dec26.dockLabel, "NY 6d");

  const dec31 = computeHolidayCountdown(new Date(2026, 11, 31, 12, 0, 0));
  assert.equal(dec31.nyDays, 0);
  assert.equal(dec31.nyHours, 12);
  assert.equal(dec31.dockLabel, "NY 12h");

  const jan1 = computeHolidayCountdown(new Date(2027, 0, 1, 10, 0, 0));
  assert.equal(jan1.isNewYearsDay, true);
  assert.equal(jan1.dockLabel, "Jan 1");
});

test("WCAG AA contrast ratios pass for all 4 custom theme palettes", () => {
  for (const [id, entry] of Object.entries(THEME_REGISTRY)) {
    const p = entry.palette;
    const textPairs = [
      ["text/canvas", p.text, p.canvas],
      ["textMuted/canvas", p.textMuted, p.canvas],
      ["text/bubbleOther", p.text, p.bubbleOther],
      ["textSelf/bubbleSelf", p.textSelf, p.bubbleSelf],
      ["link/canvas", p.link, p.canvas],
      ["linkSelf/bubbleSelf", p.linkSelf, p.bubbleSelf],
      ["sidebarText/sidebar", p.sidebarText, p.sidebar],
      ["sidebarMuted/sidebar", p.sidebarMuted, p.sidebar],
      ["buttonText/buttonBg", p.buttonText, p.buttonBg],
      ["unreadText/unreadBg", p.unreadText, p.unreadBg],
    ];
    for (const [label, fg, bg] of textPairs) {
      const ratio = contrastRatio(fg, bg);
      assert.ok(ratio >= 4.5, `${id} ${label} contrast ${ratio.toFixed(2)} < 4.5`);
    }
    assert.ok(contrastRatio(p.focusRing, p.canvas) >= 3.0, `${id} focusRing < 3.0`);
    assert.ok(contrastRatio(p.inputBorder, p.surface) >= 3.0, `${id} inputBorder < 3.0`);
  }
});

test("ThemeEngine enforces zero-impact default and clean teardown", async () => {
  // Minimal DOM mock for lifecycle testing without browser
  const elementsById = new Map();
  const bodyChildren = [];
  const headChildren = [];
  const htmlAttrs = new Map();

  function makeEl(tag) {
    const attrs = new Map();
    const el = {
      tagName: tag.toUpperCase(),
      id: "",
      className: "",
      textContent: "",
      innerHTML: "",
      hidden: false,
      style: {},
      classList: {
        add() {},
        remove() {},
        toggle() {},
      },
      setAttribute(k, v) {
        attrs.set(k, String(v));
        if (k === "id") {
          el.id = String(v);
          elementsById.set(el.id, el);
        }
      },
      getAttribute(k) {
        return attrs.get(k) ?? null;
      },
      hasAttribute(k) {
        return attrs.has(k);
      },
      removeAttribute(k) {
        attrs.delete(k);
      },
      querySelector() {
        return makeEl("button");
      },
      querySelectorAll() {
        return [];
      },
      addEventListener() {},
      focus() {},
      getContext() {
        return null;
      },
      appendChild(child) {
        if (child.id) elementsById.set(child.id, child);
        if (el === globalThis.document.head) headChildren.push(child);
        if (el === globalThis.document.body) bodyChildren.push(child);
        return child;
      },
      remove() {
        if (el.id) elementsById.delete(el.id);
        const hi = headChildren.indexOf(el);
        if (hi >= 0) headChildren.splice(hi, 1);
        const bi = bodyChildren.indexOf(el);
        if (bi >= 0) bodyChildren.splice(bi, 1);
      },
    };
    return el;
  }

  const prevDoc = globalThis.document;
  const prevWin = globalThis.window;
  globalThis.window = {
    innerWidth: 1440,
    innerHeight: 900,
    devicePixelRatio: 1,
    localStorage: { getItem: () => null, setItem: () => {} },
    setInterval: () => 1,
    clearInterval: () => {},
    requestAnimationFrame: () => 1,
    cancelAnimationFrame: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
  };
  globalThis.document = {
    hidden: false,
    head: makeEl("head"),
    body: makeEl("body"),
    documentElement: {
      setAttribute: (k, v) => htmlAttrs.set(k, String(v)),
      getAttribute: (k) => htmlAttrs.get(k) ?? null,
      hasAttribute: (k) => htmlAttrs.has(k),
      removeAttribute: (k) => htmlAttrs.delete(k),
    },
    createElement: (tag) => makeEl(tag),
    getElementById: (id) => {
      if (elementsById.has(id)) return elementsById.get(id);
      for (const el of headChildren) if (el.id === id) return el;
      for (const el of bodyChildren) if (el.id === id) return el;
      return null;
    },
    addEventListener: () => {},
    removeEventListener: () => {},
  };

  try {
    const { ThemeEngine } = await import("../src/theme-engine.js");
    const engine = new ThemeEngine("html[data-mm-theme] { color: red; }");

    // Default must mount 0 styles, 0 attrs, 0 DOM nodes
    engine.apply(resolveThemeConfig(null));
    assert.equal(headChildren.length, 0);
    assert.equal(bodyChildren.length, 0);
    assert.equal(htmlAttrs.size, 0);

    // Switch to Chess Dark -> mounts style + chess dock/drawer
    engine.apply({
      preset: "chess-dark",
      effectiveMotion: "full",
      entry: THEME_REGISTRY["chess-dark"],
    });
    assert.equal(headChildren.length, 1);
    assert.equal(headChildren[0].id, STYLE_ELEMENT_ID);
    assert.equal(htmlAttrs.get("data-mm-theme"), "chess-dark");
    assert.ok(bodyChildren.some((c) => c.id === "mmts-chess-dock"));

    // Switch to Christmas Dark -> tears down chess widget, mounts garland/canvas/dock/drawer
    engine.apply({
      preset: "christmas-dark",
      effectiveMotion: "full",
      entry: THEME_REGISTRY["christmas-dark"],
    });
    assert.equal(headChildren.length, 1);
    assert.equal(htmlAttrs.get("data-mm-theme"), "christmas-dark");
    assert.ok(!bodyChildren.some((c) => c.id === "mmts-chess-dock"));
    assert.ok(bodyChildren.some((c) => c.id === "mmts-xmas-garland"));
    assert.ok(bodyChildren.some((c) => c.id === "mmts-xmas-snow"));
    assert.ok(bodyChildren.some((c) => c.id === "mmts-xmas-dock"));

    // Switch back to default -> 0 styles, 0 attrs, 0 widget nodes
    engine.apply(resolveThemeConfig(null));
    assert.equal(headChildren.length, 0);
    assert.equal(bodyChildren.length, 0);
    assert.equal(htmlAttrs.size, 0);
  } finally {
    globalThis.document = prevDoc;
    globalThis.window = prevWin;
  }
});

test("static source guards: zero em dashes, zero post classList mutations, scoped CSS", () => {
  const filesToScan = [
    "README.md",
    "plugin.json",
    "preview/index.html",
    "src/config.js",
    "src/resolver.js",
    "src/chess-puzzles.js",
    "src/chess-widget.js",
    "src/christmas-widget.js",
    "src/theme-engine.js",
    "src/index.js",
    "src/styles/base-shell.css",
    "src/styles/chess.css",
    "src/styles/christmas.css",
    "src/styles/widgets.css",
    "scripts/build.mjs",
    "scripts/upload_plugin.py",
  ];
  for (const rel of filesToScan) {
    const content = fs.readFileSync(path.join(ROOT, rel), "utf-8");
    assert.ok(!content.includes("\u2014"), `Literal em dash found in ${rel}`);
    if (rel.startsWith("src/") && rel.endsWith(".js")) {
      assert.ok(!/postEl\.classList/.test(content), `postEl.classList found in ${rel}`);
    }
  }

  for (const cssRel of ["src/styles/base-shell.css", "src/styles/chess.css", "src/styles/christmas.css"]) {
    const raw = fs.readFileSync(path.join(ROOT, cssRel), "utf-8").replace(/\/\*[\s\S]*?\*\//g, "");
    const selectorLines = raw
      .split("{")
      .slice(0, -1)
      .map((chunk) => chunk.split("}").pop().trim())
      .filter((s) => s && !s.startsWith("@") && !s.startsWith("from") && !s.startsWith("to") && !/^\d+%$/.test(s));
    for (const group of selectorLines) {
      for (const sel of group.split(",")) {
        const t = sel.trim();
        if (!t) continue;
        assert.ok(
          t.startsWith("html[data-mm-theme") || t.startsWith("#mmts-") || t.startsWith(".mmts-"),
          `Unscoped selector '${t}' in ${cssRel}`,
        );
      }
    }
  }
});
