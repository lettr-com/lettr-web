import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { loadFont as loadDmMono } from "@remotion/google-fonts/DMMono";
import { loadFont as loadManrope } from "@remotion/google-fonts/Manrope";
import { loadFont as loadZalando } from "@remotion/google-fonts/ZalandoSansSemiExpanded";
import { C, DURATION_S, FONT, FPS, H, SCALE, SHADOW, W } from "./tokens";

loadManrope("normal", { weights: ["400", "500", "600"], subsets: ["latin"] });
loadDmMono("normal", { weights: ["400"], subsets: ["latin"] });
loadZalando("normal", { weights: ["400"], subsets: ["latin"] });

export const SWIFT_OUT = Easing.bezier(0.22, 1, 0.36, 1);
export const IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

/** Seconds since the composition started. */
export function useTime(): number {
  return useCurrentFrame() / FPS;
}

/** 0 → 1 between `start` and `start + dur` seconds, eased. */
export function ease(t: number, start: number, dur = 0.4, easing = SWIFT_OUT): number {
  return interpolate(t, [start, start + dur], [0, 1], {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

/** Content fades out over the last half second so the loop restarts on an empty panel. */
export function loopFade(t: number): number {
  return 1 - ease(t, DURATION_S - 0.7, 0.5, IN_OUT);
}

/** Authoring stage: logical W × H, rendered at SCALE on the canvas colour. */
export function Stage({ children }: { children: React.ReactNode }) {
  return (
    <AbsoluteFill style={{ background: C.canvas }}>
      <div
        style={{
          position: "absolute",
          width: W,
          height: H,
          transform: `scale(${SCALE})`,
          transformOrigin: "0 0",
          fontFamily: FONT.body,
          color: C.ink,
          overflow: "hidden",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
}

export function Spinner({
  t,
  size = 12,
  color = C.subtle,
}: {
  t: number;
  size?: number;
  color?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      style={{ transform: `rotate(${t * 540}deg)`, flexShrink: 0 }}
    >
      <circle cx="6" cy="6" r="4.6" fill="none" stroke={C.hairline} strokeWidth="1.6" />
      <path d="M6 1.4 A4.6 4.6 0 0 1 10.6 6" fill="none" stroke={color} strokeWidth="1.6" />
    </svg>
  );
}

export function Check({
  size = 12,
  color = C.teal,
  progress = 1,
}: {
  size?: number;
  color?: string;
  progress?: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ flexShrink: 0 }}>
      <path
        d="M2 6.4 L4.8 9 L10 3.4"
        fill="none"
        stroke={color}
        strokeWidth="1.7"
        strokeLinecap="square"
        strokeDasharray={12}
        strokeDashoffset={12 * (1 - progress)}
      />
    </svg>
  );
}

/** Spinner until `doneAt`, then a check that draws itself. */
export function Status({ t, doneAt }: { t: number; doneAt: number }) {
  if (t < doneAt) return <Spinner t={t} />;
  return <Check progress={ease(t, doneAt, 0.25)} />;
}

/** Small square status label, product-UI style. */
export function Badge({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone: "teal" | "blue" | "neutral";
}) {
  const tones = {
    teal: { color: C.teal, background: C.tealSoft },
    blue: { color: C.blue, background: C.blueSoft },
    neutral: { color: C.subtle, background: C.page },
  } as const;
  return (
    <span
      style={{
        ...tones[tone],
        fontFamily: FONT.body,
        fontSize: 11,
        fontWeight: 500,
        lineHeight: "18px",
        padding: "0 6px",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

/** Appear: fade and rise into place from `start`. */
export function Appear({
  t,
  start,
  children,
  rise = 8,
  style,
}: {
  t: number;
  start: number;
  children: React.ReactNode;
  rise?: number;
  style?: React.CSSProperties;
}) {
  const p = ease(t, start, 0.45);
  if (p <= 0) return null;
  return (
    <div style={{ opacity: p, transform: `translateY(${(1 - p) * rise}px)`, ...style }}>
      {children}
    </div>
  );
}

/** Arrow pointer; position is the hotspot. */
export function Cursor({
  x,
  y,
  pressed = 0,
  opacity = 1,
}: {
  x: number;
  y: number;
  pressed?: number;
  opacity?: number;
}) {
  return (
    <svg
      width={14}
      height={15}
      viewBox="0 0 14 15"
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity,
        transform: `scale(${1.15 - pressed * 0.12})`,
        transformOrigin: "0 0",
        filter: "drop-shadow(0 1px 2px rgba(17,24,39,0.35))",
      }}
    >
      <path
        d="M 0 0 L 0 12.5 L 3.4 9.8 L 5.4 14.2 L 7.6 13.2 L 5.6 8.9 L 10 8.9 Z"
        fill={C.ink}
        stroke={C.white}
        strokeWidth={1}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Expanding ring on click, `progress` 0 → 1. */
export function ClickRing({ x, y, progress }: { x: number; y: number; progress: number }) {
  if (progress <= 0 || progress >= 1) return null;
  const r = 4 + progress * 10;
  return (
    <div
      style={{
        position: "absolute",
        left: x - r,
        top: y - r,
        width: r * 2,
        height: r * 2,
        borderRadius: 9999,
        border: `1px solid ${C.ink}`,
        opacity: 0.4 * (1 - progress),
      }}
    />
  );
}

interface Waypoint {
  t: number;
  x: number;
  y: number;
}

/** Cursor position along timed waypoints, eased between each pair. */
export function pathAt(t: number, pts: Waypoint[]): { x: number; y: number } {
  if (t <= pts[0].t) return pts[0];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (t <= b.t) {
      const p = IN_OUT((t - a.t) / Math.max(0.0001, b.t - a.t));
      return { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p };
    }
  }
  return pts[pts.length - 1];
}

/**
 * A step in an agent's run: a bordered box with a label and a mono detail line led by a spinner
 * that turns into a check. Mirrors how coding agents list tool calls.
 */
export function StepRow({
  t,
  start,
  doneAt,
  icon,
  label,
  detail,
  extra,
  height = 58,
}: {
  t: number;
  start: number;
  doneAt: number;
  height?: number;
  icon?: React.ReactNode;
  label: React.ReactNode;
  detail: React.ReactNode;
  extra?: React.ReactNode;
}) {
  return (
    <Appear t={t} start={start}>
      <div
        style={{
          background: C.white,
          border: `1px solid ${C.hairline}`,
          padding: "9px 12px 10px",
          height,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: 5,
        }}
      >
        <div
          style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13, fontWeight: 500 }}
        >
          {icon}
          {label}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontFamily: FONT.code,
            fontSize: 12.5,
            color: C.subtle,
          }}
        >
          <Status t={t} doneAt={doneAt} />
          <span style={{ whiteSpace: "nowrap", overflow: "hidden" }}>{detail}</span>
        </div>
        {extra}
      </div>
    </Appear>
  );
}

/** Terminal glyph ">_" used for shell steps. */
export function Prompt() {
  return <span style={{ fontFamily: FONT.code, fontSize: 12, color: C.subtle }}>&gt;_</span>;
}

/** How far a list has scrolled up so the newest row's bottom stays inside `viewport`. */
export function scrollFor(
  t: number,
  steps: { start: number; bottom: number }[],
  viewport: number,
): number {
  let y = 0;
  for (const s of steps) {
    const overflow = Math.max(0, s.bottom - viewport);
    y = interpolate(t, [s.start, s.start + 0.5], [y, Math.max(y, overflow)], {
      easing: SWIFT_OUT,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }
  return y;
}

/** App window cropped by the frame's bottom edge: a header bar, then the body. */
export function Window({
  left,
  top,
  width,
  header,
  children,
}: {
  left: number;
  top: number;
  width: number;
  header: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width,
        height: H - top + 8,
        background: C.white,
        boxShadow: SHADOW,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: 32,
          boxSizing: "border-box",
          borderBottom: `1px solid ${C.hairline}`,
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "0 12px",
        }}
      >
        {header}
      </div>
      <div style={{ position: "relative", height: H - top - 32, overflow: "hidden" }}>
        {children}
      </div>
    </div>
  );
}

/** The person's message to the agent. */
export function UserBubble({ children, height }: { children: React.ReactNode; height: number }) {
  return (
    <div
      style={{
        background: C.page,
        padding: "8px 10px",
        height,
        boxSizing: "border-box",
        fontSize: 13,
        lineHeight: "18px",
        color: C.ink,
      }}
    >
      {children}
    </div>
  );
}

/** Lays rows out top to bottom with a fixed gap; returns each row's top and bottom. */
export function stack<T extends { height: number }>(
  rows: T[],
  gap = 8,
): (T & { top: number; bottom: number })[] {
  let y = 0;
  return rows.map((r) => {
    const top = y;
    y += r.height + gap;
    return { ...r, top, bottom: top + r.height };
  });
}
