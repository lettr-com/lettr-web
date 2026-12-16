import type { SwitcherTab } from "$lib/home/codeSamples";

/*
 * Facts for /platform/analytics/ (redesign, Dec 2026). Message from the page matrix: "See what was sent,
 * to whom, and what happened". Checked on 7 Dec 2026 against docs.lettr.com: learn/events (introduction,
 * event-types, message-details), learn/analytics (reading-the-dashboard, filtering-and-breakdowns),
 * learn/sending/tags (template slug as the default tag), learn/webhooks (introduction, event-types,
 * authorization, retries), learn/settings/alerts, learn/logs/introduction, learn/sending/tracking,
 * learn/sending/email-history, api-reference/emails, knowledge-base/compliance/data-retention.
 * Dropped from the old page, none of it in the docs: "smart alerts" with thresholds, "trend analysis",
 * SPF, DKIM and DMARC monitoring, "webhooks for every event", search by template, and full content and
 * headers on every email. Event webhooks are not signed (only alert webhooks are), so the page never says
 * they are.
 */

export interface Faq {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}

const docs = "https://docs.lettr.com";
export const eventsDocsHref = `${docs}/learn/events/introduction`;
export const analyticsDocsHref = `${docs}/learn/analytics/introduction`;
export const webhooksDocsHref = `${docs}/learn/webhooks/introduction`;
export const alertsDocsHref = `${docs}/learn/settings/alerts`;
export const tagsDocsHref = `${docs}/learn/sending/tags`;
export const retentionDocsHref = `${docs}/knowledge-base/compliance/data-retention`;

/** "Ask for it from your code." The requests as learn/sending/email-history writes them. */
export const historyTabs: SwitcherTab[] = [
  {
    id: "detail",
    label: "One email",
    lang: "bash",
    code: `curl -X GET "https://app.lettr.com/api/emails/7582751837467401763" \\
  -H "Authorization: Bearer $LETTR_API_KEY"`,
  },
  {
    id: "events",
    label: "Events",
    lang: "bash",
    code: `curl -X GET "https://app.lettr.com/api/emails/events?events=delivery,bounce&recipients=clara@example.com" \\
  -H "Authorization: Bearer $LETTR_API_KEY"`,
  },
  {
    id: "response",
    label: "Response",
    lang: "json",
    code: `{
  "message": "Email retrieved successfully.",
  "data": {
    "transmission_id": "7582751837467401763",
    "state": "delivered",
    "subject": "Your receipt for March",
    "recipients": ["clara@example.com"],
    "events": [
      { "type": "open", "timestamp": "2026-03-12T09:52:17Z" },
      { "type": "delivery", "timestamp": "2026-03-12T09:41:04Z" },
      { "type": "injection", "timestamp": "2026-03-12T09:41:02Z" }
    ]
  }
}`,
  },
];

export const analyticsFacts: { term: string; value: string }[] = [
  { term: "Event history", value: "Every email, kept 30 days (up to 90 on Enterprise)" },
  { term: "Search by", value: "Recipient address, event type and date" },
  { term: "One email", value: "Its timeline, recipient and sender details" },
  { term: "Analytics", value: "Delivery and engagement over time, kept about 6 months" },
  {
    term: "Break down by",
    value: "Tag, recipient or sending domain, mailbox provider and sending IP",
  },
  { term: "Webhooks", value: "22 event types, retried for about 35 hours" },
  { term: "Alerts", value: "When API requests start failing, or a domain's DNS breaks" },
  { term: "API logs", value: "Every API request, kept 30 days" },
];

/** Event names as the Events dashboard shows them (learn/events/event-types). */
export const eventRows = [
  { name: "Injected", tone: "neutral", body: "Lettr accepted the email from your code." },
  { name: "Delivered", tone: "good", body: "The receiving server took it." },
  { name: "Delayed", tone: "warn", body: "Delivery was put off for now. Lettr keeps retrying." },
  {
    name: "Bounced",
    tone: "bad",
    body: "It couldn't be delivered, with the reason the server gave.",
  },
  { name: "Opened", tone: "info", body: "The recipient opened it, when open tracking is on." },
  { name: "Clicked", tone: "info", body: "They clicked a link, when click tracking is on." },
  { name: "Unsubscribed", tone: "warn", body: "They used the unsubscribe link or header." },
  { name: "Spam", tone: "bad", body: "They marked it as spam." },
] as const;

export const messageDetails = [
  {
    title: "Where it stopped",
    body: "Every step in order, from the moment your code sent it. When a customer says it never came, you can see how far it got.",
  },
  {
    title: "Who received it",
    body: "Which mailbox provider took it, and the metadata you sent with it, like an order ID.",
  },
  {
    title: "How it went out",
    body: "The sending domain, IP and From line, exactly as the recipient got them.",
  },
  {
    title: "Opens and clicks",
    body: "Time, approximate place and device of each open and click.",
  },
];

export const metricGroups = [
  {
    title: "Sending",
    body: "Did Lettr take everything your code sent? Spot rejected sends and templates that failed.",
    metrics: "Targeted, Injected, Rejected, Policy Rejections, Generation Failures",
  },
  {
    title: "Delivery",
    body: "Did it reach the inbox provider? Catch a jump in bounces before it hurts the rest of your email.",
    metrics: "Accepted, Delivered, Bounces, Block Bounces, Delayed",
  },
  {
    title: "Engagement",
    body: "Do people open, click or unsubscribe? See which emails work and which don't.",
    metrics: "Unique Opens, Clicked, Unique Clicked, Unsubscribes, Spam Complaints",
  },
];

export const webhookGroups = [
  {
    title: "Message",
    body: "Injection, delivery, bounce, delay, out-of-band bounce, spam complaint, policy rejection.",
  },
  { title: "Engagement", body: "Opens, first opens and clicks, AMP included." },
  { title: "Generation", body: "A template failed to render or was rejected." },
  { title: "Unsubscribe", body: "From the unsubscribe header or a link." },
  { title: "Relay", body: "What happened to inbound email Lettr forwarded." },
];

export const webhookSteps = [
  {
    title: "Pick the events",
    body: "All of them, or only the ones your app needs. Add Basic auth or OAuth2 if your endpoint wants it.",
  },
  {
    title: "Lettr posts them",
    body: "To your HTTPS endpoint as they happen. A 2xx answer within 30 seconds counts as received.",
  },
  {
    title: "Missed ones come again",
    body: "Seven attempts over about 35 hours. Answer 410 Gone and the webhook switches off.",
  },
];

export const alertCards = [
  {
    title: "When your app can't send",
    body: "If too many of your API requests fail within 15 minutes, after a bad deploy for example, you hear about it. A daily check covers quiet days.",
  },
  {
    title: "When a domain breaks",
    body: "Lettr checks each verified domain every day. If its DNS stops pointing where it should, you hear about it within a day, so tracking links and images don't stay broken.",
  },
];

export const analyticsReads = [
  {
    href: "/platform/deliverability/",
    title: "Deliverability",
    body: "Domains, suppressions and dedicated IPs.",
  },
  { href: "/email-api/", title: "Email API", body: "Send transactional email from your code." },
  {
    href: "/email-marketing/",
    title: "Email marketing",
    body: "Campaigns with their own reports.",
  },
  { href: "/platform/templates/", title: "Templates", body: "Send by slug, edited by your team." },
  {
    href: eventsDocsHref,
    title: "Events in the docs",
    body: "Event types, filters and message details.",
    external: true,
  },
  {
    href: webhooksDocsHref,
    title: "Webhooks in the docs",
    body: "Setup, event types and retries.",
    external: true,
  },
];

export const analyticsFaqs: Faq[] = [
  {
    question: "How long does Lettr keep email events?",
    answer:
      "Event history and the details of each email are kept for 30 days, or up to 90 days on Enterprise. Aggregated analytics are kept for about 6 months, and API request logs for 30 days. To keep events longer, send them to your own system with webhooks.",
    links: [{ label: "Data retention", href: retentionDocsHref }],
  },
  {
    question: "Can I see analytics for each template?",
    answer:
      "Yes, through tags. A send by template_slug is tagged with that slug unless you set your own tag, so you can filter analytics or break them down by tag.",
    links: [{ label: "Tags in the docs", href: tagsDocsHref }],
  },
  {
    question: "Which events can webhooks send?",
    answer:
      "22 event types in five groups: message events such as delivery and bounce, engagement events such as opens and clicks, template generation failures, unsubscribes, and inbound relay events. You can subscribe to all of them or pick some.",
    links: [{ label: "Webhooks in the docs", href: webhooksDocsHref }],
  },
  {
    question: "What happens when my webhook endpoint is down?",
    answer:
      "Lettr tries seven times over about 35 hours, from right away up to 24 hours apart. An answer of 410 Gone switches the webhook off instead of retrying.",
  },
  {
    question: "How do I protect my webhook endpoint?",
    answer:
      "Endpoints must use HTTPS. You can add Basic auth or OAuth2 client credentials, and Lettr sends them with every request.",
  },
  {
    question: "Can I turn off open and click tracking?",
    answer:
      "Yes, for each email. Set open_tracking or click_tracking to false in the API call, or send the X-Lettr-Track-Opens and X-Lettr-Track-Clicks headers over SMTP.",
  },
  {
    question: "Can I read events from the API?",
    answer:
      "Yes. GET /api/emails lists sent emails, GET /api/emails/events lists events with filters for event type and recipient, and GET /api/emails/{request_id} returns one email with its events.",
    links: [{ label: "Email history in the docs", href: `${docs}/learn/sending/email-history` }],
  },
];
