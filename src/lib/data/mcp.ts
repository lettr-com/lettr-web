import type { SwitcherTab } from "$lib/home/codeSamples";

/*
 * Facts for /platform/mcp/ (redesign, Dec 2026). Checked on 8 Dec 2026 against docs.lettr.com
 * (learn/mcp/introduction, learn/mcp/setup, learn/mcp/api-key-auth, learn/mcp/tools-reference) and the
 * Lettr app (TOPOL-io/lettr main: app/Mcp/Servers/LettrServer.php registers 79 tools for every team plus
 * 13 automation tools for teams in the preview; routes/ai.php puts no plan check on /mcp; key scopes in
 * app/Mcp/Auth/RequiresApiKeyScope.php; the team rules in TeamSource and McpCallerResolver).
 * Dropped from the old page: mcp.lettr.com (it does not answer, the server is app.lettr.com/mcp), "last
 * used" timestamps on keys, key rotation and suppression clean-up (no such tools), read-only keys (keys are
 * full access or sending only), /v1/send (sending is POST /api/emails) and "all actions are logged" (only
 * key-authenticated calls show in the API logs).
 */

export interface Faq {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}

const docs = "https://docs.lettr.com";
export const mcpServerUrl = "https://app.lettr.com/mcp";
export const mcpSetupHref = `${docs}/learn/mcp/setup`;
export const mcpKeyHref = `${docs}/learn/mcp/api-key-auth`;
export const mcpToolsHref = `${docs}/learn/mcp/tools-reference`;
export const mcpIntroHref = `${docs}/learn/mcp/introduction`;

/** The connect panel under the hero. Commands and config as learn/mcp/setup writes them. */
export const connectTabs: SwitcherTab[] = [
  {
    id: "claude-code",
    label: "Claude Code",
    lang: "bash",
    code: `claude mcp add --transport http lettr https://app.lettr.com/mcp

# Then run /mcp, pick lettr and sign in to Lettr in your browser.`,
  },
  {
    id: "cursor",
    label: "Cursor",
    lang: "json",
    code: `{
  "mcpServers": {
    "lettr": {
      "url": "https://app.lettr.com/mcp"
    }
  }
}`,
  },
];

export const mcpFacts: { term: string; value: string }[] = [
  { term: "Server", value: "app.lettr.com/mcp, hosted by Lettr" },
  { term: "Sign-in", value: "Your Lettr login (OAuth), or an API key where there's no browser" },
  {
    term: "Works with",
    value: "Claude, Claude Code, ChatGPT, Cursor, GitHub Copilot and other remote MCP clients",
  },
  {
    term: "Tools",
    value: "79, for sending, templates, domains, webhooks, campaigns, audience and monitoring",
  },
  {
    term: "Approvals",
    value: "Tools that send, overwrite or delete are marked, so your client can ask you first",
  },
  { term: "Price", value: "Included on every plan, Free too" },
];

/** The nine areas of learn/mcp/setup's "Available tools", each with a request a person might type. */
export const toolAreas: { title: string; body: string; ask: string }[] = [
  {
    title: "Emails",
    body: "Send directly or from a template, list sent emails, and show one email's delivery timeline.",
    ask: "Send the order-confirmation template to buyer@example.com with order_id 12345.",
  },
  {
    title: "Scheduled emails",
    body: "Schedule emails for later, look them up, and cancel them before they go out.",
    ask: "Schedule the weekly-digest template to team@example.com for Monday at 9am.",
  },
  {
    title: "Templates",
    body: "Read, create, update and delete templates, and check which merge tags they need.",
    ask: "Which merge tags does the welcome template need?",
  },
  {
    title: "Domains",
    body: "Add, verify and delete sending domains, and find out why one won't verify.",
    ask: "Why won't notifications.acme.com verify?",
  },
  {
    title: "Webhooks",
    body: "List, create, update and delete the webhooks that post events to your app.",
    ask: "Send bounce events to https://acme.com/hooks/lettr.",
  },
  {
    title: "Campaigns",
    body: "List campaigns and what happened to them, and send, schedule or unschedule them.",
    ask: "How did last week's newsletter do?",
  },
  {
    title: "Audience",
    body: "Manage contacts, lists, topics, properties and segments, one at a time or in bulk.",
    ask: "Add these five addresses to the Beta testers list.",
  },
  {
    title: "Monitoring",
    body: "Check sending health, read analytics and template stats, and browse events and API logs.",
    ask: "Is anything wrong with my sending today?",
  },
  {
    title: "Account",
    body: "See which team it's working in, and list API keys by prefix, never the full key.",
    ask: "Which team are you working in?",
  },
];

export const safetyCards: { title: string; body: string }[] = [
  {
    title: "It asks before it acts.",
    body: "Tools that send email, overwrite data or delete it are marked as destructive, so clients that support it, like Claude, can ask you to approve each call. A campaign send goes to its whole audience, so check it before you approve.",
  },
  {
    title: "It works as you.",
    body: "Signed in with your Lettr login, every tool runs with your team permissions, exactly like the dashboard. It can't reach another team's data.",
  },
  {
    title: "It knows which team.",
    body: "In more than one team? Pin one in the server address, like app.lettr.com/mcp?team=41, and the assistant can't act on any other. Ask it which team it's in, and it tells you why.",
  },
];

export const connectSteps: { title: string; body: string }[] = [
  {
    title: "Add the server",
    body: "In your AI tool, add a remote MCP server with the address app.lettr.com/mcp.",
  },
  {
    title: "Sign in to Lettr",
    body: "A browser window opens. Sign in and allow access. There's no API key to create or store.",
  },
  {
    title: "Ask something",
    body: 'Try "List my sending domains". If your domains come back, you\'re connected.',
  },
];

export const clients: { name: string; icon: string }[] = [
  { name: "Claude", icon: "/images/icons/claude.svg" },
  { name: "Claude Code", icon: "/images/icons/claude.svg" },
  { name: "ChatGPT", icon: "/images/icons/chat-gpt.svg" },
  { name: "Cursor", icon: "/images/icons/cursor.svg" },
  { name: "GitHub Copilot", icon: "/images/icons/copilot.svg" },
];

export const mcpReads: { title: string; body: string; href: string; external: boolean }[] = [
  {
    title: "Set up the MCP server",
    body: "Step by step for Claude, Claude Code, ChatGPT, Cursor and Copilot.",
    href: mcpSetupHref,
    external: true,
  },
  {
    title: "Connect with an API key",
    body: "For CI, cron jobs and headless agents: what each kind of key can reach.",
    href: mcpKeyHref,
    external: true,
  },
  {
    title: "Tools reference",
    body: "Every tool by name, with the ones that need your approval marked.",
    href: mcpToolsHref,
    external: true,
  },
  {
    title: "Lettr for AI agents",
    body: "How agents connect, what they can do, and the limits they work within.",
    href: "/ai/",
    external: false,
  },
  {
    title: "Analytics and logs",
    body: "The events, analytics and API logs your assistant reads from.",
    href: "/platform/analytics/",
    external: false,
  },
  {
    title: "Email API",
    body: "Send from your code with the REST API, SMTP and official SDKs.",
    href: "/email-api/",
    external: false,
  },
];

export const mcpFaqs: Faq[] = [
  {
    question: "What is MCP?",
    answer:
      "The Model Context Protocol is an open standard that lets AI assistants use outside tools. Lettr's MCP server gives your assistant tools for your Lettr account, so you can ask in plain words instead of opening the dashboard or writing code.",
    links: [{ label: "MCP in the docs", href: mcpIntroHref }],
  },
  {
    question: "Which AI tools can connect?",
    answer:
      "Claude (on claude.ai and Claude Desktop), Claude Code, ChatGPT, Cursor and GitHub Copilot, and any other client that supports remote MCP servers. Custom MCP plugins aren't available on every ChatGPT plan.",
    links: [{ label: "Setup for each tool", href: mcpSetupHref }],
  },
  {
    question: "Do I need an API key?",
    answer:
      "No. Most clients sign you in to Lettr in the browser. Use an API key only where there's no browser, like CI, cron jobs or headless agents. A Sending only key can send, schedule and cancel scheduled emails, and nothing else.",
    links: [{ label: "Connect with an API key", href: mcpKeyHref }],
  },
  {
    question: "Can the assistant send email without asking me?",
    answer:
      "Tools that send email, overwrite data or delete it are marked as destructive. Clients that support this, like Claude, ask you to approve each of those calls. Whether they ask depends on your client and its settings.",
    links: [{ label: "Tools reference", href: mcpToolsHref }],
  },
  {
    question: "Does it cost extra?",
    answer:
      "No. The MCP server is included on every plan, Free too. Emails it sends count toward your plan like any other email.",
  },
  {
    question: "What happened to the lettr-mcp npm package?",
    answer:
      "It ran on your own machine and is no longer updated. The hosted server now takes API keys too, so switching takes one command and the same key.",
  },
];
