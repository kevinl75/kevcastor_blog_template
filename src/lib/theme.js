const PALETTES = {
  studio: {
    light: {
      paper: "#FAFAF8",
      surface: "#FFFFFF",
      ink: "#15130E",
      muted: "#6F6B61",
      line: "#E8E6DF",
      accent: "#e2120f",
      accentInk: "#FFFFFF",
      chip: "#F2F1EC",
      shadow: "0 1px 2px rgba(20,18,14,.04)",
      grain: "0",
      hero: "linear-gradient(150deg,#2C5746,#22485A)",
      heroGrain: "rgba(255,255,255,.06)",
      pine: "#3cd21a",
      river: "#0f67e2",
      footerBg: "#FAFAF8",
      footerInk: "#6F6B61",
      footerMuted: "#9DB2A4",
    },
    dark: {
      paper: "#0F0F0D",
      surface: "#171714",
      ink: "#F4F3EE",
      muted: "#8C887E",
      line: "#272723",
      accent: "#e2120f",
      accentInk: "#15130E",
      chip: "#1E1E1A",
      shadow: "0 1px 2px rgba(0,0,0,.3)",
      grain: "0",
      hero: "linear-gradient(150deg,#1E2E26,#1A2A32)",
      heroGrain: "rgba(255,255,255,.05)",
      pine: "#3cd21a",
      river: "#0f67e2",
      footerBg: "#171714",
      footerInk: "#CBD8CC",
      footerMuted: "#7E947F",
    },
  },
};

const FONTS = {
  studio: {
    display: "'Space Grotesk', system-ui, sans-serif",
    body: "'IBM Plex Sans', system-ui, sans-serif",
    mono: "'IBM Plex Mono', monospace",
  },
};

export function themeVars(direction, mode) {
  const p = PALETTES[direction][mode];
  const f = FONTS[direction];
  return {
    "--paper": p.paper,
    "--surface": p.surface,
    "--ink": p.ink,
    "--muted": p.muted,
    "--line": p.line,
    "--accent": p.accent,
    "--accent-ink": p.accentInk,
    "--chip-bg": p.chip,
    "--shadow": p.shadow,
    "--grain": p.grain,
    "--hero-bg": p.hero,
    "--hero-grain": p.heroGrain,
    "--pine": p.pine,
    "--river": p.river,
    "--footer-bg": p.footerBg,
    "--footer-ink": p.footerInk,
    "--footer-muted": p.footerMuted,
    "--radius": "11px",
    "--radius-sm": "8px",
    "--font-display": f.display,
    "--font-body": f.body,
    "--font-mono": f.mono,
  };
}

export const CAT_COLORS = {
  Dev: "var(--accent)",
  Cloud: "var(--river)",
  IA: "var(--pine)",
};

export const CHIP_ACTIVE_BG = {
  All: "var(--ink)",
  Dev: "#A86E18",
  Cloud: "#2B5F7E",
  IA: "#2E6B4F",
};
