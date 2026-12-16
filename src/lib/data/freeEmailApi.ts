/*
 * Content for /free-email-api/ (redesign, Dec 2026), with the growth session's SEO and AI search
 * input (1 Dec: ranked questions, GSC phrasings, activation data). Facts checked on 2026-12-01
 * against docs.lettr.com: learn/sending/usage-quotas (Free: 3,000 emails a month and 100 a day, a
 * hard stop, with extra sends rejected as daily_quota_exceeded or quota_exceeded until the daily
 * reset at midnight UTC or the monthly reset, never charged; every to, cc and bcc address counts;
 * X-Daily-* and X-Monthly-* headers; paid plans have no daily cap and bill overage at $0.80 per
 * 1,000), learn/domains/sending-domains (automatic approval check, most pass automatically),
 * learn/domains/domain-connect (one-click DNS on Cloudflare), learn/api-keys/sandbox, and
 * src/lib/data/pricing.ts (Free: 1 sending domain, 1 webhook endpoint, basic analytics, team
 * members, no inbound; Pro from $15: 10 domains, 1 inbound route). Logs: 30 days, up to 90 on
 * Enterprise (owner, 9 Dec 2026; the docs said about 10 days).
 * AWS SES: aws.amazon.com/ses/pricing on 2026-12-01 gives new customers up to $200 in Free Tier
 * credits, used within 12 months. Growth's data: people who start with a sandbox key add a domain
 * far less often, so the main path is sign up, add your domain, send for real.
 */

export const freeFacts: { term: string; value: string }[] = [
  { term: "Emails", value: "3,000 a month" },
  { term: "Daily cap", value: "100 a day, resets at midnight UTC" },
  { term: "Card", value: "Not needed" },
  { term: "Time limit", value: "None: it's a plan, not a trial" },
  { term: "Sending", value: "REST API, SDKs and SMTP, one key" },
  { term: "Domains", value: "1 sending domain" },
  { term: "Webhooks", value: "1 endpoint" },
  { term: "Logs", value: "30 days" },
  { term: "At the limit", value: "Sends are rejected until the reset, never billed" },
];

export const freeIncluded = [
  {
    art: "card-stamp",
    title: "No card, no time limit",
    body: "3,000 emails every month, for as long as you like. Nothing to cancel.",
  },
  {
    art: "card-plug",
    title: "API, SDKs and SMTP",
    body: "One free key for REST, SMTP and the SDKs for Node.js, Python, PHP, Go, Rust and Java.",
  },
  {
    art: "card-shield",
    title: "Authentication included",
    body: "SPF, DKIM and DMARC with guided DNS, or one click on Cloudflare.",
  },
  {
    art: "card-inbox",
    title: "Logs and a webhook",
    body: "Every send on a timeline for 30 days, and delivery events posted to one endpoint.",
  },
  {
    art: "card-cursor",
    title: "The template editor",
    body: "Build emails in the drag-and-drop editor and send them by template ID.",
  },
  {
    art: "card-clock",
    title: "Idempotency keys",
    body: "Retries never send a password reset twice, on the free plan too.",
  },
];

/** What's in the free plan and what isn't: the plain list AI agents quote. */
export const freeInOut = {
  included: [
    "3,000 emails a month, up to 100 a day",
    "REST API, SMTP relay and the official SDKs",
    "1 verified sending domain",
    "1 webhook endpoint",
    "Basic analytics and 30 days of logs",
    "Team members",
    "Marketing campaigns for up to 500 contacts",
  ],
  excluded: [
    "Inbound email (Pro and up)",
    "More than 1 sending domain (10 on Pro)",
    "Dedicated IPs (a Business add-on)",
    "Sending past the daily or monthly cap",
  ],
};

/** The main path ends in a real send; the sandbox key is the side note under it. */
export const freeSteps = [
  { title: "Sign up", body: "With email, Google or GitHub, and no credit card." },
  {
    title: "Add your domain",
    body: "Add the DNS records, or one click if your DNS is on Cloudflare. New domains get an automatic approval check.",
  },
  { title: "Send for real", body: "Create a live key and send to anyone, by API, SDK or SMTP." },
];

export const sdkLinks = [
  {
    label: "Node.js",
    icon: "/images/icons/node-js.svg",
    href: "https://docs.lettr.com/quickstart/nodejs/introduction",
  },
  {
    label: "Python",
    icon: "/images/icons/python.svg",
    href: "https://docs.lettr.com/quickstart/python/quickstart",
  },
  {
    label: "PHP",
    icon: "/images/icons/php.svg",
    href: "https://docs.lettr.com/quickstart/php/introduction",
  },
  {
    label: "Laravel",
    icon: "/images/icons/laravel.svg",
    href: "https://docs.lettr.com/quickstart/laravel/introduction",
  },
  {
    label: "Go",
    icon: "/images/icons/golang.svg",
    href: "https://docs.lettr.com/quickstart/go/quickstart",
  },
  {
    label: "Rust",
    icon: "/images/icons/rust.svg",
    href: "https://docs.lettr.com/quickstart/rust/quickstart",
  },
  {
    label: "Java",
    icon: "/images/icons/java.svg",
    href: "https://docs.lettr.com/quickstart/java/quickstart",
  },
];

export const limitCompare = [
  {
    plan: "Free",
    tone: "bg-primary",
    points: [
      "Hard stop at 100 a day or 3,000 a month",
      "Extra sends are rejected with a 429, never billed",
      "The daily cap resets at midnight UTC",
      "X-Daily-Remaining and X-Monthly-Remaining headers on every send",
    ],
  },
  {
    plan: "Paid, from $15",
    tone: "bg-surface",
    points: [
      "No daily cap",
      "Sending never stops at the monthly quota",
      "Extra emails are $0.80 per 1,000 on the next invoice",
      "10 sending domains and inbound email",
    ],
  },
];

/** Lettr free vs the AWS SES free tier, from both providers' public pages (1 Dec 2026). */
export const sesCompare: { feature: string; lettr: string; ses: string }[] = [
  {
    feature: "What's free",
    lettr: "3,000 emails a month, with no time limit",
    ses: "Up to $200 in AWS credits for new accounts, used within 12 months",
  },
  {
    feature: "Before real recipients",
    lettr: "An automatic domain approval check",
    ses: "A sandbox until you request production access",
  },
  {
    feature: "Testing first",
    lettr: "Sandbox keys send to your own inbox",
    ses: "Only to verified addresses in the sandbox",
  },
  { feature: "Authentication", lettr: "Guided SPF, DKIM and DMARC", ses: "Set up by hand" },
  { feature: "Visual editor", lettr: "Drag-and-drop, included", ses: "None" },
  {
    feature: "Logs",
    lettr: "30 days in the dashboard",
    ses: "Through CloudWatch or event publishing",
  },
];

/** Ranked by the growth session's evidence; the first question is the page's best GSC query. */
export const freeFaqs: {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}[] = [
  {
    question: "Is there a free email API for developers with no credit card?",
    answer:
      "Yes. Lettr's free plan sends 3,000 emails a month (up to 100 a day) by REST API, SDK or SMTP, from one sending domain, with no credit card and no time limit. It's an ongoing plan, not a trial: the allowance resets every month.",
  },
  {
    question: "What's included in the free plan, and what isn't?",
    answer:
      "Included: 3,000 emails a month, 100 a day, the REST API, SMTP and official SDKs, 1 sending domain, 1 webhook endpoint, basic analytics, 30 days of logs, team members, and marketing for up to 500 contacts. Not included: inbound email, more domains and dedicated IPs.",
    links: [{ label: "Compare plans", href: "/pricing/" }],
  },
  {
    question: "What happens when I reach the free limit?",
    answer:
      "Sending stops. Extra requests are rejected with a 429 (daily_quota_exceeded or quota_exceeded) until the daily cap resets at midnight UTC or the monthly quota resets with your billing cycle. You're never billed on the free plan, and free-tier responses carry X-Daily and X-Monthly quota headers.",
    links: [
      { label: "Usage and quotas", href: "https://docs.lettr.com/learn/sending/usage-quotas" },
    ],
  },
  {
    question: "How do I get a free email API key?",
    answer:
      "Create an account and make a key in the dashboard. A live key sends to anyone once your domain is verified. A sandbox key sends to your own inbox right away, with no domain, if you want to test first. Either key also works as your SMTP password.",
    links: [{ label: "Sandbox keys", href: "https://docs.lettr.com/learn/api-keys/sandbox" }],
  },
  {
    question: "What counts as one email?",
    answer:
      "Every recipient. To, cc and bcc addresses each count, so one request to 5 to, 2 cc and 1 bcc address uses 8 emails. Sandbox sends don't count at all.",
  },
  {
    question: "Is the free plan a trial?",
    answer:
      "No. It's an ongoing free plan with no time limit, and the 3,000 emails reset every month.",
  },
  {
    question: "Is there an approval step before I can send?",
    answer:
      "New sending domains get an automatic approval check based on things like domain age and reputation, and most business domains pass right away. While a domain is pending, a sandbox key lets you keep building.",
    links: [
      { label: "Sending domains", href: "https://docs.lettr.com/learn/domains/sending-domains" },
    ],
  },
  {
    question: "Can I send with both the API and SMTP for free?",
    answer:
      "Yes. One free key works for the REST API, the official SDKs and the SMTP relay at smtp.lettr.com, with lettr as the username and the key as the password. All three count toward the same 3,000 emails.",
    links: [{ label: "SMTP relay", href: "/smtp-relay/" }],
  },
  {
    question: "Do free emails have worse deliverability?",
    answer:
      "No. Free and paid emails go through the same sending setup with the same authentication. Deliverability comes down to your domain setup and sending habits, which is why SPF, DKIM and DMARC are on the free plan.",
  },
  {
    question: "How is it different from the AWS SES free tier?",
    answer:
      "New AWS accounts get up to $200 in Free Tier credits to spend within 12 months, and SES starts in a sandbox that only sends to verified addresses until you request production access. Lettr's free plan is 3,000 emails every month with no time limit, an automatic domain check, guided authentication, a visual editor and logs.",
  },
  {
    question: "Is there a free SDK for Python?",
    answer:
      "Yes. The official SDKs for Node.js, Python, PHP (with a Laravel package), Go, Rust and Java all work on the free plan. Install the Python one with pip install lettr.",
    links: [
      { label: "Python quickstart", href: "https://docs.lettr.com/quickstart/python/quickstart" },
    ],
  },
];
