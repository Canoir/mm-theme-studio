import { STYLE_ELEMENT_ID, THEME_PRESETS } from "./config.js";
import { ChessWidget } from "./chess-widget.js";
import { ChristmasWidget } from "./christmas-widget.js";

const THEME_ATTRS = [
  "data-mm-theme",
  "data-mm-theme-family",
  "data-mm-theme-polarity",
  "data-mm-theme-motion",
  "data-mm-theme-hearth",
  "data-mm-theme-snowcaps",
];

export class ThemeEngine {
  constructor(cssText = "") {
    this.cssText = cssText;
    this.activePreset = THEME_PRESETS.DEFAULT;
    this.activeFamily = null;
    this.activePolarity = null;
    this.activeMotion = null;
    this.activeWidget = null;
  }

  mountStyles() {
    let styleEl = document.getElementById(STYLE_ELEMENT_ID);
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = STYLE_ELEMENT_ID;
      styleEl.textContent = this.cssText;
      const head = document.head || document.documentElement;
      head.appendChild(styleEl);
    }
    return styleEl;
  }

  unmountStyles() {
    const styleEl = document.getElementById(STYLE_ELEMENT_ID);
    if (styleEl && typeof styleEl.remove === "function") {
      styleEl.remove();
    }
  }

  clearHtmlAttrs() {
    const root = document.documentElement;
    if (!root) return;
    for (const attr of THEME_ATTRS) {
      if (root.hasAttribute(attr)) {
        root.removeAttribute(attr);
      }
    }
  }

  destroyWidget() {
    if (this.activeWidget) {
      this.activeWidget.destroy();
      this.activeWidget = null;
      this.activeFamily = null;
    }
  }

  apply(config) {
    if (!config || config.preset === THEME_PRESETS.DEFAULT || !config.entry) {
      this.teardown();
      return;
    }

    const { preset, effectiveMotion, entry } = config;
    const sameState =
      this.activePreset === preset &&
      this.activePolarity === entry.polarity &&
      this.activeMotion === effectiveMotion &&
      this.activeFamily === entry.family &&
      Boolean(document.getElementById(STYLE_ELEMENT_ID));
    if (sameState) {
      return;
    }

    this.mountStyles();

    const root = document.documentElement;
    root.setAttribute("data-mm-theme", preset);
    root.setAttribute("data-mm-theme-family", entry.family);
    root.setAttribute("data-mm-theme-polarity", entry.polarity);
    root.setAttribute("data-mm-theme-motion", effectiveMotion);

    if (this.activeFamily !== entry.family) {
      this.destroyWidget();
      if (entry.family === "chess") {
        this.activeWidget = new ChessWidget();
        this.activeWidget.mount();
      } else if (entry.family === "christmas") {
        this.activeWidget = new ChristmasWidget();
        this.activeWidget.mount(entry.polarity, effectiveMotion);
      }
      this.activeFamily = entry.family;
    } else if (this.activeWidget && typeof this.activeWidget.updateTheme === "function") {
      this.activeWidget.updateTheme(entry.polarity, effectiveMotion);
    }

    this.activePreset = preset;
    this.activePolarity = entry.polarity;
    this.activeMotion = effectiveMotion;
  }

  teardown() {
    this.destroyWidget();
    this.unmountStyles();
    this.clearHtmlAttrs();
    this.activePreset = THEME_PRESETS.DEFAULT;
    this.activeFamily = null;
    this.activePolarity = null;
    this.activeMotion = null;
  }
}
