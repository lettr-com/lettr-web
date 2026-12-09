/**
 * Lettr marketing tokens, mirrored by hand from src/styles/app.css. Status colours follow the
 * product-UI rule: teal, blue, amber, soft red; never brand pink or marketing green for status.
 */
export const C = {
  canvas: "#3a0716", // --color-plum-raised: the card frame the video fills, as on PointCards
  page: "#f7f1f3", // --color-background
  white: "#ffffff",
  ink: "#111827", // --color-surface
  subtle: "#39485f", // --color-subtle
  faint: "#8f9aae", // --color-muted-ink
  hairline: "#eee7ea", // --color-hairline
  border: "#d1d5db", // --color-border
  primary: "#ec104b",
  primarySoft: "#fde7ed",
  teal: "#0f766e", // --color-live
  tealSoft: "#e6f2f0", // --color-live-soft
  blue: "#1d4ed8", // --color-module-platform
  blueSoft: "#e8eefc",
} as const;

export const FONT = {
  heading: "'Zalando Sans SemiExpanded', sans-serif", // always weight 400
  body: "'Manrope', sans-serif",
  code: "'DM Mono', monospace",
} as const;

/** Panels float on the dark red canvas: no hairline ring, a deeper shadow. */
export const SHADOW = "0 24px 48px rgb(10 0 3 / 0.45)";
export const SHADOW_POP = "0 16px 32px rgb(10 0 3 / 0.5)";

/** Every composition is authored at this logical size, then rendered at SCALE. */
export const W = 400;
export const H = 300;
export const SCALE = 2;
export const FPS = 30;
export const DURATION_S = 10;
