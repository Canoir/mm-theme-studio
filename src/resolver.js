import {
  MOTION_MODES,
  MOTION_PREF_NAME,
  THEME_PREF_NAME,
  THEME_PRESETS,
  THEME_REGISTRY,
  USER_SETTINGS_PREF_CATEGORY,
  VALID_MOTION_MODES,
  VALID_THEME_PRESETS,
} from "./config.js";

export function readPrefValue(state, prefName) {
  const prefKey = `${USER_SETTINGS_PREF_CATEGORY}--${prefName}`;
  const raw = state?.entities?.preferences?.myPreferences?.[prefKey]?.value;
  return typeof raw === "string" ? raw.trim().toLowerCase() : null;
}

export function resolveThemePreset(state, overridePreset = null) {
  if (typeof overridePreset === "string") {
    const normalized = overridePreset.trim().toLowerCase();
    if (VALID_THEME_PRESETS.has(normalized)) {
      return normalized;
    }
  }
  const raw = readPrefValue(state, THEME_PREF_NAME);
  if (raw && VALID_THEME_PRESETS.has(raw)) {
    return raw;
  }
  return THEME_PRESETS.DEFAULT;
}

export function resolveAmbientMotion(
  state,
  prefersReducedMotion = false,
  overrideMotion = null,
) {
  if (prefersReducedMotion) {
    return MOTION_MODES.STATIC;
  }
  if (typeof overrideMotion === "string") {
    const normalized = overrideMotion.trim().toLowerCase();
    if (VALID_MOTION_MODES.has(normalized)) {
      return normalized;
    }
  }
  const raw = readPrefValue(state, MOTION_PREF_NAME);
  if (raw && VALID_MOTION_MODES.has(raw)) {
    return raw;
  }
  return MOTION_MODES.FULL;
}

export function resolveThemeConfig(
  state,
  { overridePreset = null, overrideMotion = null, prefersReducedMotion = false } = {},
) {
  const preset = resolveThemePreset(state, overridePreset);
  const rawMotion =
    typeof overrideMotion === "string" && VALID_MOTION_MODES.has(overrideMotion.trim().toLowerCase())
      ? overrideMotion.trim().toLowerCase()
      : readPrefValue(state, MOTION_PREF_NAME);
  const motion = rawMotion && VALID_MOTION_MODES.has(rawMotion) ? rawMotion : MOTION_MODES.FULL;
  const effectiveMotion = resolveAmbientMotion(state, prefersReducedMotion, overrideMotion);
  const entry = preset === THEME_PRESETS.DEFAULT ? null : THEME_REGISTRY[preset] || null;
  return {
    preset: entry ? preset : THEME_PRESETS.DEFAULT,
    motion,
    effectiveMotion,
    entry,
  };
}
