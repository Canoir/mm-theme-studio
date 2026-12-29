# Mattermost Theme Studio (`com.vahedi.theme-studio`)

Opt-in full Mattermost 12.x theme plugin offering handcrafted **Chess** and **Christmas** themes (each in Dark and Light variants) with a zero-impact **Default** mode.

- **Live Interactive Preview (zero install):** https://canoir.github.io/mm-theme-studio/
- **Download Release `v1.1.0` (`43.5 KB` `.tar.gz`):** https://github.com/Canoir/mm-theme-studio/releases/tag/v1.1.0

## Zero-Impact Default Guarantee

Every user starts on `default` (`Default (Standard Mattermost)`). While set to `default` (or unset/invalid):

- **0** `<style>` tags mounted in `<head>`
- **0** `data-mm-theme*` attributes added to `<html>`
- **0** overlay, garland, canvas, dock, or drawer DOM nodes mounted
- **0** `requestAnimationFrame` loops, intervals, or `MutationObserver` instances
- **0** mutations to Mattermost inline CSS variables or `body.classList`

Switching back from any custom theme to `default` cleanly tears down every style, attribute, timer, listener, and DOM element.

## Available Themes (Settings -> Custom Themes)

1. `default`: Standard Mattermost, untouched.
2. `chess-dark`: Grandmaster Obsidian (ebony canvas, inlaid chessboard weave, Staunton King corner crest, walnut sidebar with brass inlay, baize green self bubbles, brass checkered header inlay).
3. `chess-light`: Ivory Tournament Salon (sunlit ivory parchment, inlaid chessboard weave, espresso walnut sidebar, sage baize self bubbles, tournament emerald and walnut-gold accents).
4. `christmas-dark`: Midnight Pine & Hearth (winter-night slate, evergreen sidebar, pine self bubbles, candlelight gold and cranberry accents, snow-frosted message caps and corner filigree).
5. `christmas-light`: Frosted Chalet Morning (snow-linen canvas, alpine spruce sidebar, frosted-pine self bubbles, holly cranberry and hearth gold accents, alpine snow-frosted message caps).

## Screenshots (Synthetic Preview)

All captures come from `preview/index.html` using synthetic demo data.

| Chess Dark (Grandmaster Studio, Tactics 1/50) | Chess Light (Ivory Tournament Salon) |
| --- | --- |
| ![Chess Dark with Grandmaster Studio](docs/screenshots/chess-dark-studio.png) | ![Chess Light Ivory Tournament Salon](docs/screenshots/chess-light.png) |

| Christmas Dark (Midnight Pine & Hearth) | Christmas Light (Frosted Chalet Morning) |
| --- | --- |
| ![Christmas Dark Midnight Pine and Hearth](docs/screenshots/christmas-dark.png) | ![Christmas Light Frosted Chalet Morning](docs/screenshots/christmas-light.png) |

Each theme includes a themed extra studio:

- **Chess (Grandmaster Studio):**
  - **Play vs Bot:** Full legal 8x8 chess game (castling, en passant, promotion, stalemate, insufficient material, 50-move, 3-fold repetition draws, Undo, Flip, captured pieces and material diff, persisted W/D/L record) against a local alpha-beta AI (`Casual`, `Club`, `Strong`).
  - **Tactics (50 Verified Puzzles):** 50 mathematically verified strictly unique Mate-in-1 positions (White and Black), legal-move target dots, Hint, `All` / `Unsolved` filter, `Shuffle`, active streak counter, and persisted progress in `localStorage`.
  - **Vision Drill:** 30-second speed coordinate trainer with hit/miss feedback, toggleable board rank/file labels, perspective flip, accuracy %, and persisted personal best.
  - **Clock:** Both a drift-free solo **Focus Timer** (`3m`, `5m`, `15m`, `25m`) and a **2P Blitz Clock** (`3+2`, `5+0`, `5+3`, `10+0` with increment on tap), mirrored to the corner DGT dock.
- **Christmas (Winter Hearth Studio):**
  - Pure-CSS zero-layout-shift snow-cap top rims and corner snowflake/star filigree on message bubbles (with a `Message Snow Frost` switch).
  - GPU-composited `<canvas>` snowfall with a dedicated 1-click Pause/Resume button (WCAG 2.2.2), repeating inline SVG pine and holly header garland (twinkle/steady/off), live countdown to Christmas and New Year, snow intensity selector, Snow Flurry burst, and Hearth Composer Rim switch.

## v1.1.0 Platform Fixes

- **Drafts & sidebar badges:** Overrides Mattermost 12.1.1 `#unreadMentions:not(.urgent) { padding-inline: 0 }` so multi-digit icon+count Drafts badges (e.g. `15`) never clip against pill edges.
- **Single-frame composer:** Styles only `.AdvancedTextEditor__body` with a single outer frame and `:focus-within` ring, eliminating double nested borders and redundant inner textarea outlines.
- **Far-right plugin App Bar:** Themes `.app-bar`, dividers, active indicators, and marketplace button consistently across all 4 custom presets.

## Coexistence & Safety

- Overrides both `body.mm-chat-ui--light-theme` and `body.mm-chat-ui--dark-theme` and sets an explicit opaque `#app-content` background so polarity polling converges cleanly without flicker.
- Scopes post-bubble styling with `:not(.post--system):not([data-abg-fx="1"])` to leave external FX cards intact and harmonizes `.abg-composer-bar:not([data-abg-collapsed="1"])`.
- Keeps `VazirmatnNL` first in font stacks and preserves `unicode-bidi: plaintext`.
- Never mutates `classList` on React-owned Mattermost elements.

## Build, Test, and Deploy

```bash
node scripts/build.mjs
node --test tests/theme.test.mjs
python3 scripts/upload_plugin.py --dry-run
python3 scripts/upload_plugin.py
```

`scripts/upload_plugin.py` reads the Mattermost URL and PAT from the OS keyring via the `mattermost-api` skill helper, uploads and enables `com.vahedi.theme-studio`, checks `/api/v4/plugins/statuses`, and verifies the live bundle SHA-256 against `webapp/dist/main.js`.

## Architecture

- `src/config.js`: Declarative `THEME_REGISTRY` and storage keys.
- `src/resolver.js`: Pure Redux preference and `prefers-reduced-motion` resolver.
- `src/chess-puzzles.js`: 50 verified unique Mate-in-1 positions, move/checkmate validator, legal target helper, and Staunton SVG renderer.
- `src/chess-engine.js`: Standard chess rules engine (castling, en passant, promotion, draws, undo, SAN) and 3-level alpha-beta bot.
- `src/chess-widget.js`: Corner DGT clock dock and 4-tab Grandmaster Studio (`Play`, `Tactics`, `Vision`, `Clock`).
- `src/christmas-widget.js`: GPU `<canvas>` snowfall, SVG header garland, snow-cap toggle, countdown helper, and Winter Hearth Studio popover.
- `src/theme-engine.js`: Lazy `<style>` mount/unmount and widget lifecycle manager.
- `src/index.js`: Mattermost plugin entry, `registry.registerUserSettings`, O(1) Redux subscription, and `window.__mmThemeStudioPreview(preset, motion)`.
