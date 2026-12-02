/*
 * Content for /free-email-api/ (redesign, Dec 2026). Facts checked on 2026-12-01 against
 * docs.lettr.com: learn/sending/usage-quotas (Free: 3,000 emails a month and 100 a day, a hard
 * stop with sends rejected until the daily reset at midnight UTC or the monthly reset, never
 * charged; every to, cc and bcc address counts; X-Daily-Remaining and X-Monthly-Remaining headers;
 * paid plans have no daily cap and bill overage at $0.80 per 1,000), learn/domains/sending-domains
 * (new domains get an automatic approval check, most pass automatically), learn/api-keys/sandbox,
 * and src/lib/data/pricing.ts (Free: 1 sending domain, basic analytics, 7-day retention, no
 * inbound; Pro from $15: 10 domains, 30 days, 1 inbound route). The send samples are the
 * /email-api/ ones ($lib/data/emailApi).
 */

export const freeFacts: { term: string; value: string }[] = [
  { term: "Emails", value: "3,000 a month" },
  { term: "Daily cap", value: "100 a day, resets at midnight UTC" },
  { term: "Card", value: "Not needed" },
  { term: "Expiry", value: "None: it's a plan, not a trial" },
  { term: "Sending", value: "REST API, SDKs and SMTP, one key" },
  { term: "Domains", value: "1 sending domain" },
  { term: "Logs", value: "7 days" },
  { term: "At the limit", value: "Sends are rejected until the reset, never billed" },
  { term: "Data", value: "Account data stored in the EU" },
];

export const freeIncluded = [
  {
    art: "card-stamp",
    title: "No card, no expiry",
    body: "3,000 emails every month, for as long as you like. Nothing to cancel.",
  },
  {
    art: "card-plug",
    title: "API, SDKs and SMTP",
    body: "The same free key works for REST, the official SDKs and the SMTP relay.",
  },
  {
    art: "card-shield",
    title: "Authentication included",
    body: "SPF, DKIM and DMARC with guided DNS. Deliverability isn't a paid extra.",
  },
  {
    art: "card-inbox",
    title: "Logs and webhooks",
    body: "Every send on a timeline for 7 days, and delivery events posted to your app.",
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

export const freeSteps = [
  { title: "Sign up", body: "With email, Google or GitHub, and no credit card." },
  {
    title: "Create an API key",
    body: "A sandbox key sends to your own inbox right away, before any DNS.",
  },
  {
    title: "Verify your domain",
    body: "Add the DNS records. New domains get an automatic approval check, and most pass at once.",
  },
];

export const limitCompare = [
  {
    plan: "Free",
    tone: "bg-primary",
    points: [
      "Hard stop at 100 a day or 3,000 a month",
      "Extra sends are rejected, never billed",
      "Daily cap resets at midnight UTC",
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
      "10 sending domains, 30-day logs, inbound email",
    ],
  },
];

/** Lettr free vs the AWS SES free tier, from both providers' public docs (Dec 2026). */
export const sesCompare: { feature: string; lettr: string; ses: string }[] = [
  {
    feature: "Free allowance",
    lettr: "3,000 a month, no end date",
    ses: "3,000 a month for the first 12 months",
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
    lettr: "7 days in the dashboard",
    ses: "Through CloudWatch or event publishing",
  },
];

export const freeFaqs: {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}[] = [
  {
    question: "Is there a free email API with no credit card?",
    answer:
      "Yes. Lettr's free plan sends 3,000 emails a month (up to 100 a day) by REST API, SDK or SMTP, with no credit card and no end date. It's a plan, not a trial.",
  },
  {
    question: "How do I get a free email API key?",
    answer:
      "Sign up, create an API key in the dashboard and verify your sending domain. A sandbox key lets you send to your own inbox right away, before any DNS. The same key works as your SMTP password.",
    links: [{ label: "Sandbox keys", href: "https://docs.lettr.com/learn/api-keys/sandbox" }],
  },
  {
    question: "What happens when I reach the free limit?",
    answer:
      "Sending stops: further requests are rejected until the daily cap resets at midnight UTC or the monthly quota resets with your billing cycle. You're never charged on the free plan. Every to, cc and bcc address counts as one email.",
    links: [
      { label: "Usage and quotas", href: "https://docs.lettr.com/learn/sending/usage-quotas" },
    ],
  },
  {
    question: "How can I see how much of the free quota is left?",
    answer:
      "Every send on the free plan returns X-Daily-Remaining and X-Monthly-Remaining headers, and the dashboard shows this month's usage.",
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
      "Yes. One free key works for the REST API, the official SDKs and the SMTP relay at smtp.lettr.com. All three count toward the same 3,000 emails.",
    links: [{ label: "SMTP relay", href: "/smtp-relay/" }],
  },
  {
    question: "How is it different from the AWS SES free tier?",
    answer:
      "SES gives 3,000 emails a month for the first 12 months and starts accounts in a sandbox that only sends to verified addresses until you request production access. Lettr's free plan doesn't expire, checks new domains automatically, and includes guided authentication, a visual editor and logs.",
  },
  {
    question: "Do free emails have worse deliverability?",
    answer:
      "No. Free and paid emails go through the same sending setup with the same authentication. Deliverability comes down to your domain setup and sending habits, which is why SPF, DKIM and DMARC are on the free plan.",
  },
  {
    question: "What does the free plan leave out?",
    answer:
      "It has one sending domain, basic analytics and 7 days of logs, and no inbound email or dedicated IPs. Paid plans start at $15 a month for 50,000 emails, with no daily cap, 10 domains and 30 days of logs.",
    links: [{ label: "Compare plans", href: "/pricing/" }],
  },
  {
    question: "Is marketing email free too?",
    answer:
      "Yes, separately: marketing campaigns are free up to 500 contacts, on the same account and invoice as your transactional email.",
    links: [{ label: "Pricing", href: "/pricing/" }],
  },
  {
    question: "Where is my data stored?",
    answer: "Account data is stored in the EU, and Lettr is GDPR compliant.",
  },
];
