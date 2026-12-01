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
  { term: "SMTP", value: "smtp.lettr.com, port 587, STARTTLS" },
  { term: "Per request", value: "Up to 50 recipients" },
  { term: "Webhooks", value: "22 event types, retried for about 35 hours" },
  { term: "Logs", value: "Kept 7 to 90 days, by plan" },
  { term: "Free tier", value: "3,000 emails a month, no card" },
  { term: "Data", value: "Account data stored in the EU" },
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

/**
 * The questions people and AI agents ask about an email API, answered first and in full,
 * so each answer stands on its own when quoted. Also the page's FAQPage JSON-LD.
 */
export const emailApiFaqs: {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}[] = [
  {
    question: "What is the Lettr email API?",
    answer:
      "A transactional email API for SaaS products. Your app sends password resets, receipts, invites and alerts with one POST request to https://app.lettr.com/api/emails, an official SDK, or SMTP. Every send and delivery event is logged, and your team edits the templates in a drag-and-drop editor.",
  },
  {
    question: "How do I send an email with the Lettr API?",
    answer:
      "Create an API key, then send a POST request to https://app.lettr.com/api/emails with a Bearer token and a JSON body with from, to, subject and html or text. The response returns a request_id. A sandbox key lets you try it before you verify a domain.",
  },
  {
    question: "Can I test the API without verifying a domain?",
    answer:
      "Yes. A sandbox API key sends every email to your own inbox from a pre-verified sandbox domain, so you can make real requests before any DNS setup. Sandbox sends are free and don't count toward your quota.",
    links: [
      { label: "Sandbox keys in the docs", href: "https://docs.lettr.com/learn/api-keys/sandbox" },
    ],
  },
  {
    question: "Is there a free tier?",
    answer:
      "Yes. 3,000 emails a month (up to 100 a day) are free, with no credit card. Paid plans start at $15 a month for 50,000 emails, and marketing contacts are billed separately on the same invoice.",
    links: [
      { label: "Compare plans", href: "/pricing/" },
      { label: "Free email API", href: "/free-email-api/" },
    ],
  },
  {
    question: "Which languages have an official SDK?",
    answer:
      "Node.js and TypeScript, PHP, Laravel, Python, Go, Rust and Java. The docs also have guides for Next.js, Nuxt, Flask, FastAPI, Django, AWS Lambda, Vercel and Cloudflare Workers. There is no Ruby or .NET SDK yet; those apps can call the REST API or use SMTP.",
  },
  {
    question: "Can I send through SMTP instead of the API?",
    answer:
      "Yes. Point your app at smtp.lettr.com on port 587 with STARTTLS, use lettr as the username and your API key as the password. SMTP sends get the same logs, webhooks and suppressions as API sends.",
    links: [{ label: "SMTP relay", href: "/smtp-relay/" }],
  },
  {
    question: "What are the API rate limits?",
    answer:
      "3 requests a second per team, shared across your live API keys, and up to 50 recipients per request. Going over returns 429 with a Retry-After header. Sandbox keys have their own, separate limits.",
  },
  {
    question: "How do I avoid sending the same email twice?",
    answer:
      "Send an Idempotency-Key header with the request. Retrying with the same key, payload and API key within 24 hours returns the original result instead of sending a second email, and replays don't count toward your quota.",
  },
  {
    question: "Which webhook events does Lettr send?",
    answer:
      "22 event types in five groups: message (delivery, bounce, delay, spam complaint and more), engagement (opens and clicks), generation failures, unsubscribes, and inbound relay. Endpoints can use Basic Auth or OAuth 2.0, and failed deliveries are retried 7 times over about 35 hours.",
  },
  {
    question: "Where is my data stored?",
    answer: "Account data is stored in the EU, and Lettr is GDPR compliant.",
  },
  {
    question: "How is Lettr different from Resend, Postmark or SendGrid?",
    answer:
      "All of them send transactional email by API. Lettr adds a drag-and-drop editor your non-technical teammates can use for the same templates, and marketing campaigns in the same account on one invoice. The comparison pages go through each one.",
    links: [
      { label: "Lettr vs Resend", href: "/compare/resend/" },
      { label: "Lettr vs Postmark", href: "/compare/postmark/" },
      { label: "Lettr vs SendGrid", href: "/compare/sendgrid/" },
    ],
  },
];
