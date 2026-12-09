# AI-era positioning: "The email layer for your app"

Owner brief, 9 Dec 2026. Lettr is headless today (REST API, SMTP, SDKs, a hosted MCP server). The site undersold that. This is not a pivot to an AI product: Lettr is email infrastructure that works the same for a person in the dashboard, a developer in code and a coding agent over MCP.

**Line:** The email layer for your app.
**Principles:** API-first. Human-friendly. Agent-ready.

## What is true today (checked 9 Dec 2026)

Sources: `lettr-app` (`routes/ai.php`, `app/Mcp/`), live docs.lettr.com (`learn/mcp/*`), the docs session (lettr-com/docs PR 101) and the growth research in `lettr-shared-intelligence/api-first-growth-2026-12/`.

| Fact                                                                                                                                                                 | Safe wording                                                                         |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Hosted MCP server at `https://app.lettr.com/mcp`, streamable HTTP                                                                                                    | "Connect any MCP client that supports remote HTTP servers"                           |
| Auth: OAuth 2.1 in the browser (recommended), or `Authorization: Bearer lttr_…` for CI and headless agents                                                           | "Sign in with OAuth, or pass an API key"                                             |
| A key belongs to one team; OAuth callers pin a team (`?team=` or `Lettr-Team-Id`)                                                                                    | "An agent only sees the team you connect it to"                                      |
| Key levels: Full access, or Sending only. Tools a key can't use are hidden                                                                                           | Never "read-only" or "custom scopes"                                                 |
| Sandbox keys read and send, but can't write; sends go to the key owner's inbox                                                                                       | "Safe for an agent you're still testing"                                             |
| Destructive tools carry the MCP `destructive` annotation                                                                                                             | "Clients like Claude can ask before they delete or send" (not "every client")        |
| 10 requests a second per team on MCP, shared with REST                                                                                                               | quote the number only where limits are the topic                                     |
| ~79 documented tools: domains, emails, templates, webhooks, campaigns, audience, analytics, logs                                                                     | "Domains, templates, sending, campaigns, contacts, webhooks and logs"                |
| Automations tools exist but are feature-flagged and undocumented                                                                                                     | do not mention                                                                       |
| Documented clients: Claude Code, Claude.ai and Desktop, ChatGPT, Cursor, GitHub Copilot                                                                              | show a command only for Claude Code and the generic JSON; link the docs for the rest |
| Not documented: Codex, Windsurf, Lovable, Replit, Zed. Lovable and Replit are not in the OAuth redirect allowlist                                                    | never name them as supported                                                         |
| `lettr-mcp` npm (stdio) is deprecated                                                                                                                                | never offer it                                                                       |
| No official agent skill, no CLI                                                                                                                                      | never claim one                                                                      |
| `lettr.com/setup-prompt.md` is the canonical agent prompt; docs.lettr.com/llms.txt, llms-full.txt and `.md` pages exist; OpenAPI 3.1 at `app.lettr.com/openapi.json` | link them                                                                            |

## Homepage

### Order

| #    | Section                                                                              | Change                                                                                                                                                                                                                                                  |
| ---- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Hero                                                                                 | **Modified.** H1 "The email layer / for your app." Lead keeps "transactional and marketing" and adds the agent. Keeps Get started + Copy setup prompt and the three trust badges. Agent body added to the orbit; the server body's story now names MCP. |
| 2    | **Two ways to start** (new)                                                          | First section after the hero: Set up manually / Set up with your agent. AI first appears in the hero (sprite, lead, copy-prompt button) and becomes actionable here.                                                                                    |
| 3    | Make all your emails accessible                                                      | Preserved. It is the "human-friendly" proof.                                                                                                                                                                                                            |
| 4    | **API-first. Human-friendly. Agent-ready.**                                          | **Replaces** the Free / EU / Topol cards in the same slot and component. The three trust facts move to one line under the cards, and stay in the hero badges, pricing and FAQ.                                                                          |
| 5–12 | Lanes, marquee, case study, record, deliverability, invoice, switching, FAQ, closing | Preserved. FAQ gains "Can my coding agent set up Lettr?".                                                                                                                                                                                               |

Page title stays "Email API for SaaS – Transactional and Marketing | Lettr" (ranking terms). The default meta description now names the MCP server.

### Two ways to start: variations

1. **Two equal cards (chosen).** Manual on ink, agent on plum, same height. Both list the same three outcomes (domain, template, first send) so the paths read as equivalent. Manual: install line per stack, quickstart and SDK links. Agent: client tabs (Claude Code, Claude Desktop, Cursor, other clients) with the real command or config, plus the copy-prompt button. Works stacked on mobile.
2. **One stage with a Manual / Agent switch.** Clean, but hides one path and repeats the Devs/Teams switch right below.
3. **Side-by-side steps.** Three rows (domain, template, send), each with "by hand" and "tell your agent" columns. The clearest equivalence, but dense, and it breaks down on phones. Its idea survives in variation 1's shared step list.
4. **One terminal, two transcripts.** Manual commands vs an agent session. Expressive, but reads as developer-only and repeats the code cards above and below.

### Principles cards

Same `PointCards` layout (plum panel, one dithered object, title, one line), because it already gives each point a large graphic. Art: new code braces for API-first (the plug already means "API" on /email-api/), the editor cursor for human-friendly, the new agent terminal for agent-ready. Both new sprites are in `tools/blog-images/sprites/` and rendered by `vp run home:art`.

### Globe

New sixth body, `agent`: a chunky terminal with a `>_` screen and an antenna, drawn with `new-object.mjs` and dithered in the server/shield ink palette at the orbit's 4px cells. Rejected candidates: a robot head (fine, more generic), a rover with an envelope (unreadable at orbit size), a connector (off-model). Server story: "REST API, SMTP, SDKs or MCP."

## /builders/ and /ai/

|               | /builders/                                                                                                                                                       | /ai/                                                                                                                                                                                              |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Question      | Who is building, and what can they ship?                                                                                                                         | How does Lettr work with agents?                                                                                                                                                                  |
| Search intent | "email for my app", "add email to lovable / vibe-coded app", "transactional email for indie hackers"                                                             | "email MCP server", "send email from Claude Code", "headless email API for agents"                                                                                                                |
| Narrative     | Outcomes (resets, verification, receipts, notifications, onboarding, newsletters) → two ways to start → transactional + marketing in one account → pricing → FAQ | Headless by design → connect (OAuth / key, Claude Code command, generic JSON) → what an agent can do → safety (team scope, key levels, sandbox, annotations, limits) → resources for agents → FAQ |
| Conversion    | Start free / copy setup prompt                                                                                                                                   | Connect MCP / copy setup prompt / docs                                                                                                                                                            |

`/platform/mcp/` stays (it ranks for "MCP server" and is in the nav) as the tool reference; its wrong endpoint and "read-only scoped keys" claim are fixed. `/ai/` links to it.

### Wireframe: /builders/

```
H1  Email for whatever / you're building.      [Start free] [Copy setup prompt]
    lead: password resets to newsletters, one account, by hand or with your agent
──  What will you send?  6 large cards: reset · verification · receipt · notification · onboarding · newsletter
──  Two ways to start   (same component as the homepage)
──  Product email and newsletters, one account   (lanes recap: transactional per email, marketing per contact)
──  Grows with you   (sandbox → domain → live key; team editor; logs)
──  Pricing (InvoiceSection)  ·  FAQ  ·  related links
```

### Wireframe: /ai/

```
H1  Email infrastructure / your agent can run.   [Connect over MCP ↓] [Copy setup prompt]
──  Headless by design: API · SMTP · SDK · MCP   (one surface each, same team, same logs)
──  Connect your agent: tabs Claude Code · Claude Desktop · Cursor · Any MCP client  + OAuth vs key
──  What an agent can do: domains · templates · sending · campaigns & contacts · webhooks · logs & analytics (prompt examples)
──  Stays inside the lines: team scope · Full / Sending-only keys · sandbox keys · destructive annotations · rate limit
──  Built for agents to read: setup-prompt.md · docs llms.txt · OpenAPI · markdown twins
──  FAQ  ·  related
```

## Agent-friendliness of the site

Already in place: a Markdown twin of every page (`src/lib/agents/`), `static/llms.txt`, `/setup-prompt.md`, per-section llms.txt for changelog, glossary and integrations, FAQPage JSON-LD, server-rendered content. Added here: /ai/ and /builders/ in llms.txt and the sitemap, `HowTo`-free plain steps, copyable commands in the HTML (not only in images), links to the OpenAPI spec.

Not worth adding: a site-level `AGENTS.md`, an `.well-known/mcp` file (no standard clients read), a skill that doesn't exist.

## Flags (needs product or docs work, not claimed)

- No official agent skill or CLI.
- Lovable and Replit cannot use OAuth (not in the redirect allowlist); Codex and Windsurf are untested.
- MCP setup docs list a verified domain as an OAuth prerequisite; check whether that's still true.
- docs.lettr.com/quickstart's agent prompt differs from lettr.com/setup-prompt.md (no sandbox step).
- The docs' GitHub Copilot tab describes an extension; VS Code has built-in MCP now.
- No read-only key level; it would make "let an agent check your logs" safer.
- Growth research (06, P9) advised against an "email for AI agents" page because agent inboxes need inbound by API (dashboard-only today). /ai/ is about integrating and operating Lettr with agents, not agent inboxes, and says nothing about receiving mail.

## Update, 9 Dec 2026 (owner review)

- The "Two ways to start" section (StartPaths) is off the homepage at the owner's request. The homepage now goes hero, dev teams section, principles cards.
- On /builders/ the two code-snippet cards became three cards with looping UI animations, after a reference of three illustrated product cards: "Paste one prompt." (an agent following the setup prompt to the sandbox test email), "Or connect over MCP." (real MCP tool names, the person adding DNS and allowing the send) and "Check its work." (the send in Emails with its Accepted, Delivered, Opened timeline). Component: `AgentCards.svelte` with `LoopVideo.svelte`. The manual path survives as the "Or set it up by hand" link to the quickstart.
- The animations are Remotion compositions in `tools/videos/`, built in the manner of the unplain-videos project (floating panels, cursor, soft canvas) but in Lettr's system. Posters are the finished state and are all a reduced-motion visitor sees. StartPaths and the manual install tabs were removed as unused.
