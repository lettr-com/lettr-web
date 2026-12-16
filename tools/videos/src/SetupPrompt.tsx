import React from "react";
import { C, FONT, H, SHADOW_POP } from "./tokens";
import {
  Appear,
  Check,
  Prompt,
  Stage,
  StepRow,
  UserBubble,
  Window,
  ease,
  loopFade,
  scrollFor,
  stack,
  useTime,
} from "./ui";

/**
 * Card 1 on /builders/: a coding agent follows lettr.com/setup-prompt.md. Steps match the prompt:
 * install the official package, read LETTR_API_KEY, send one test with a sandbox key (which sends
 * from dev.uselettr.com and lands in the account owner's inbox).
 */

const PROMPT_LEAD = "Set up Lettr in this app. Follow ";
const PROMPT_URL = "lettr.com/setup-prompt.md";
const PROMPT_TEXT = PROMPT_LEAD + PROMPT_URL;

const WIN = { left: 40, top: 22, width: 320 };
const PAD = 12;
const VIEWPORT = H - WIN.top - 32 - PAD - 14;

const rows = stack([
  { key: "prompt", height: 52, start: 0.3 },
  { key: "read", height: 58, start: 1.7 },
  { key: "install", height: 58, start: 2.5 },
  { key: "env", height: 58, start: 3.5 },
  { key: "file", height: 58, start: 4.2 },
  { key: "send", height: 80, start: 4.9 },
]);

export const SetupPrompt: React.FC = () => {
  const t = useTime();
  // Once the inbox toast lands, lift the run a little more so the last step clears it.
  const lastBottom = rows[rows.length - 1].bottom;
  const scroll = scrollFor(t, [...rows, { start: 6.4, bottom: lastBottom + 60 }], VIEWPORT);
  const fade = loopFade(t);
  const typed = Math.round(PROMPT_TEXT.length * ease(t, 0.35, 0.9, (x) => x));
  const [prompt, read, install, env, file, send] = rows;
  const toast = ease(t, 6.5, 0.5);

  return (
    <Stage>
      <Window
        {...WIN}
        header={
          <>
            <span style={{ fontFamily: FONT.code, fontSize: 12, color: C.subtle }}>~/yourapp</span>
            <span style={{ marginLeft: "auto", fontSize: 12, color: C.faint }}>coding agent</span>
          </>
        }
      >
        <div
          style={{ position: "absolute", left: PAD, right: PAD, top: PAD - scroll, opacity: fade }}
        >
          {t >= prompt.start && (
            <div style={{ position: "absolute", left: 0, right: 0, top: prompt.top }}>
              <UserBubble height={prompt.height}>
                {PROMPT_LEAD.slice(0, typed)}
                <span style={{ whiteSpace: "nowrap" }}>
                  {PROMPT_URL.slice(0, Math.max(0, typed - PROMPT_LEAD.length))}
                </span>
                {typed < PROMPT_TEXT.length && (
                  <span
                    style={{
                      display: "inline-block",
                      width: 1.5,
                      height: 14,
                      background: C.ink,
                      verticalAlign: -2,
                      marginLeft: 1,
                    }}
                  />
                )}
              </UserBubble>
            </div>
          )}
          <Row top={read.top}>
            <StepRow
              t={t}
              start={read.start}
              doneAt={2.3}
              label="Read"
              detail="lettr.com/setup-prompt.md"
            />
          </Row>
          <Row top={install.top}>
            <StepRow
              t={t}
              start={install.start}
              doneAt={3.3}
              icon={<Prompt />}
              label="Execute"
              detail="npm install lettr"
            />
          </Row>
          <Row top={env.top}>
            <StepRow
              t={t}
              start={env.start}
              doneAt={4.0}
              label="Edit .env"
              detail="LETTR_API_KEY=lttr_••••••"
            />
          </Row>
          <Row top={file.top}>
            <StepRow
              t={t}
              start={file.start}
              doneAt={4.7}
              label="Create file"
              detail="lib/email.ts"
            />
          </Row>
          <Row top={send.top}>
            <StepRow
              t={t}
              start={send.start}
              doneAt={6.0}
              height={send.height}
              icon={<Prompt />}
              label="Execute"
              detail="node send-test.js"
              extra={
                <Appear t={t} start={6.05} rise={4}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: 12,
                      color: C.teal,
                    }}
                  >
                    Accepted, sent from dev.uselettr.com
                  </div>
                </Appear>
              }
            />
          </Row>
        </div>
      </Window>

      {toast > 0 && (
        <div
          style={{
            position: "absolute",
            left: 150,
            top: 238,
            width: 226,
            opacity: toast * fade,
            transform: `translateY(${(1 - toast) * 14}px)`,
            background: C.white,
            boxShadow: SHADOW_POP,
            padding: "10px 12px",
            display: "flex",
            gap: 10,
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              background: C.primarySoft,
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
            }}
          >
            <Envelope />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 1, minWidth: 0 }}>
            <span style={{ fontSize: 13, fontWeight: 500, whiteSpace: "nowrap" }}>
              Your test email arrived
            </span>
            <span style={{ fontSize: 11.5, color: C.faint, whiteSpace: "nowrap" }}>
              Inbox · from dev.uselettr.com
            </span>
          </div>
          <div style={{ marginLeft: "auto" }}>
            <Check progress={ease(t, 6.8, 0.3)} />
          </div>
        </div>
      )}
    </Stage>
  );
};

function Row({ top, children }: { top: number; children: React.ReactNode }) {
  return <div style={{ position: "absolute", left: 0, right: 0, top }}>{children}</div>;
}

function Envelope() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14">
      <rect x="1.5" y="3" width="11" height="8" fill="none" stroke={C.primary} strokeWidth="1.3" />
      <path d="M1.8 3.4 L7 7.6 L12.2 3.4" fill="none" stroke={C.primary} strokeWidth="1.3" />
    </svg>
  );
}
