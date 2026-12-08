/**
 * The setup prompt a visitor pastes into an AI coding tool (Claude Code, Cursor, ChatGPT) so it
 * adds Lettr to their app. Adapted from the Lettr app's onboarding prompt (TOPOL-io/lettr,
 * dashboard-lab synthesis/setup.ts) for someone who has no account yet. One source for the
 * homepage's copy button, its markdown twin, /setup-prompt.md and llms.txt; keep the app's
 * version and this one in step. Claims checked by growth on 8 Dec 2026: domains verify when the user
 * presses Verify (or via Cloudflare Domain Connect); say "Lettr checks on its own" only once the
 * automatic re-check from PR 721 ships.
 */
export const setupPromptPath = "/setup-prompt.md";

export const setupPromptUrl = `https://lettr.com${setupPromptPath}`;

export const setupPrompt = `Add transactional email to this app with Lettr (lettr.com).

1. If I don't have a Lettr account yet, I'll sign up free at https://app.lettr.com/register and create a sandbox API key myself. Read the key from the LETTR_API_KEY environment variable. It starts with lttr_. Keep it server-side: never in client code or a committed file.
2. Use Lettr's official package for this stack: lettr/lettr-laravel (then php artisan lettr:init) for Laravel, lettr for Node or Python, lettr/lettr-php for PHP. Anything else can use SMTP: smtp.lettr.com, port 587 (STARTTLS) or 465 (SSL), username lettr, the API key as the password.
3. Send one test email. A sandbox key sends from dev.uselettr.com and delivers only to my own inbox, whatever the "to" address says, and its sends don't fire webhooks. That is expected, not a bug.
4. To email real users later, I add my domain in Lettr under Domains and put its DKIM, CNAME and DMARC records at my DNS host. Then I press Verify on the domain in Lettr (or call POST /api/domains/{domain}/verify). If my DNS is on Cloudflare, Lettr can add the records and verify for me. Then I switch to a live key.

If you support MCP, you can also connect https://app.lettr.com/mcp (OAuth sign-in).

Docs: https://docs.lettr.com (for agents: https://docs.lettr.com/llms.txt)`;

/** The plain-text page agents fetch: a title, one line on what it is, then the prompt as written. */
export function setupPromptMarkdown(): string {
  return `# Set up Lettr with an AI coding tool

Paste the prompt below into Claude Code, Cursor, ChatGPT or another AI coding tool, or follow it yourself if you are that tool. It adds Lettr transactional email to the app you are working in.

${setupPrompt}
`;
}
