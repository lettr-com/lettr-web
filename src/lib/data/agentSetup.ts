import type { SwitcherTab } from "$lib/home/codeSamples";

/*
 * The two ways to start with Lettr, shared by the homepage, /builders/ and /ai/
 * (docs/design/ai-positioning.md). Every command is copied from the live docs on 9 Dec 2026:
 * docs.lettr.com/resources/sdks for packages, docs.lettr.com/learn/mcp/setup and
 * /learn/mcp/api-key-auth for MCP. Only clients the docs cover get a command; Codex, Windsurf,
 * Lovable and Replit are not documented (and Lovable and Replit can't complete the OAuth
 * redirect), so they are never named as supported.
 */

export const mcpUrl = "https://app.lettr.com/mcp";

export const docsLinks = {
  quickstart: "https://docs.lettr.com/quickstart",
  sdks: "https://docs.lettr.com/resources/sdks",
  mcpIntro: "https://docs.lettr.com/learn/mcp/introduction",
  mcpSetup: "https://docs.lettr.com/learn/mcp/setup",
  mcpKeyAuth: "https://docs.lettr.com/learn/mcp/api-key-auth",
  mcpTools: "https://docs.lettr.com/learn/mcp/tools-reference",
  sandboxKeys: "https://docs.lettr.com/learn/api-keys/sandbox",
  keyPermissions: "https://docs.lettr.com/learn/api-keys/permissions",
  agentEmail: "https://docs.lettr.com/knowledge-base/use-cases/ai-agent-email",
  domains: "https://docs.lettr.com/learn/domains/introduction",
  templates: "https://docs.lettr.com/learn/templates/introduction",
  llmsTxt: "https://docs.lettr.com/llms.txt",
  llmsFullTxt: "https://docs.lettr.com/llms-full.txt",
  openApi: "https://app.lettr.com/openapi.json",
  supabase: "https://docs.lettr.com/quickstart/smtp/supabase",
  nextjs: "https://docs.lettr.com/quickstart/nodejs/nextjs",
  serverless: "https://docs.lettr.com/quickstart/serverless/introduction",
} as const;

/** How each documented client connects to the hosted MCP server. OAuth where the client signs in; a key header for the rest. */
export const agentTabs: SwitcherTab[] = [
  {
    id: "claude-code",
    label: "Claude Code",
    lang: "bash",
    code: `claude mcp add --transport http lettr \\
  ${mcpUrl}

# then run /mcp, pick lettr and sign in`,
  },
  {
    id: "claude-desktop",
    label: "Claude Desktop",
    lang: "yaml",
    code: `# Customize → Connectors → Add custom connector
name: Lettr
url: ${mcpUrl}
# then Connect and sign in`,
  },
  {
    id: "cursor",
    label: "Cursor",
    lang: "json",
    code: `{
  "mcpServers": {
    "lettr": {
      "url": "${mcpUrl}",
      "headers": { "Authorization": "Bearer lttr_xxxxxxxxx" }
    }
  }
}`,
  },
  {
    id: "any",
    label: "Any client",
    lang: "json",
    code: `{
  "url": "${mcpUrl}",
  "headers": { "Authorization": "Bearer lttr_xxxxxxxxx" }
}`,
  },
];
