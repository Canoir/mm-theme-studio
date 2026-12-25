import {
  MOTION_MODES,
  MOTION_PREF_NAME,
  PLUGIN_ID,
  THEME_PREF_NAME,
  THEME_PRESETS,
  THEME_REGISTRY,
} from "./config.js";
import { readPrefValue, resolveThemeConfig } from "./resolver.js";
import { ThemeEngine } from "./theme-engine.js";

function readPrefersReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches === true;
  } catch {
    return false;
  }
}

class ThemeStudioPlugin {
  constructor() {
    this.store = null;
    this.unsubscribe = null;
    this.mediaQuery = null;
    this.onMediaChangeBound = () => this.sync(true);
    this.engine = null;
    this.lastSignature = null;
    this.overridePreset = null;
    this.overrideMotion = null;
  }

  initialize(registry, store) {
    this.store = store || null;
    this.engine = new ThemeEngine(__MMTS_THEME_CSS__);

    if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
      try {
        this.mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (typeof this.mediaQuery.addEventListener === "function") {
          this.mediaQuery.addEventListener("change", this.onMediaChangeBound);
        }
      } catch {
        this.mediaQuery = null;
      }
    }

    if (this.store && typeof this.store.subscribe === "function") {
      this.unsubscribe = this.store.subscribe(() => this.sync(false));
    }

    if (typeof registry?.registerUserSettings === "function") {
      registry.registerUserSettings({
        id: PLUGIN_ID,
        uiName: "Custom Themes",
        sections: [
          {
            title: "Workspace Theme",
            onSubmit: () => this.sync(true),
            settings: [
              {
                name: THEME_PREF_NAME,
                title: "Full Mattermost Theme Preset",
                type: "radio",
                default: THEME_PRESETS.DEFAULT,
                helpText:
                  "Choose a personal full-app theme. Default leaves Mattermost 100% unchanged for you and everyone else. Syncs across your devices.",
                options: [
                  {
                    value: THEME_PRESETS.DEFAULT,
                    text: "Default (Standard Mattermost)",
                    helpText: "Zero custom CSS, zero overlays, zero extra scripts running.",
                  },
                  {
                    value: THEME_PRESETS.CHESS_DARK,
                    text: THEME_REGISTRY[THEME_PRESETS.CHESS_DARK].label,
                    helpText: THEME_REGISTRY[THEME_PRESETS.CHESS_DARK].description,
                  },
                  {
                    value: THEME_PRESETS.CHESS_LIGHT,
                    text: THEME_REGISTRY[THEME_PRESETS.CHESS_LIGHT].label,
                    helpText: THEME_REGISTRY[THEME_PRESETS.CHESS_LIGHT].description,
                  },
                  {
                    value: THEME_PRESETS.CHRISTMAS_DARK,
                    text: THEME_REGISTRY[THEME_PRESETS.CHRISTMAS_DARK].label,
                    helpText: THEME_REGISTRY[THEME_PRESETS.CHRISTMAS_DARK].description,
                  },
                  {
                    value: THEME_PRESETS.CHRISTMAS_LIGHT,
                    text: THEME_REGISTRY[THEME_PRESETS.CHRISTMAS_LIGHT].label,
                    helpText: THEME_REGISTRY[THEME_PRESETS.CHRISTMAS_LIGHT].description,
                  },
                ],
              },
            ],
          },
          {
            title: "Ambient Effects & Motion",
            onSubmit: () => this.sync(true),
            settings: [
              {
                name: MOTION_PREF_NAME,
                title: "Snowfall, Garland Twinkle, and Subtle Shimmer",
                type: "radio",
                default: MOTION_MODES.FULL,
                helpText:
                  "Only applies when Chess or Christmas is selected. Automatically switches to Static if your OS has reduced motion enabled.",
                options: [
                  {
                    value: MOTION_MODES.FULL,
                    text: "Full craft and ambient effects (Default)",
                    helpText:
                      "Gentle snowfall, twinkling fairy lights, and subtle header sheen with a 1-click pause button.",
                  },
                  {
                    value: MOTION_MODES.STATIC,
                    text: "Calm / Static (No motion)",
                    helpText:
                      "Keep the full color palette, SVG pine garland, and interactive drawers with all animations paused.",
                  },
                ],
              },
            ],
          },
        ],
      });
    }

    if (typeof window !== "undefined") {
      window.__mmThemeStudioPreview = (preset = null, motion = null) => {
        this.overridePreset = preset === null ? null : String(preset);
        this.overrideMotion = motion === null ? null : String(motion);
        return this.sync(true);
      };
    }

    this.sync(true);
  }

  sync(force = false) {
    const state =
      this.store && typeof this.store.getState === "function" ? this.store.getState() : null;
    const rawPreset = this.overridePreset ?? readPrefValue(state, THEME_PREF_NAME) ?? "";
    const rawMotion = this.overrideMotion ?? readPrefValue(state, MOTION_PREF_NAME) ?? "";
    const reduced = readPrefersReducedMotion();
    const signature = `${rawPreset}|${rawMotion}|${reduced ? "1" : "0"}`;

    if (!force && signature === this.lastSignature) {
      return null;
    }
    this.lastSignature = signature;

    const config = resolveThemeConfig(state, {
      overridePreset: this.overridePreset,
      overrideMotion: this.overrideMotion,
      prefersReducedMotion: reduced,
    });
    this.engine?.apply(config);
    return {
      preset: config.preset,
      motion: config.motion,
      effectiveMotion: config.effectiveMotion,
      family: config.entry?.family || null,
      polarity: config.entry?.polarity || null,
    };
  }

  uninitialize() {
    if (this.unsubscribe) {
      this.unsubscribe();
      this.unsubscribe = null;
    }
    if (this.mediaQuery && typeof this.mediaQuery.removeEventListener === "function") {
      this.mediaQuery.removeEventListener("change", this.onMediaChangeBound);
    }
    this.mediaQuery = null;
    this.engine?.teardown();
    this.engine = null;
    this.lastSignature = null;
    this.overridePreset = null;
    this.overrideMotion = null;
    if (typeof window !== "undefined") {
      delete window.__mmThemeStudioPreview;
    }
    this.store = null;
  }
}

if (typeof window !== "undefined" && typeof window.registerPlugin === "function") {
  window.registerPlugin(PLUGIN_ID, new ThemeStudioPlugin());
}
