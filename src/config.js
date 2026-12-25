export const PLUGIN_ID = "com.vahedi.theme-studio";
export const USER_SETTINGS_PREF_CATEGORY = `pp_${PLUGIN_ID}`.slice(0, 32);
export const THEME_PREF_NAME = "theme_preset";
export const MOTION_PREF_NAME = "ambient_motion";

export const STYLE_ELEMENT_ID = "mm-theme-studio-styles";
export const CHESS_SOLVED_STORAGE_KEY = "mmts_chess_solved_v1";
export const CHESS_STATS_STORAGE_KEY = "mmts_chess_stats_v1";
export const CHESS_VISION_BEST_STORAGE_KEY = "mmts_chess_vision_best_v1";
export const XMAS_PREFS_STORAGE_KEY = "mmts_xmas_prefs_v1";

export const THEME_PRESETS = {
  DEFAULT: "default",
  CHESS_DARK: "chess-dark",
  CHESS_LIGHT: "chess-light",
  CHRISTMAS_DARK: "christmas-dark",
  CHRISTMAS_LIGHT: "christmas-light",
};

export const MOTION_MODES = {
  FULL: "full",
  STATIC: "static",
};

export const THEME_REGISTRY = {
  [THEME_PRESETS.CHESS_DARK]: {
    id: THEME_PRESETS.CHESS_DARK,
    family: "chess",
    polarity: "dark",
    label: "Chess: Grandmaster Obsidian (Dark)",
    shortLabel: "Chess Dark",
    description:
      "Ebony canvas, walnut sidebar, baize green self messages, brass accents, plus Play vs Bot, 50 Mate-in-1 tactics, Vision Drill, and Focus/Blitz Clock.",
    appContentBg: "#121316",
    palette: {
      canvas: "#121316",
      surface: "#181A1F",
      sidebar: "#191411",
      bubbleOther: "#1D1F24",
      bubbleSelf: "#1A3027",
      text: "#EDE6D8",
      textMuted: "#B5AC9B",
      textSelf: "#F2EFE8",
      link: "#E5B963",
      linkSelf: "#F0CA7A",
      sidebarText: "#E9E0D0",
      sidebarMuted: "#B5A693",
      buttonBg: "#D9A94E",
      buttonText: "#16120B",
      unreadBg: "#E0B35A",
      unreadText: "#16120B",
      urgentBg: "#B42336",
      focusRing: "#E5B963",
      inputBorder: "#7A7060",
    },
  },
  [THEME_PRESETS.CHESS_LIGHT]: {
    id: THEME_PRESETS.CHESS_LIGHT,
    family: "chess",
    polarity: "light",
    label: "Chess: Ivory Tournament Salon (Light)",
    shortLabel: "Chess Light",
    description:
      "Warm ivory parchment, espresso walnut sidebar, sage baize self messages, emerald and brass accents, plus Play vs Bot, 50 Mate-in-1 tactics, Vision Drill, and Focus/Blitz Clock.",
    appContentBg: "#F7F2E7",
    palette: {
      canvas: "#F7F2E7",
      surface: "#FAF7F0",
      sidebar: "#241B15",
      bubbleOther: "#EFE8DA",
      bubbleSelf: "#E1ECE4",
      text: "#1F1A14",
      textMuted: "#594F42",
      textSelf: "#17261E",
      link: "#7D5410",
      linkSelf: "#6B470C",
      sidebarText: "#F4ECE0",
      sidebarMuted: "#C4B49F",
      buttonBg: "#1F5A42",
      buttonText: "#FBF8F1",
      unreadBg: "#D9A94E",
      unreadText: "#1A140B",
      urgentBg: "#A92237",
      focusRing: "#1F5A42",
      inputBorder: "#786B59",
    },
  },
  [THEME_PRESETS.CHRISTMAS_DARK]: {
    id: THEME_PRESETS.CHRISTMAS_DARK,
    family: "christmas",
    polarity: "dark",
    label: "Christmas: Midnight Pine & Hearth (Dark)",
    shortLabel: "Christmas Dark",
    description:
      "Winter-night slate, evergreen sidebar, pine self messages, candlelight gold and cranberry accents, plus snow-frosted messages, snowfall, pine garland, and countdown.",
    appContentBg: "#0F181A",
    palette: {
      canvas: "#0F181A",
      surface: "#142023",
      sidebar: "#0D211B",
      bubbleOther: "#172427",
      bubbleSelf: "#183329",
      text: "#EEF3F0",
      textMuted: "#A8BBB8",
      textSelf: "#F1F7F3",
      link: "#F0C36A",
      linkSelf: "#F4CE7E",
      sidebarText: "#ECF3EE",
      sidebarMuted: "#A4BFB3",
      buttonBg: "#E2B252",
      buttonText: "#181209",
      unreadBg: "#B8293D",
      unreadText: "#FFFFFF",
      urgentBg: "#B42336",
      focusRing: "#F0C36A",
      inputBorder: "#5F7A77",
    },
  },
  [THEME_PRESETS.CHRISTMAS_LIGHT]: {
    id: THEME_PRESETS.CHRISTMAS_LIGHT,
    family: "christmas",
    polarity: "light",
    label: "Christmas: Frosted Chalet Morning (Light)",
    shortLabel: "Christmas Light",
    description:
      "Snow-linen canvas, alpine spruce sidebar, frosted-pine self messages, cranberry and hearth gold accents, plus snow-frosted messages, snowfall, garland, and countdown.",
    appContentBg: "#F5F8F6",
    palette: {
      canvas: "#F5F8F6",
      surface: "#FFFFFF",
      sidebar: "#123228",
      bubbleOther: "#EBF1EE",
      bubbleSelf: "#DCECE5",
      text: "#162420",
      textMuted: "#485E57",
      textSelf: "#12261F",
      link: "#A61F34",
      linkSelf: "#155742",
      sidebarText: "#F2F7F4",
      sidebarMuted: "#B2CEC3",
      buttonBg: "#A92237",
      buttonText: "#FFFFFF",
      unreadBg: "#E2B252",
      unreadText: "#1C1407",
      urgentBg: "#A92237",
      focusRing: "#175C46",
      inputBorder: "#647B73",
    },
  },
};

export const THEME_OPTION_ORDER = [
  THEME_PRESETS.DEFAULT,
  THEME_PRESETS.CHESS_DARK,
  THEME_PRESETS.CHESS_LIGHT,
  THEME_PRESETS.CHRISTMAS_DARK,
  THEME_PRESETS.CHRISTMAS_LIGHT,
];

export const VALID_THEME_PRESETS = new Set(THEME_OPTION_ORDER);
export const VALID_MOTION_MODES = new Set([MOTION_MODES.FULL, MOTION_MODES.STATIC]);
