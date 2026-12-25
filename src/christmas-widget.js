import { MOTION_MODES, XMAS_PREFS_STORAGE_KEY } from "./config.js";

const DEFAULT_XMAS_PREFS = {
  snowMode: "gentle", // "gentle" | "blizzard" | "paused"
  garlandMode: "twinkle", // "twinkle" | "steady" | "off"
  snowCapsOn: true,
  hearthOn: false,
};

function loadXmasPrefs() {
  try {
    const raw = window.localStorage.getItem(XMAS_PREFS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_XMAS_PREFS };
    const parsed = JSON.parse(raw);
    return {
      snowMode:
        parsed?.snowMode === "blizzard" || parsed?.snowMode === "paused" ? parsed.snowMode : "gentle",
      garlandMode:
        parsed?.garlandMode === "steady" || parsed?.garlandMode === "off" ? parsed.garlandMode : "twinkle",
      snowCapsOn: parsed?.snowCapsOn !== false,
      hearthOn: parsed?.hearthOn === true,
    };
  } catch {
    return { ...DEFAULT_XMAS_PREFS };
  }
}

function saveXmasPrefs(prefs) {
  try {
    window.localStorage.setItem(XMAS_PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage restriction.
  }
}

export function computeHolidayCountdown(nowDate = new Date()) {
  const year = nowDate.getFullYear();
  const month = nowDate.getMonth();
  const day = nowDate.getDate();

  const isChristmasDay = month === 11 && day === 25;
  const isNewYearsDay = month === 0 && day === 1;

  let nextChristmas = new Date(year, 11, 25, 0, 0, 0, 0);
  if (nowDate >= nextChristmas && !isChristmasDay) {
    nextChristmas = new Date(year + 1, 11, 25, 0, 0, 0, 0);
  }
  const xmasMs = Math.max(0, nextChristmas.getTime() - nowDate.getTime());
  const xmasDays = Math.floor(xmasMs / 86_400_000);
  const xmasHours = Math.floor((xmasMs % 86_400_000) / 3_600_000);

  let nextNewYear = new Date(year + 1, 0, 1, 0, 0, 0, 0);
  if (isNewYearsDay) {
    nextNewYear = new Date(year, 0, 1, 0, 0, 0, 0);
  }
  const nyMs = Math.max(0, nextNewYear.getTime() - nowDate.getTime());
  const nyDays = Math.floor(nyMs / 86_400_000);
  const nyHours = Math.floor((nyMs % 86_400_000) / 3_600_000);

  return {
    isChristmasDay,
    isNewYearsDay,
    xmasDays,
    xmasHours,
    nyDays,
    nyHours,
    dockLabel: isChristmasDay
      ? "Dec 25"
      : xmasDays === 0
        ? `Xmas ${xmasHours}h`
        : xmasDays <= 45
          ? `Xmas ${xmasDays}d`
          : isNewYearsDay
            ? "Jan 1"
            : nyDays === 0
              ? `NY ${nyHours}h`
              : `NY ${nyDays}d`,
  };
}

function snowflakeGlyphSvg(size = 16) {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.5L7 12l-2.5 2.5M19.5 9.5L17 12l2.5 2.5"/></svg>`;
}

function pauseGlyphSvg() {
  return '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" fill="currentColor"><rect x="3" y="2.5" width="3.5" height="11" rx="1"/><rect x="9.5" y="2.5" width="3.5" height="11" rx="1"/></svg>';
}

function playGlyphSvg() {
  return '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" fill="currentColor"><path d="M4 2.5l9 5.5-9 5.5z"/></svg>';
}

function buildGarlandMarkup() {
  // Repeating inline SVG evergreen pine sprigs, holly berries, and warm fairy bulbs.
  const tile = `
    <svg class="mmts-garland-tile" viewBox="0 0 180 13" width="180" height="13" aria-hidden="true">
      <path d="M0 2 Q 45 9 90 2 T 180 2" fill="none" stroke="#184737" stroke-width="3" stroke-linecap="round"/>
      <path d="M10 3 l-4 5 M20 4 l-3 6 M32 5 l-2 5 M44 5 l2 5 M56 4 l4 5 M70 3 l4 4 M102 3 l-4 5 M116 4 l-4 5 M130 5 l-2 5 M144 5 l2 5 M158 4 l4 5 M170 3 l4 4" stroke="#24634C" stroke-width="1.6" stroke-linecap="round"/>
      <circle class="mmts-garland-berry" cx="48" cy="5.5" r="1.7" fill="#C42B40"/>
      <circle class="mmts-garland-berry" cx="52" cy="7" r="1.4" fill="#A92237"/>
      <circle class="mmts-garland-berry" cx="136" cy="5.5" r="1.7" fill="#C42B40"/>
      <circle class="mmts-garland-bulb mmts-garland-bulb--a" cx="24" cy="8" r="2.0" fill="#F8D27A"/>
      <circle class="mmts-garland-bulb mmts-garland-bulb--b" cx="72" cy="7" r="1.9" fill="#F29E4C"/>
      <circle class="mmts-garland-bulb mmts-garland-bulb--c" cx="114" cy="8" r="2.0" fill="#F8D27A"/>
      <circle class="mmts-garland-bulb mmts-garland-bulb--d" cx="160" cy="7" r="1.9" fill="#FFE6A7"/>
    </svg>
  `;
  return tile.repeat(24);
}

export class ChristmasWidget {
  constructor() {
    this.polarity = "dark";
    this.effectiveMotion = MOTION_MODES.FULL;
    this.prefs = loadXmasPrefs();
    this.isOpen = false;
    this.flurryUntilMs = 0;

    this.garlandEl = null;
    this.canvasEl = null;
    this.ctx = null;
    this.dockEl = null;
    this.dockBtn = null;
    this.pauseBtn = null;
    this.drawerEl = null;

    this.flakes = [];
    this.rafId = null;
    this.lastFrameMs = 0;
    this.countdownTimer = null;

    this.onResizeBound = () => this.resizeCanvas();
    this.onVisibilityBound = () => this.syncAnimationLoop();
    this.onKeyDownBound = (e) => this.handleKeyDown(e);
  }

  mount(polarity, effectiveMotion) {
    this.polarity = polarity || "dark";
    this.effectiveMotion = effectiveMotion || MOTION_MODES.FULL;

    if (!this.garlandEl) {
      this.garlandEl = document.createElement("div");
      this.garlandEl.id = "mmts-xmas-garland";
      this.garlandEl.setAttribute("aria-hidden", "true");
      this.garlandEl.innerHTML = buildGarlandMarkup();
      document.body.appendChild(this.garlandEl);
    }

    if (!this.canvasEl) {
      this.canvasEl = document.createElement("canvas");
      this.canvasEl.id = "mmts-xmas-snow";
      this.canvasEl.setAttribute("aria-hidden", "true");
      this.ctx = this.canvasEl.getContext ? this.canvasEl.getContext("2d") : null;
      document.body.appendChild(this.canvasEl);
      this.resizeCanvas();
    }

    if (!this.dockEl) {
      this.dockEl = document.createElement("div");
      this.dockEl.id = "mmts-xmas-dock";
      this.dockEl.className = "mmts-dock mmts-dock--xmas";
      this.dockEl.innerHTML = `
        <button type="button" class="mmts-dock-btn mmts-dock-btn--xmas" id="mmts-xmas-open" aria-expanded="false" aria-controls="mmts-xmas-drawer" aria-label="Open Winter Studio">
          <span class="mmts-dock-icon">${snowflakeGlyphSvg(16)}</span>
          <span class="mmts-dock-label" id="mmts-xmas-dock-label"></span>
        </button>
        <button type="button" class="mmts-dock-pause" id="mmts-xmas-pause" aria-label="Pause snowfall" aria-pressed="false" title="Pause or resume snowfall">
          ${pauseGlyphSvg()}
        </button>
      `;
      this.dockBtn = this.dockEl.querySelector("#mmts-xmas-open");
      this.pauseBtn = this.dockEl.querySelector("#mmts-xmas-pause");
      this.dockBtn.addEventListener("click", () => this.toggleDrawer());
      this.pauseBtn.addEventListener("click", () => this.toggleSnowPause());
      document.body.appendChild(this.dockEl);
    }

    if (!this.drawerEl) {
      this.drawerEl = document.createElement("div");
      this.drawerEl.id = "mmts-xmas-drawer";
      this.drawerEl.className = "mmts-drawer mmts-drawer--xmas";
      this.drawerEl.setAttribute("role", "dialog");
      this.drawerEl.setAttribute("aria-label", "Winter Hearth and Snow Studio");
      this.drawerEl.hidden = true;
      document.body.appendChild(this.drawerEl);
    }

    window.addEventListener("resize", this.onResizeBound);
    document.addEventListener("visibilitychange", this.onVisibilityBound);
    document.addEventListener("keydown", this.onKeyDownBound);

    this.applyDomAttrs();
    this.syncCountdown();
    this.seedFlakes();
    this.syncAnimationLoop();

    if (this.countdownTimer === null) {
      this.countdownTimer = window.setInterval(() => {
        this.syncCountdown();
        if (this.isOpen) this.renderDrawer();
      }, 60_000);
    }
  }

  updateTheme(polarity, effectiveMotion) {
    this.polarity = polarity || "dark";
    this.effectiveMotion = effectiveMotion || MOTION_MODES.FULL;
    this.applyDomAttrs();
    this.seedFlakes();
    this.syncAnimationLoop();
    if (this.isOpen) {
      this.renderDrawer();
    }
  }

  applyDomAttrs() {
    if (this.prefs.hearthOn) {
      document.documentElement.setAttribute("data-mm-theme-hearth", "on");
    } else {
      document.documentElement.removeAttribute("data-mm-theme-hearth");
    }

    if (this.prefs.snowCapsOn) {
      document.documentElement.setAttribute("data-mm-theme-snowcaps", "on");
    } else {
      document.documentElement.removeAttribute("data-mm-theme-snowcaps");
    }

    if (this.garlandEl) {
      const effectiveGarland =
        this.prefs.garlandMode === "off"
          ? "off"
          : this.effectiveMotion === MOTION_MODES.STATIC
            ? "steady"
            : this.prefs.garlandMode;
      this.garlandEl.setAttribute("data-garland-mode", effectiveGarland);
      this.garlandEl.hidden = effectiveGarland === "off";
    }

    if (this.pauseBtn) {
      const canAnimate = this.effectiveMotion === MOTION_MODES.FULL;
      this.pauseBtn.hidden = !canAnimate;
      const isPaused = this.prefs.snowMode === "paused";
      this.pauseBtn.setAttribute("aria-pressed", isPaused ? "true" : "false");
      this.pauseBtn.setAttribute("aria-label", "Pause snowfall");
      this.pauseBtn.setAttribute("title", isPaused ? "Resume snowfall" : "Pause snowfall");
      this.pauseBtn.innerHTML = isPaused ? playGlyphSvg() : pauseGlyphSvg();
    }
  }

  syncCountdown() {
    const label = this.dockEl?.querySelector("#mmts-xmas-dock-label");
    if (!label) return;
    const info = computeHolidayCountdown(new Date());
    label.textContent = info.dockLabel;
  }

  toggleSnowPause() {
    this.prefs.snowMode = this.prefs.snowMode === "paused" ? "gentle" : "paused";
    saveXmasPrefs(this.prefs);
    this.applyDomAttrs();
    this.seedFlakes();
    this.syncAnimationLoop();
    if (this.isOpen) this.renderDrawer();
  }

  triggerFlurry() {
    if (this.effectiveMotion !== MOTION_MODES.FULL) return;
    if (this.prefs.snowMode === "paused") {
      this.prefs.snowMode = "gentle";
      saveXmasPrefs(this.prefs);
      this.applyDomAttrs();
    }
    this.flurryUntilMs = Date.now() + 3000;
    this.seedFlakes(true);
    this.syncAnimationLoop();
    if (this.isOpen) this.renderDrawer();
  }

  shouldAnimateSnow() {
    return (
      Boolean(this.ctx) &&
      this.effectiveMotion === MOTION_MODES.FULL &&
      this.prefs.snowMode !== "paused" &&
      !document.hidden
    );
  }

  resizeCanvas() {
    if (!this.canvasEl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 720;
    this.canvasEl.width = Math.floor(w * dpr);
    this.canvasEl.height = Math.floor(h * dpr);
    this.canvasEl.style.width = `${w}px`;
    this.canvasEl.style.height = `${h}px`;
    if (this.ctx && typeof this.ctx.setTransform === "function") {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  seedFlakes(boost = false) {
    if (!this.canvasEl) return;
    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 720;
    const isMobile = w <= 768;
    const baseCount =
      this.prefs.snowMode === "blizzard"
        ? isMobile
          ? 34
          : 76
        : isMobile
          ? 18
          : 38;
    const target = boost ? Math.min(96, baseCount + 26) : baseCount;
    while (this.flakes.length < target) {
      this.flakes.push(this.createFlake(w, h, Math.random() * h));
    }
    if (this.flakes.length > target) {
      this.flakes.length = target;
    }
  }

  createFlake(w, h, yPos = -10) {
    const depth = Math.random();
    return {
      x: Math.random() * w,
      y: yPos,
      r: 1.2 + depth * 3.1,
      speedY: 16 + depth * 34,
      swayAmp: 8 + depth * 18,
      swayFreq: 0.4 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + depth * 0.52,
      crystal: depth > 0.72,
    };
  }

  clearCanvas() {
    if (!this.ctx || !this.canvasEl) return;
    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 720;
    this.ctx.clearRect(0, 0, w, h);
  }

  syncAnimationLoop() {
    if (!this.shouldAnimateSnow()) {
      if (this.rafId !== null) {
        window.cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.clearCanvas();
      return;
    }
    if (this.rafId === null) {
      // Paint immediately on mount/resume so flakes show on frame 0 without waiting for next rAF tick.
      this.drawFrame(0.016, performance.now() / 1000);
      this.lastFrameMs = performance.now();
      const step = (now) => {
        if (!this.shouldAnimateSnow()) {
          this.rafId = null;
          this.clearCanvas();
          return;
        }
        const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameMs) / 1000));
        this.lastFrameMs = now;
        this.drawFrame(dt, now / 1000);
        this.rafId = window.requestAnimationFrame(step);
      };
      this.rafId = window.requestAnimationFrame(step);
    }
  }

  drawFrame(dt, elapsedSec) {
    const ctx = this.ctx;
    if (!ctx) return;
    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 720;
    const inFlurry = Date.now() < this.flurryUntilMs;
    const speedMul = this.prefs.snowMode === "blizzard" ? 1.65 : inFlurry ? 2.1 : 1.0;

    const isMobile = w <= 768;
    const normalCap = this.prefs.snowMode === "blizzard" ? (isMobile ? 34 : 76) : isMobile ? 18 : 38;
    if (!inFlurry && this.flakes.length > normalCap) {
      this.seedFlakes(false);
    }

    ctx.clearRect(0, 0, w, h);
    const isLight = this.polarity === "light";
    const fillRgb = isLight ? "104, 152, 178" : "241, 248, 250";
    const strokeRgb = isLight ? "72, 126, 156" : "255, 255, 255";

    for (let i = 0; i < this.flakes.length; i += 1) {
      const f = this.flakes[i];
      f.y += f.speedY * speedMul * dt;
      f.x += Math.sin(elapsedSec * f.swayFreq + f.phase) * f.swayAmp * dt * (inFlurry ? 1.8 : 1.0);
      if (f.y > h + 10) {
        this.flakes[i] = this.createFlake(w, h, -8);
        continue;
      }
      if (f.x < -12) f.x = w + 10;
      if (f.x > w + 12) f.x = -10;

      const alpha = isLight ? Math.min(0.68, f.alpha * 0.85) : Math.min(0.92, f.alpha * 1.15);
      if (f.crystal) {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(elapsedSec * 0.25 + f.phase);
        ctx.strokeStyle = `rgba(${strokeRgb}, ${alpha.toFixed(2)})`;
        ctx.lineWidth = 1.25;
        const arm = f.r * 1.85;
        ctx.beginPath();
        for (let a = 0; a < 3; a += 1) {
          const ang = (a * Math.PI) / 3;
          const dx = Math.cos(ang) * arm;
          const dy = Math.sin(ang) * arm;
          ctx.moveTo(-dx, -dy);
          ctx.lineTo(dx, dy);
        }
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.fillStyle = `rgba(${fillRgb}, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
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
    const first = this.drawerEl.querySelector("button");
    if (first) first.focus();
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

  captureFocusSelector() {
    const el = document.activeElement;
    if (!el || !this.drawerEl || !this.drawerEl.contains(el)) return null;
    if (el.id) return `#${el.id}`;
    const snow = el.getAttribute("data-snow");
    if (snow) return `[data-snow="${snow}"]`;
    const garland = el.getAttribute("data-garland");
    if (garland) return `[data-garland="${garland}"]`;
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
    const info = computeHolidayCountdown(new Date());
    const staticLocked = this.effectiveMotion === MOTION_MODES.STATIC;

    const snowOptions = [
      { id: "gentle", label: "Gentle" },
      { id: "blizzard", label: "Blizzard" },
      { id: "paused", label: "Paused" },
    ]
      .map((opt) => {
        const active = (staticLocked ? "paused" : this.prefs.snowMode) === opt.id;
        return `<button type="button" class="mmts-seg-btn${active ? " is-active" : ""}" data-snow="${opt.id}" aria-pressed="${active ? "true" : "false"}"${staticLocked && opt.id !== "paused" ? " disabled" : ""}>${opt.label}</button>`;
      })
      .join("");

    const garlandOptions = [
      { id: "twinkle", label: "Twinkle" },
      { id: "steady", label: "Steady" },
      { id: "off", label: "Off" },
    ]
      .map((opt) => {
        const effectiveGarland = staticLocked && this.prefs.garlandMode === "twinkle" ? "steady" : this.prefs.garlandMode;
        const active = effectiveGarland === opt.id;
        return `<button type="button" class="mmts-seg-btn${active ? " is-active" : ""}" data-garland="${opt.id}" aria-pressed="${active ? "true" : "false"}"${staticLocked && opt.id === "twinkle" ? " disabled" : ""}>${opt.label}</button>`;
      })
      .join("");

    this.drawerEl.innerHTML = `
      <div class="mmts-drawer__header">
        <div class="mmts-drawer__title">
          <span class="mmts-drawer__glyph">${snowflakeGlyphSvg(16)}</span>
          <span>Winter Hearth Studio</span>
        </div>
        <button type="button" class="mmts-icon-btn" id="mmts-xmas-close" aria-label="Close Winter Studio">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>
        </button>
      </div>
      <div class="mmts-drawer__body">
        <div class="mmts-countdown-grid">
          <div class="mmts-countdown-card">
            <span class="mmts-countdown-label">Christmas</span>
            <strong class="mmts-countdown-val">${info.isChristmasDay ? "Today" : `${info.xmasDays}d ${info.xmasHours}h`}</strong>
          </div>
          <div class="mmts-countdown-card">
            <span class="mmts-countdown-label">New Year</span>
            <strong class="mmts-countdown-val">${info.isNewYearsDay ? "Today" : `${info.nyDays}d ${info.nyHours}h`}</strong>
          </div>
        </div>

        <div class="mmts-field">
          <div class="mmts-field-label">Snowfall</div>
          <div class="mmts-seg-row" role="group" aria-label="Snowfall intensity">
            ${snowOptions}
          </div>
          ${staticLocked ? '<div class="mmts-field-note">Motion is set to Static in Settings or by reduced-motion preference.</div>' : ""}
        </div>

        <div class="mmts-field">
          <div class="mmts-field-label">Header Garland</div>
          <div class="mmts-seg-row" role="group" aria-label="Header pine garland mode">
            ${garlandOptions}
          </div>
        </div>

        <div class="mmts-switch-row">
          <span class="mmts-field-label" id="mmts-snowcaps-lbl">Message Snow Frost</span>
          <button type="button" role="switch" id="mmts-snowcaps-toggle" class="mmts-switch${this.prefs.snowCapsOn ? " is-on" : ""}" aria-labelledby="mmts-snowcaps-lbl" aria-checked="${this.prefs.snowCapsOn ? "true" : "false"}">
            <span class="mmts-switch-knob"></span>
          </button>
        </div>

        <div class="mmts-switch-row">
          <span class="mmts-field-label" id="mmts-hearth-lbl">Hearth Composer Rim</span>
          <button type="button" role="switch" id="mmts-hearth-toggle" class="mmts-switch${this.prefs.hearthOn ? " is-on" : ""}" aria-labelledby="mmts-hearth-lbl" aria-checked="${this.prefs.hearthOn ? "true" : "false"}">
            <span class="mmts-switch-knob"></span>
          </button>
        </div>

        <div class="mmts-btn-row">
          <button type="button" class="mmts-btn mmts-btn--primary" id="mmts-xmas-flurry"${staticLocked ? " disabled" : ""}>Trigger Snow Flurry</button>
        </div>
      </div>
    `;

    this.drawerEl.querySelector("#mmts-xmas-close")?.addEventListener("click", () => this.closeDrawer(true));
    this.drawerEl.querySelectorAll("[data-snow]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-snow");
        if (!mode || staticLocked) return;
        this.prefs.snowMode = mode;
        saveXmasPrefs(this.prefs);
        this.applyDomAttrs();
        this.seedFlakes();
        this.syncAnimationLoop();
        this.renderDrawer();
      });
    });
    this.drawerEl.querySelectorAll("[data-garland]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-garland");
        if (!mode) return;
        this.prefs.garlandMode = mode;
        saveXmasPrefs(this.prefs);
        this.applyDomAttrs();
        this.renderDrawer();
      });
    });
    this.drawerEl.querySelector("#mmts-snowcaps-toggle")?.addEventListener("click", () => {
      this.prefs.snowCapsOn = !this.prefs.snowCapsOn;
      saveXmasPrefs(this.prefs);
      this.applyDomAttrs();
      this.renderDrawer();
    });
    this.drawerEl.querySelector("#mmts-hearth-toggle")?.addEventListener("click", () => {
      this.prefs.hearthOn = !this.prefs.hearthOn;
      saveXmasPrefs(this.prefs);
      this.applyDomAttrs();
      this.renderDrawer();
    });
    this.drawerEl.querySelector("#mmts-xmas-flurry")?.addEventListener("click", () => this.triggerFlurry());
    this.restoreFocusSelector(prevFocus);
  }

  destroy() {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.countdownTimer !== null) {
      window.clearInterval(this.countdownTimer);
      this.countdownTimer = null;
    }
    window.removeEventListener("resize", this.onResizeBound);
    document.removeEventListener("visibilitychange", this.onVisibilityBound);
    document.removeEventListener("keydown", this.onKeyDownBound);
    document.documentElement.removeAttribute("data-mm-theme-hearth");
    document.documentElement.removeAttribute("data-mm-theme-snowcaps");

    this.garlandEl?.remove();
    this.canvasEl?.remove();
    this.dockEl?.remove();
    this.drawerEl?.remove();

    this.garlandEl = null;
    this.canvasEl = null;
    this.ctx = null;
    this.dockEl = null;
    this.dockBtn = null;
    this.pauseBtn = null;
    this.drawerEl = null;
    this.flakes = [];
    this.isOpen = false;
  }
}
