import React from "react";
import { C, FONT, H } from "./tokens";
import {
  Appear,
  Badge,
  ClickRing,
  Cursor,
  Stage,
  StepRow,
  UserBubble,
  Window,
  ease,
  loopFade,
  pathAt,
  scrollFor,
  stack,
  useTime,
} from "./ui";

/**
 * Card 2 on /builders/: an agent connected to app.lettr.com/mcp. Tool names are the server's own.
 * The person adds the DNS records (the agent cannot), and the client asks before the send, since
 * sends carry the destructive annotation.
 */

const WIN = { left: 40, top: 22, width: 320 };
const PAD = 12;
const BODY_TOP = WIN.top + 32;
const VIEWPORT = H - BODY_TOP - PAD - 14;

const rows = stack([
  { key: "ask", height: 36, start: 0.3 },
  { key: "domain", height: 110, start: 1.0 },
  { key: "dns", height: 36, start: 2.9 },
  { key: "verify", height: 58, start: 3.4 },
  { key: "template", height: 58, start: 4.3 },
  { key: "send", height: 96, start: 5.1 },
]);

/** The three records the setup prompt names; values elided. */
const DNS = ["DKIM", "CNAME", "DMARC"] as const;

export const McpTools: React.FC = () => {
  const t = useTime();
  const scroll = scrollFor(t, rows, VIEWPORT);
  const fade = loopFade(t);
  const [ask, domain, dns, verify, template, send] = rows;

  // The Allow button, in stage coordinates once the list has finished scrolling.
  const sendTop = BODY_TOP + PAD + send.top - scroll;
  const allow = { x: WIN.left + WIN.width - PAD - 12 - 26, y: sendTop + 58 + 13 };
  const ALLOW_CLICK = 6.75;
  const cursor = pathAt(t, [
    { t: 5.9, x: 390, y: 300 },
    { t: 6.6, x: allow.x, y: allow.y },
    { t: 7.5, x: allow.x, y: allow.y },
    { t: 8.2, x: 400, y: 320 },
  ]);
  const pressed = ease(t, ALLOW_CLICK - 0.08, 0.08) - ease(t, ALLOW_CLICK + 0.06, 0.12);
  const allowed = t >= ALLOW_CLICK;

  return (
    <Stage>
      <Window
        {...WIN}
        header={
          <>
            <span style={{ width: 6, height: 6, background: C.teal, flexShrink: 0 }} />
            <span style={{ fontSize: 13, fontWeight: 500 }}>lettr</span>
            <span style={{ fontFamily: FONT.code, fontSize: 11.5, color: C.faint }}>
              app.lettr.com/mcp
            </span>
            <span style={{ marginLeft: "auto" }}>
              <Badge tone="teal">Connected</Badge>
            </span>
          </>
        }
      >
        <div
          style={{ position: "absolute", left: PAD, right: PAD, top: PAD - scroll, opacity: fade }}
        >
          <At top={ask.top}>
            <Appear t={t} start={ask.start}>
              <UserBubble height={ask.height}>Send password resets from yourapp.com.</UserBubble>
            </Appear>
          </At>
          <At top={domain.top}>
            <StepRow
              t={t}
              start={domain.start}
              doneAt={1.7}
              height={domain.height}
              label={<Tool name="create_domain" />}
              detail="yourapp.com"
              extra={
                <div style={{ display: "flex", flexDirection: "column", gap: 2, marginTop: 3 }}>
                  {DNS.map((name, i) => (
                    <Appear key={name} t={t} start={1.8 + i * 0.12} rise={3}>
                      <div
                        style={{
                          display: "flex",
                          gap: 10,
                          fontFamily: FONT.code,
                          fontSize: 11.5,
                          color: C.faint,
                        }}
                      >
                        <span style={{ width: 48 }}>{name}</span>
                        <span>••••••••••••••</span>
                      </div>
                    </Appear>
                  ))}
                </div>
              }
            />
          </At>
          <At top={dns.top}>
            <Appear t={t} start={dns.start}>
              <UserBubble height={dns.height}>DNS records are in.</UserBubble>
            </Appear>
          </At>
          <At top={verify.top}>
            <StepRow
              t={t}
              start={verify.start}
              doneAt={4.0}
              label={<Tool name="verify_domain" />}
              detail={
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  yourapp.com {t >= 4.05 && <Badge tone="teal">Verified</Badge>}
                </span>
              }
            />
          </At>
          <At top={template.top}>
            <StepRow
              t={t}
              start={template.start}
              doneAt={4.9}
              label={<Tool name="create_template" />}
              detail="Password reset"
            />
          </At>
          <At top={send.top}>
            <StepRow
              t={t}
              start={send.start}
              doneAt={7.3}
              height={send.height}
              label={<Tool name="send_template_email" />}
              detail={
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  you@yourapp.com {t >= 7.35 && <Badge tone="neutral">Accepted</Badge>}
                </span>
              }
              extra={
                <Appear t={t} start={5.6} rise={3}>
                  <div
                    style={{
                      marginTop: 3,
                      height: 26,
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: 12,
                      color: C.subtle,
                    }}
                  >
                    <span style={{ color: allowed ? C.faint : C.subtle }}>
                      {allowed ? "Allowed once" : "Allow this tool?"}
                    </span>
                    {!allowed && (
                      <span style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
                        <Btn>Deny</Btn>
                        <Btn primary>Allow</Btn>
                      </span>
                    )}
                  </div>
                </Appear>
              }
            />
          </At>
        </div>
      </Window>
      <ClickRing x={allow.x} y={allow.y} progress={ease(t, ALLOW_CLICK, 0.4, (x) => x)} />
      {t >= 5.9 && t < 8.2 && <Cursor x={cursor.x} y={cursor.y} pressed={pressed} opacity={fade} />}
    </Stage>
  );
};

function At({ top, children }: { top: number; children: React.ReactNode }) {
  return <div style={{ position: "absolute", left: 0, right: 0, top }}>{children}</div>;
}

function Tool({ name }: { name: string }) {
  return (
    <span style={{ display: "inline-flex", gap: 6, alignItems: "baseline" }}>
      <span style={{ fontSize: 12, color: C.faint }}>lettr</span>
      <span style={{ fontFamily: FONT.code, fontSize: 12.5 }}>{name}</span>
    </span>
  );
}

function Btn({ children, primary = false }: { children: React.ReactNode; primary?: boolean }) {
  return (
    <span
      style={{
        height: 22,
        padding: "0 8px",
        display: "inline-flex",
        alignItems: "center",
        fontSize: 12,
        fontWeight: 500,
        color: primary ? C.white : C.ink,
        background: primary ? C.ink : C.white,
        border: `1px solid ${primary ? C.ink : C.border}`,
      }}
    >
      {children}
    </span>
  );
}
