import type { SwitcherTab } from "$lib/home/codeSamples";

/*
 * Content for /email-api/ (redesign, Dec 2026). Every fact here was checked against
 * docs.lettr.com on 2026-12-01: base URL and Bearer auth (api-reference/introduction),
 * 50 recipients and 3 requests a second per team (api-reference/rate-limit), the
 * Idempotency-Key header with a 24-hour window (learn/sending/idempotency), sandbox keys
 * (learn/api-keys/sandbox), 22 webhook event types (learn/webhooks/event-types), 7 retries
 * over about 35 hours (learn/webhooks/retries), SMTP on smtp.lettr.com:587 with STARTTLS
 * (quickstart/smtp/introduction), and the SDK list (resources/sdks). Product truth for the
 * rest: docs/growth/mailchimp-opportunity-2026-11/research/05-lettr-capabilities.md.
 */

/** "Send your first email", on the dark code card. Placeholders only. */
export const sendTabs: SwitcherTab[] = [
  {
    id: "curl",
    label: "cURL",
    lang: "bash",
    code: `curl -X POST https://app.lettr.com/api/emails \\
  -H "Authorization: Bearer $LETTR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -H "Idempotency-Key: reset-4821" \\
  -d '{
    "from": "hello@yourdomain.com",
    "to": ["alex@example.com"],
    "subject": "Reset your password",
    "html": "<p>Your reset link is inside.</p>"
  }'`,
  },
  {
    id: "node",
    label: "Node.js",
    lang: "typescript",
    code: `import { Lettr } from 'lettr';

const client = new Lettr(process.env.LETTR_API_KEY!);

const { data, error } = await client.emails.send({
    from: 'hello@yourdomain.com',
    to: ['alex@example.com'],
    subject: 'Reset your password',
    html: '<p>Your reset link is inside.</p>',
});`,
  },
  {
    id: "python",
    label: "Python",
    lang: "python",
    code: `import os
import lettr

client = lettr.Lettr(os.environ["LETTR_API_KEY"])

response = client.emails.send(
    from_email="hello@yourdomain.com",
    to=["alex@example.com"],
    subject="Reset your password",
    html="<p>Your reset link is inside.</p>",
)`,
  },
  {
    id: "laravel",
    label: "Laravel",
    lang: "php",
    code: `use Lettr\\Laravel\\Facades\\Lettr;

Lettr::emails()->sendHtml(
    from: 'hello@yourdomain.com',
    to: 'alex@example.com',
    subject: 'Reset your password',
    html: '<p>Your reset link is inside.</p>',
);`,
  },
  {
    id: "php",
    label: "PHP",
    lang: "php",
    code: `use Lettr\\Lettr;

$lettr = Lettr::client(getenv('LETTR_API_KEY'));

$lettr->emails()->sendHtml(
    from: 'hello@yourdomain.com',
    to: 'alex@example.com',
    subject: 'Reset your password',
    html: '<p>Your reset link is inside.</p>',
);`,
  },
];

/** The at-a-glance card: the facts an engineer, or an AI agent, looks up first. */
export const apiFacts: { term: string; value: string; code?: boolean }[] = [
  { term: "Endpoint", value: "POST https://app.lettr.com/api/emails", code: true },
  { term: "Auth", value: "Bearer API key" },
  { term: "SDKs", value: "Node.js, PHP, Laravel, Python, Go, Rust, Java" },
  { term: "SMTP", value: "smtp.lettr.com, port 465 or 587 (STARTTLS)" },
  { term: "Per request", value: "Up to 50 recipients" },
  { term: "Webhooks", value: "22 event types, retried for about 35 hours" },
  { term: "Logs", value: "Kept for 30 days (up to 90 on Enterprise)" },
  { term: "Free tier", value: "3,000 emails a month, no card" },
  { term: "Data", value: "Hosted in the EU, sent from the EU" },
];

/** The 22 webhook event types, by category, as named in the docs. */
export const webhookEvents: { group: string; events: string[] }[] = [
  {
    group: "Message",
    events: [
      "message.injection",
      "message.delivery",
      "message.bounce",
      "message.delay",
      "message.out_of_band",
      "message.spam_complaint",
      "message.policy_rejection",
    ],
  },
  {
    group: "Engagement",
    events: [
      "engagement.open",
      "engagement.initial_open",
      "engagement.click",
      "engagement.amp_open",
      "engagement.amp_initial_open",
      "engagement.amp_click",
    ],
  },
  {
    group: "Generation",
    events: ["generation.generation_failure", "generation.generation_rejection"],
  },
  {
    group: "Unsubscribe",
    events: ["unsubscribe.list_unsubscribe", "unsubscribe.link_unsubscribe"],
  },
  {
    group: "Inbound relay",
    events: [
      "relay.relay_injection",
      "relay.relay_delivery",
      "relay.relay_rejection",
      "relay.relay_tempfail",
      "relay.relay_permfail",
    ],
  },
];

export const useCases = [
  "Welcome and email verification",
  "Password resets and magic links",
  "Security alerts and 2FA codes",
  "Receipts and invoices",
  "Usage and limit warnings",
  "Account and system updates",
];

const docs = "https://docs.lettr.com";

/** "Does Lettr support idempotency keys?": the exact phrase growth found Lettr ranking for. */
export const idempotencyFacts = [
  {
    title: "24 hours",
    body: "A retry with the same key, payload and API key inside 24 hours returns the original result.",
  },
  {
    title: "Replays are free",
    body: "A replayed request sends nothing and doesn't count toward your quota.",
  },
  {
    title: "Conflicts are caught",
    body: "The same key with a different payload returns 409 instead of a second email.",
  },
  {
    title: "Sends and campaigns",
    body: "Works on POST /emails and POST /campaigns. Scheduled sends ignore it.",
  },
];

/** "How does Lettr protect deliverability?" Checked against docs.lettr.com, 1 Dec 2026. */
export const deliverabilityItems = [
  {
    title: "SPF, DKIM, DMARC and BIMI",
    body: "Authentication set up with guided DNS records, and your logo in Gmail and Yahoo with BIMI.",
  },
  {
    title: "One-click DNS",
    body: "Domain Connect adds every record through Cloudflare, with no copying and pasting.",
  },
  {
    title: "Your own domains",
    body: "Custom return-path and tracking domains, so SPF and links align with your brand.",
  },
  {
    title: "Bounce tracking",
    body: "Bounces, delays and complaints arrive as webhooks. Soft bounces retry with backoff.",
  },
  {
    title: "Automatic suppression",
    body: "Hard bounces, complaints and unsubscribes are suppressed before they hurt your reputation.",
  },
  {
    title: "Alerts and status",
    body: "Alerts for DNS problems and API failures, and a public status page.",
  },
];

/**
 * The questions people and AI agents ask about an email API, ranked by the growth session's
 * evidence (AI benchmark, GSC and Bing queries, 1 Dec 2026), answered first and in full so
 * each answer stands on its own when quoted. Also the page's FAQPage JSON-LD.
 */
export const emailApiFaqs: {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}[] = [
  {
    question: "How do I send my first email with the Lettr API?",
    answer:
      "Create an API key and send a POST request to https://app.lettr.com/api/emails with a Bearer token and a JSON body with from, to, subject and html or text, or make the same call from an SDK. The response returns a request_id. With a sandbox key you can do this before you set up any DNS.",
    links: [{ label: "Sending quickstart", href: `${docs}/learn/sending/introduction` }],
  },
  {
    question: "Can I test the API before setting up DNS?",
    answer:
      "Yes. A sandbox API key sends every email to your own inbox from a pre-verified sandbox domain, so you can make real requests without verifying a domain. Sandbox sends are free and don't count toward your quota.",
    links: [{ label: "Sandbox keys", href: `${docs}/learn/api-keys/sandbox` }],
  },
  {
    question: "Does Lettr support idempotency keys?",
    answer:
      "Yes. Send an Idempotency-Key header with POST /emails. Retrying with the same key, payload and API key within 24 hours returns the original result instead of sending a second email, and replays don't count toward your quota. Scheduled sends ignore the header.",
    links: [{ label: "Idempotency in the docs", href: `${docs}/learn/sending/idempotency` }],
  },
  {
    question: "Is there a free tier, and what does it cost after that?",
    answer:
      "Free covers 3,000 emails a month (up to 100 a day) on one sending domain, with no credit card. Pro is $15 a month for 50,000 emails or $30 for 100,000, and extra emails cost $0.80 per 1,000.",
    links: [
      { label: "Compare plans", href: "/pricing/" },
      { label: "Free email API", href: "/free-email-api/" },
    ],
  },
  {
    question: "Can I send with both SMTP and the API?",
    answer:
      "Yes, on the same account. Use the REST API or an SDK from code, or point any app at smtp.lettr.com on port 465, or 587 with STARTTLS, with lettr as the username and your API key as the password. Logs and webhooks work the same either way; editor templates are sent through the API.",
    links: [{ label: "SMTP relay", href: "/smtp-relay/" }],
  },
  {
    question: "Which languages have an official SDK?",
    answer:
      "Node.js and TypeScript, PHP with a Laravel package, Python, Go, Rust and Java. The docs also have guides for Next.js, Nuxt, Django, Flask, FastAPI, AWS Lambda, Vercel Functions and Cloudflare Workers. For anything else, including Ruby and .NET, use the plain REST API or SMTP.",
    links: [{ label: "SDKs in the docs", href: `${docs}/resources/sdks` }],
  },
  {
    question: "What are the API rate limits?",
    answer:
      "3 requests a second per team, shared across your live API keys, with up to 50 recipients per request. Going over returns 429 with a Retry-After header, and every response carries X-RateLimit headers. Sandbox keys have their own limits (20 a second, 120 a minute, 2,000 a day). Enterprise limits are custom.",
    links: [{ label: "Rate limits in the docs", href: `${docs}/api-reference/rate-limit` }],
  },
  {
    question: "How do I know an email was delivered or bounced?",
    answer:
      "Lettr posts 22 webhook event types, including delivery, bounce, delay and spam complaint, to your endpoint with no auth, Basic Auth or OAuth 2.0. Failed webhook deliveries are retried 7 times over about 35 hours, and soft bounces are retried automatically. Each message also has a timeline in the logs.",
    links: [
      { label: "Webhook events", href: `${docs}/learn/webhooks/event-types` },
      { label: "Webhook retries", href: `${docs}/learn/webhooks/retries` },
    ],
  },
  {
    question: "How does Lettr protect deliverability?",
    answer:
      "SPF, DKIM, DMARC and BIMI with guided DNS, one-click setup through Cloudflare's Domain Connect, custom return-path and tracking domains, automatic suppression of bounces, complaints and unsubscribes, and alerts for DNS problems and API failures. Live status is on uptime.lettr.com.",
    links: [
      { label: "Deliverability", href: "/platform/deliverability/" },
      { label: "Status page", href: "https://uptime.lettr.com" },
    ],
  },
  {
    question: "Can non-developers change an email without a code deploy?",
    answer:
      "Yes. Templates are built in a drag-and-drop editor and your code sends them by template ID with merge tags, so the team changes copy and layout without a deploy. New template versions can be scheduled to go live later.",
    links: [{ label: "Templates", href: "/platform/templates/" }],
  },
  {
    question: "Can I schedule or batch sends?",
    answer:
      "Yes. You can schedule a send, list scheduled sends and cancel them through the API. One request takes up to 50 recipients, and AMP content is supported.",
    links: [
      { label: "Scheduling in the docs", href: `${docs}/api-reference/emails/schedule-email` },
    ],
  },
  {
    question: "Where is my data stored?",
    answer:
      "Lettr is hosted in the EU and sends from the EU. Lettr processes personal data under the GDPR, with a data processing agreement in the Terms.",
    links: [{ label: "Security and GDPR", href: "/security/" }],
  },
  {
    question: "How is Lettr different from Resend, Postmark or SendGrid?",
    answer:
      "All of them send transactional email by API. Lettr adds a drag-and-drop editor your non-technical teammates can use for the same templates, and marketing campaigns in the same account on one invoice. The comparison pages go through each one.",
    links: [
      { label: "Lettr vs Resend", href: "/compare/resend/" },
      { label: "All comparisons", href: "/compare/" },
    ],
  },
];
