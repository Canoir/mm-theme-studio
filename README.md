# Mattermost Theme Studio (`com.vahedi.theme-studio`)

Opt-in full Mattermost 12.x theme plugin offering handcrafted **Chess** and **Christmas** themes (each in Dark and Light variants) with a zero-impact **Default** mode.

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
2. `chess-dark`: Grandmaster Obsidian (ebony canvas, walnut sidebar, baize green self bubbles, burnished brass accents).
3. `chess-light`: Ivory Tournament Salon (sunlit ivory parchment, espresso walnut sidebar, sage baize self bubbles, tournament emerald and walnut-gold accents).
4. `christmas-dark`: Midnight Pine & Hearth (winter-night slate, evergreen sidebar, pine self bubbles, candlelight gold and cranberry accents).
5. `christmas-light`: Frosted Chalet Morning (snow-linen canvas, alpine spruce sidebar, frosted-pine self bubbles, holly cranberry and hearth gold accents).

Each theme includes a themed extra feature:

- **Chess:** Compact DGT Clock dock opening a **Tactics & Focus Clock Drawer** with 12 mathematically verified Mate-in-1 puzzles (hints, progress saved in `localStorage`) and a drift-free focus countdown timer (`3m`, `5m`, `15m`, `25m`).
- **Christmas:** GPU-composited `<canvas>` snowfall with a dedicated 1-click Pause/Resume button (WCAG 2.2.2), repeating inline SVG pine and holly header garland (twinkle/steady/off), live countdown to Christmas and New Year, snow intensity selector, Snow Flurry burst, and Hearth Composer Rim switch.

## Coexistence & Safety

- Overrides both `body.mm-chat-ui--light-theme` and `body.mm-chat-ui--dark-theme` (`ir.quera.mattermost-chat-ui`) and sets an explicit opaque `#app-content` background so the 5-second polarity poller converges cleanly without flicker.
- Scopes post-bubble styling with `:not([data-abg-fx="1"])` to leave `com.vahedi.agent-fx` elemental cards intact and harmonizes `.abg-composer-bar`.
- Keeps `VazirmatnNL` first in font stacks and preserves `unicode-bidi: plaintext` (`ir.quera.mattermost-rtl`).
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

- `src/config.js`: Declarative `THEME_REGISTRY` (add a new theme by adding one CSS file and one registry entry).
- `src/resolver.js`: Pure Redux preference and `prefers-reduced-motion` resolver.
- `src/chess-puzzles.js`: 12 verified Mate-in-1 positions, move geometry validator, checkmate verifier, and Staunton SVG piece renderer.
- `src/chess-widget.js`: DGT clock dock, Tactics board, and Focus Clock drawer.
- `src/christmas-widget.js`: GPU `<canvas>` snowfall, SVG header garland, countdown helper, and Winter Studio popover.
- `src/theme-engine.js`: Lazy `<style>` mount/unmount and widget lifecycle manager.
- `src/index.js`: Mattermost plugin entry, `registry.registerUserSettings`, O(1) Redux subscription, and `window.__mmThemeStudioPreview(preset, motion)`.
