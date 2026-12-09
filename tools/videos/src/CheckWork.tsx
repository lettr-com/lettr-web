import React from "react";
import { C, FONT, SHADOW_POP } from "./tokens";
import {
  Appear,
  Badge,
  ClickRing,
  Cursor,
  Stage,
  Window,
  ease,
  loopFade,
  pathAt,
  useTime,
} from "./ui";

/**
 * Card 3 on /builders/: the agent's send in the Lettr dashboard. A new row arrives in Emails,
 * moves from Accepted to Delivered, and its detail shows the event timeline (the app's labels:
 * Accepted, Delivered, Opened).
 */

const WIN = { left: 28, top: 22, width: 344 };
const ROW_H = 40;
const COLS = { subject: 12, to: 152, status: 268 };

const OLDER = [
  { subject: "Your receipt", to: "sam@acme.io" },
  { subject: "Welcome aboard", to: "lena@acme.io" },
  { subject: "Verify your email", to: "jo@acme.io" },
  { subject: "Your receipt", to: "ben@acme.io" },
];

const NEW_IN = 1.0;
const DELIVERED = 2.0;
const CLICK = 3.75;
const DETAIL_IN = 3.85;
const OPENED = 5.7;

export const CheckWork: React.FC = () => {
  const t = useTime();
  const fade = loopFade(t);
  // The new row grows in, and folds away again as the loop closes.
  const grow = ease(t, NEW_IN, 0.5) * fade;
  const highlight = 1 - ease(t, 3.0, 1.2);

  const rowY = WIN.top + 32 + 26 + ROW_H / 2;
  const cursor = pathAt(t, [
    { t: 2.8, x: 380, y: 310 },
    { t: 3.6, x: 120, y: rowY + 2 },
    { t: 4.2, x: 120, y: rowY + 2 },
    { t: 4.9, x: 80, y: 320 },
  ]);
  const pressed = ease(t, CLICK - 0.08, 0.08) - ease(t, CLICK + 0.06, 0.12);
  const detail = ease(t, DETAIL_IN, 0.5);

  return (
    <Stage>
      <Window
        {...WIN}
        header={
          <>
            <span style={{ fontFamily: FONT.heading, fontSize: 14 }}>Emails</span>
            <span style={{ marginLeft: "auto", fontSize: 12, color: C.faint }}>Last 24 hours</span>
          </>
        }
      >
        <div>
          <div
            style={{
              height: 26,
              position: "relative",
              fontSize: 11.5,
              color: C.faint,
              borderBottom: `1px solid ${C.hairline}`,
            }}
          >
            <Cell x={COLS.subject}>Subject</Cell>
            <Cell x={COLS.to}>To</Cell>
            <Cell x={COLS.status}>Status</Cell>
          </div>

          <div style={{ height: ROW_H * grow, overflow: "hidden" }}>
            <div
              style={{
                height: ROW_H,
                position: "relative",
                fontSize: 12.5,
                borderBottom: `1px solid ${C.hairline}`,
                background: `rgba(253, 231, 237, ${0.7 * highlight})`,
                opacity: grow,
              }}
            >
              <Cell x={COLS.subject} style={{ fontWeight: 500 }}>
                Reset your password
              </Cell>
              <Cell x={COLS.to} style={{ color: C.subtle }}>
                you@yourapp.com
              </Cell>
              <Cell x={COLS.status}>
                {t < DELIVERED ? (
                  <Badge tone="neutral">Accepted</Badge>
                ) : (
                  <Badge tone="teal">Delivered</Badge>
                )}
              </Cell>
            </div>
          </div>

          {OLDER.map((row, i) => (
            <div
              key={i}
              style={{
                height: ROW_H,
                position: "relative",
                fontSize: 12.5,
                borderBottom: `1px solid ${C.hairline}`,
                color: C.subtle,
              }}
            >
              <Cell x={COLS.subject}>{row.subject}</Cell>
              <Cell x={COLS.to}>{row.to}</Cell>
              <Cell x={COLS.status}>
                <Badge tone="teal">Delivered</Badge>
              </Cell>
            </div>
          ))}
        </div>
      </Window>

      {detail > 0 && (
        <div
          style={{
            position: "absolute",
            left: 176,
            top: 118,
            width: 208,
            opacity: detail * fade,
            transform: `translateY(${(1 - detail) * 10}px)`,
            background: C.white,
            boxShadow: SHADOW_POP,
            padding: "12px 14px 14px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ fontFamily: FONT.heading, fontSize: 13.5 }}>Reset your password</span>
            <span style={{ fontSize: 11.5, color: C.faint }}>to you@yourapp.com</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <Event
              t={t}
              start={DETAIL_IN + 0.15}
              label="Accepted"
              time="12:04:01"
              color={C.subtle}
            />
            <Event t={t} start={DETAIL_IN + 0.3} label="Delivered" time="12:04:03" color={C.teal} />
            <Event t={t} start={OPENED} label="Opened" time="12:05:12" color={C.blue} last />
          </div>
        </div>
      )}

      <ClickRing x={cursor.x} y={cursor.y} progress={ease(t, CLICK, 0.4, (x) => x)} />
      {t >= 2.8 && t < 4.9 && <Cursor x={cursor.x} y={cursor.y} pressed={pressed} />}
    </Stage>
  );
};

function Cell({
  x,
  children,
  style,
}: {
  x: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: 0,
        bottom: 0,
        display: "flex",
        alignItems: "center",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Event({
  t,
  start,
  label,
  time,
  color,
  last = false,
}: {
  t: number;
  start: number;
  label: string;
  time: string;
  color: string;
  last?: boolean;
}) {
  return (
    <Appear t={t} start={start} rise={4}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontSize: 12.5,
          position: "relative",
        }}
      >
        <span style={{ width: 7, height: 7, background: color, flexShrink: 0 }} />
        {!last && (
          <span
            style={{
              position: "absolute",
              left: 3,
              top: 11,
              width: 1,
              height: 14,
              background: C.hairline,
            }}
          />
        )}
        <span style={{ color: C.ink }}>{label}</span>
        <span style={{ marginLeft: "auto", fontFamily: FONT.code, fontSize: 11.5, color: C.faint }}>
          {time}
        </span>
      </div>
    </Appear>
  );
}
