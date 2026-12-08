import type { PostArt } from "$lib/blog/art";

export interface PostMeta {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  /** The object on the post's cover; tools/blog-images renders it into every image size. */
  art: PostArt;
}

// Single source of truth for blog post metadata (newest first).
// Used by the blog index listing and the "Related articles" block on each post.
export const posts: PostMeta[] = [
  {
    slug: "one-lettr-account-sends-email-for-all-niftyminds-apps",
    category: "Case study",
    title:
      "niftyminds saved hundreds of hours by automating multiple apps' email from a single Lettr account",
    excerpt:
      "niftyminds, the Czech agency behind the BarberFlow booking app, moved the email of all its apps onto one Lettr account. This case study covers why the agency chose Lettr, how an AI coding assistant built the integration from the API documentation, and the hundreds of hours automated communication has saved.",
    author: "Jack Zagorski",
    date: "December 8, 2026",
    readTime: "4 min read",
    art: { object: "folder", rotate: 10 },
  },
  {
    slug: "free-smtp-servers",
    category: "Fundamentals",
    title: "12 best free SMTP servers, compared",
    excerpt:
      "Twelve free SMTP servers compared on monthly and daily sending limits, with the use cases and senders each one fits.",
    author: "Jack Zagorski",
    date: "November 24, 2026",
    readTime: "12 min read",
    art: { object: "server", rotate: -12 },
  },
  {
    slug: "email-campaigns-from-chatgpt-or-claude",
    category: "Product",
    title: "For marketers: check, schedule, and send email campaigns from ChatGPT or Claude",
    excerpt:
      "ChatGPT and Claude connect to Lettr with one sign-in, and from the chat an assistant can report a campaign's results, build its segments, and schedule or send the campaign. This article covers the sign-in, what the assistant can do before and after a send, and the confirmation step before anything goes out.",
    author: "Jack Zagorski",
    date: "October 21, 2026",
    readTime: "4 min read",
    art: { object: "paper-plane", rotate: -8 },
  },
  {
    slug: "mcp-api-key-scopes",
    category: "Product",
    title: "Scoped API keys for AI agents on Lettr's MCP server",
    excerpt:
      "An AI agent can connect to Lettr's MCP server with its own API key, and the key's permission level fixes which tools the server offers it. This article covers what Full access and Sending only keys give an agent, testing with a sandbox key, and reading one agent's calls in the API logs.",
    author: "Jack Zagorski",
    date: "October 16, 2026",
    readTime: "5 min read",
    art: { object: "key", rotate: -24 },
  },
  {
    slug: "lettr-mcp-server-tools",
    category: "Product",
    title: "Manage an email platform from your AI assistant: Lettr's 79 MCP tools",
    excerpt:
      "An AI assistant such as Claude, ChatGPT, or Cursor can operate Lettr through 79 MCP tools, from sending and scheduling to campaigns, audience management, and delivery diagnostics, with more added as Lettr ships new features. This article covers what the tools do, the two ways to connect, and the guardrails that limit what an assistant can send or change.",
    author: "Jack Zagorski",
    date: "October 6, 2026",
    readTime: "5 min read",
    art: { object: "cursor", rotate: -8 },
  },
  {
    slug: "mailgun-alternatives",
    category: "Fundamentals",
    title: "5 best Mailgun alternatives for transactional email in 2026",
    excerpt:
      "Five Mailgun alternatives (Lettr, Mailtrap, Postmark, Amazon SES, and Twilio SendGrid) compared on log retention, free tiers, pricing at 50,000 and 100,000 emails a month, and traffic separation.",
    author: "Jack Zagorski",
    date: "September 18, 2026",
    readTime: "8 min read",
    art: { object: "envelope-open", rotate: -10 },
  },
  {
    slug: "introducing-multilingual-campaigns",
    category: "Product",
    title: "Introducing multilingual campaigns",
    excerpt:
      "Lettr campaigns can now send one email in several languages, and each contact receives the version that matches their language. This post covers which audiences benefit, what replaces the one-campaign-per-language setup, how messy language values like de-AT or german are handled, and what recipients see.",
    author: "Erik Vlčák",
    date: "September 16, 2026",
    readTime: "5 min read",
    art: { object: "globe", rotate: 10 },
  },
  {
    slug: "zaptime-cut-deliverability-tickets-to-zero",
    category: "Case study",
    title: "Zaptime cut deliverability tickets from dozens a month to zero with Lettr",
    excerpt:
      "Zaptime's customers were reporting that their clients never received booking confirmations, and Amazon SES gave the team no way to find out why. The switch to Lettr took a single day of engineering, and it came down to two things the alternative could not do: manage sending domains for hundreds of customer teams, and process data in the EU.",
    author: "Jack Zagorski",
    date: "September 11, 2026",
    readTime: "4 min read",
    art: { object: "check", rotate: 8, palette: "green" },
  },
  {
    slug: "sendgrid-alternatives",
    category: "Fundamentals",
    title: "5 best SendGrid alternatives for email delivery in 2026, compared",
    excerpt:
      "Five SendGrid alternatives (Lettr, Mailtrap, Postmark, Amazon SES, and Mailgun) compared on free tiers, pricing at 50,000 and 100,000 emails a month, traffic separation, and what each one is actually good at.",
    author: "Jack Zagorski",
    date: "September 10, 2026",
    readTime: "8 min read",
    art: { object: "paper-plane", rotate: 14 },
  },
  {
    slug: "why-lettr-runs-on-lambda-with-bref",
    category: "Engineering",
    title: "Why Lettr runs on AWS Lambda with Bref",
    excerpt:
      "Why Lettr, a Laravel application, runs on AWS Lambda through Bref: the PHP runtimes and single-file deployment Bref provides, how Lettr's serverless.yml splits HTTP, queues, S3 events, and the scheduler into separate functions with no AWS keys anywhere, the Lambda limits we hit, and why Matthieu Napoli deserves the credit.",
    author: "Jakub Gause",
    date: "September 4, 2026",
    readTime: "6 min read",
    art: { object: "lightning", rotate: -12 },
  },
  {
    slug: "meet-adamko",
    category: "Product",
    title: "Meet Adamko, Lettr's AI assistant",
    excerpt:
      "Adamko is Lettr's built-in AI assistant. He sets up a new account from nothing but a website URL, creates branded templates and campaign drafts, diagnoses DNS and delivery problems from live account data, and records every change he makes in a team-wide activity log with one-click undo.",
    author: "Erik Vlčák",
    date: "August 14, 2026",
    readTime: "5 min read",
    art: { object: "at-sign", rotate: -12 },
  },
  {
    slug: "why-we-built-lettr-on-laravel",
    category: "Engineering",
    title: "Why we built Lettr on Laravel",
    excerpt:
      "Why Lettr runs on Laravel and why our Laravel SDK is the most direct integration we offer: the defaults an experienced team would have picked anyway, the mail layer the SDK registers into as a native transport, the packages we run in production (Pest, Cashier, Bref, Spatie), the conventions that make a Laravel codebase legible to a coding assistant, and the community that has kept us on the framework since Laravel 4.",
    author: "Jakub Gause",
    date: "August 11, 2026",
    readTime: "6 min read",
    art: { object: "server", rotate: 6 },
  },
  {
    slug: "why-emails-go-to-spam",
    category: "Deliverability",
    title: "Why your emails go to spam (and how to fix it)",
    excerpt:
      "A diagnostic guide to why emails go to spam: how spam filters actually decide, where to find the evidence (message headers, Google Postmaster Tools, Microsoft SNDS, blocklist checks), and the five causes behind most spam placement, each with the signs that identify it and the fix.",
    author: "Erik Vlčák",
    date: "July 7, 2026",
    readTime: "10 min read",
    art: { object: "inbox-tray", rotate: 8 },
  },
  {
    slug: "how-to-send-bulk-email",
    category: "Fundamentals",
    title: "How to send bulk email the right way",
    excerpt:
      "How to send bulk email that reaches the inbox: the sending limits that rule out Gmail and Outlook mailboxes, the bulk sender requirements Gmail, Yahoo, and Microsoft now enforce, the legal rules in the US, EU, and Canada, and a six-step workflow from permission to monitoring.",
    author: "Erik Vlčák",
    date: "July 4, 2026",
    readTime: "9 min read",
    art: { object: "paper-plane", rotate: -20 },
  },
  {
    slug: "what-is-an-email-api",
    category: "Engineering",
    title: "Email API: what it is and how to choose one",
    excerpt:
      "What an email API is and how it works: the request and response shape, how it differs from an SMTP relay and from mailbox APIs like the Gmail API, what an SMTP API means, the criteria that matter when choosing one, and the free tiers available in 2026.",
    author: "Erik Vlčák",
    date: "July 1, 2026",
    readTime: "8 min read",
    art: { object: "plug", rotate: -10 },
  },
  {
    slug: "best-transactional-email-services",
    category: "Fundamentals",
    title: "Best transactional email services in 2026, compared",
    excerpt:
      "A comparison of ten transactional email services (Lettr, Mailtrap, Postmark, SendGrid, Mailgun, Amazon SES, Resend, MailerSend, Brevo, SMTP2GO): current free tiers, pricing at 50,000 and 100,000 emails a month, deliverability track records, and which service fits which use case.",
    author: "Erik Vlčák",
    date: "June 29, 2026",
    readTime: "11 min read",
    art: { object: "check", rotate: -8 },
  },
  {
    slug: "smtp-relay",
    category: "Engineering",
    title: "SMTP relay: what it is and how to set one up",
    excerpt:
      "What an SMTP relay is, how it differs from a mailbox SMTP server, how relay authentication and the TLS ports (465, 587, 2525) work, a step-by-step setup you can copy, and how a relay compares to IMAP and to a REST email API.",
    author: "Erik Vlčák",
    date: "June 26, 2026",
    readTime: "9 min read",
    art: { object: "server", rotate: -8 },
  },
  {
    slug: "hard-bounce-vs-soft-bounce",
    category: "Deliverability",
    title: "Hard bounce vs. soft bounce: what email bounces mean and how to handle them",
    excerpt:
      "What an email bounce is, the difference between a hard bounce (a permanent failure such as an address that does not exist) and a soft bounce (a temporary one such as a full mailbox), the common causes of each, why a bounce rate above roughly 2% damages sender reputation, and how to handle both kinds correctly.",
    author: "Erik Vlčák",
    date: "June 24, 2026",
    readTime: "7 min read",
    art: { object: "envelope-open", rotate: -16 },
  },
  {
    slug: "mailer-daemon-mail-delivery-subsystem",
    category: "Fundamentals",
    title: "Mailer Daemon and Mail Delivery Subsystem errors explained (and how to fix them)",
    excerpt:
      "What a Mailer Daemon or Mail Delivery Subsystem bounce-back means, the common reasons an email fails to deliver, how to read the SMTP status code in the message, step-by-step fixes for each cause, Gmail and Yahoo specifics, and what bounces that arrive for mail you never sent are telling you.",
    author: "Erik Vlčák",
    date: "June 19, 2026",
    readTime: "8 min read",
    art: { object: "mailbox", rotate: 6 },
  },
  {
    slug: "email-attachment-size-limits",
    category: "Fundamentals",
    title: "Email attachment size limits by provider (and how to send large files)",
    excerpt:
      "The attachment size limits for Gmail, Outlook, Yahoo, and iCloud Mail, why the real ceiling is lower than the number suggests because of encoding overhead, and the practical ways to send a file that is too big to attach, including large video.",
    author: "Erik Vlčák",
    date: "June 15, 2026",
    readTime: "6 min read",
    art: { object: "document", rotate: -10 },
  },
  {
    slug: "onboarding-email-best-practices",
    category: "Fundamentals",
    title: "Onboarding email best practices (with examples and templates)",
    excerpt:
      "A practical guide to onboarding email sequences: what an onboarding email is, how to time and structure the welcome-to-activation flow, the best practices that matter (subject lines, personalization, a single CTA, the metrics to track), teardown examples, copy-paste templates, and how to send the sequence programmatically.",
    author: "Erik Vlčák",
    date: "June 12, 2026",
    readTime: "9 min read",
    art: { object: "bell", rotate: 10 },
  },
  {
    slug: "email-deliverability-checklist",
    category: "Deliverability",
    title: "Email deliverability checklist",
    excerpt:
      "A complete email deliverability checklist covering authentication (SPF, DKIM, DMARC), list hygiene, content and spam triggers, sender reputation and IP warmup, and the monitoring metrics to watch, with a printable summary at the end.",
    author: "Erik Vlčák",
    date: "June 9, 2026",
    readTime: "9 min read",
    art: { object: "check", rotate: -10 },
  },
  {
    slug: "email-signature-size-and-dimensions",
    category: "Fundamentals",
    title: "Email signature size and dimensions",
    excerpt:
      "The recommended pixel dimensions, file size, and format for an email signature, how signatures render in Gmail, Outlook, and Apple Mail, and the common mistakes that make them break on mobile or load slowly.",
    author: "Erik Vlčák",
    date: "June 6, 2026",
    readTime: "5 min read",
    art: { object: "at-sign", rotate: 10 },
  },
  {
    slug: "introducing-lettr-marketing-audiences-and-campaigns",
    category: "Product",
    title: "Introducing marketing emails in Lettr",
    excerpt:
      "Marketing email now lives inside Lettr. The new module adds Audiences for managing who you send to and Campaigns for designing and sending bulk email, all in the same account and on the same domains you already use for transactional sending.",
    author: "Erik Vlčák",
    date: "June 2, 2026",
    readTime: "7 min read",
    art: { object: "megaphone", rotate: -8 },
  },
  {
    slug: "managing-lettr-from-your-ai-assistant",
    category: "Product",
    title: "Managing Lettr from your AI assistant: the MCP integration",
    excerpt:
      "How Lettr's MCP integration lets an AI assistant call the Lettr API in plain language: what MCP is, what the tools cover, the difference between the remote and local servers, how to set up each one, and which tasks suit a chat interface versus the dashboard.",
    author: "Erik Vlčák",
    date: "May 27, 2026",
    readTime: "5 min read",
    art: { object: "cursor", rotate: 12 },
  },
  {
    slug: "the-hidden-cost-of-diy-transactional-email",
    category: "Deliverability",
    title: "The hidden cost of DIY transactional email",
    excerpt:
      "The real cost of running your own transactional email stack: deliverability drift, no delivery logs, on-call time spent on bounces and blocklists, and template changes that require a deploy. What DIY actually costs beyond infrastructure, and what a managed alternative replaces.",
    author: "Erik Vlčák",
    date: "May 13, 2026",
    readTime: "5 min read",
    art: { object: "bar-chart", rotate: -6 },
  },
  {
    slug: "how-to-warm-up-a-sending-domain",
    category: "Deliverability",
    title: "How to warm up a new sending domain",
    excerpt:
      "How to build sending reputation on a new domain by ramping volume gradually: who needs a warm-up, which recipients and content to send first, two sample ramp schedules, the bounce and complaint signals to watch, and the stop signals that mean pause immediately.",
    author: "Erik Vlčák",
    date: "April 22, 2026",
    readTime: "9 min read",
    art: { object: "clock", rotate: 10 },
  },
  {
    slug: "separate-transactional-and-marketing-email",
    category: "Deliverability",
    title: "Why you should separate transactional and marketing email",
    excerpt:
      "Why transactional and marketing email belong on separate subdomains: how shared sender reputation lets a marketing campaign drag 2FA codes into spam, how to classify the gray-area emails that sit between the two, and what the legal rules add on top.",
    author: "Erik Vlčák",
    date: "April 8, 2026",
    readTime: "7 min read",
    art: { object: "folder", rotate: -8 },
  },
  {
    slug: "smtp-vs-rest-api-how-to-choose",
    category: "Engineering",
    title: "SMTP vs. REST API: how to choose and when to switch",
    excerpt:
      "How SMTP and REST API email transports differ in practice (statefulness, serverless fit, templates, idempotency, error handling), when each is the right choice, and a step-by-step plan for migrating from SMTP to a REST API.",
    author: "Erik Vlčák",
    date: "March 18, 2026",
    readTime: "8 min read",
    art: { object: "at-sign", rotate: 14 },
  },
  {
    slug: "spf-dkim-dmarc-explained-for-developers",
    category: "Deliverability",
    title: "SPF, DKIM, and DMARC explained for developers",
    excerpt:
      "What SPF, DKIM, and DMARC each do, how they fit together to stop email spoofing, and how to read the DNS records and authentication headers to tell whether they're working.",
    author: "Erik Vlčák",
    date: "March 4, 2026",
    readTime: "10 min read",
    art: { object: "shield", rotate: 8 },
  },
  {
    slug: "the-journey-of-an-email",
    category: "Engineering",
    title: "The journey of an email: from API call to inbox",
    excerpt:
      "A step-by-step walkthrough of what happens to an email between your API call and the recipient's inbox: validation, message assembly, DKIM signing, DNS routing, the SMTP handshake, authentication, content filtering, and placement.",
    author: "Erik Vlčák",
    date: "February 18, 2026",
    readTime: "11 min read",
    art: { object: "paper-plane", rotate: -14 },
  },
  {
    slug: "what-is-transactional-email",
    category: "Fundamentals",
    title: "How transactional email actually works",
    excerpt:
      "What separates transactional email from marketing email, why inbox providers and regulators treat them differently, and how to keep these messages reliable in production.",
    author: "Erik Vlčák",
    date: "February 4, 2026",
    readTime: "6 min read",
    art: { object: "envelope-open", rotate: 6 },
  },
];

/**
 * Returns related posts for a given slug, preferring the same category and
 * filling the remaining slots with the most recent other posts. Guarantees up
 * to `limit` results so every post gets a full "Related articles" block.
 */
export function getRelatedPosts(slug: string | undefined, limit = 3): PostMeta[] {
  const others = posts.filter((post) => post.slug !== slug);
  const current = posts.find((post) => post.slug === slug);
  if (!current) return others.slice(0, limit);

  const sameCategory = others.filter((post) => post.category === current.category);
  const rest = others.filter((post) => post.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
