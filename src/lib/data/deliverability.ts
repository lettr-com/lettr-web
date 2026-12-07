/*
 * Facts for /platform/deliverability/ (redesign, Dec 2026). Message from the page matrix: "How your
 * mail gets delivered, and how we keep it that way". Checked on 7 Dec 2026 against docs.lettr.com:
 * learn/domains/sending-domains (records per root domain and subdomain, can_send, verification time),
 * learn/domains/approval (domain score, manual review), learn/domains/domain-connect (Cloudflare only),
 * learn/domains/tracking-domains (CNAME, SSL), learn/suppressions/introduction and bounces (what each
 * suppression blocks, one list per team, soft bounce retries, warning rates), learn/settings/alerts
 * (daily DNS check, channels, day 0/1/4/11 backoff, never stops sending; API failure checks).
 * Developers' answers (4 Dec, docs/growth/dev-fact-check-2026-12.md): dedicated IP pools exist,
 * warm-up only on request, TLS wherever the receiving server supports it, no ISP, sender score,
 * blocklist or DMARC report claims. Owner (7 Dec): campaigns go through their own queue. Who delivers the mail is not named (waits for the owner).
 */

export interface Faq {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}

const docs = "https://docs.lettr.com";
export const sendingDomainsHref = `${docs}/learn/domains/sending-domains`;
export const bouncesHref = `${docs}/learn/suppressions/bounces`;
export const alertsHref = `${docs}/learn/settings/alerts`;
export const statusHref = "https://uptime.lettr.com";

export const deliverabilityFacts: { term: string; value: string }[] = [
  { term: "Authentication", value: "SPF, DKIM and DMARC, ready for BIMI" },
  { term: "DNS setup", value: "Guided, or one click on Cloudflare" },
  { term: "New domains", value: "Checked and approved before they send" },
  { term: "Bounces", value: "Soft bounces retried, hard bounces suppressed" },
  { term: "Suppression", value: "One list per team, searchable" },
  { term: "DNS health", value: "Checked daily, with alerts" },
  { term: "Dedicated IPs", value: "Business add-on, Enterprise; warm-up on request" },
  { term: "Transport", value: "TLS whenever the receiving server supports it" },
];

/** What each record does, beside the records panel. */
export const recordRoles = [
  { type: "SPF", body: "Lists the servers allowed to send for your domain." },
  { type: "DKIM", body: "Signs every email, so inboxes can tell it wasn't changed on the way." },
  { type: "DMARC", body: "Tells inboxes what to do when a check fails. Start with p=none." },
  {
    type: "Bounce CNAME",
    body: "On a subdomain, proves you own it and lets Lettr handle bounces.",
  },
];

export const approvalSteps = [
  {
    title: "Checked when you add it",
    body: "Each new sending domain gets a score from its age, its WHOIS record and its website.",
  },
  {
    title: "Reviewed by a person when in doubt",
    body: "A high enough score is approved on its own. A low one waits for someone on our team.",
  },
  {
    title: "Sends once DNS checks out",
    body: "Nothing goes out until DKIM and DMARC are valid, plus SPF or the bounce CNAME.",
  },
];

/** "What happens when an email bounces?" One row per event, as docs.lettr.com describes it. */
export const suppressionRows = [
  {
    event: "The address doesn't exist",
    kind: "Hard bounce",
    result: "Suppressed for transactional and marketing email.",
  },
  {
    event: "The mailbox is full or the server is busy",
    kind: "Soft bounce",
    result: "Retried with exponential backoff, suppressed only after repeated failures.",
  },
  {
    event: "A recipient marks an email as spam",
    kind: "Complaint",
    result: "Suppressed for marketing email. Transactional email still arrives.",
  },
  {
    event: "A recipient unsubscribes",
    kind: "Unsubscribe",
    result: "Suppressed for marketing email. Transactional email still arrives.",
  },
];

export const separationCards = [
  {
    art: "card-mailbox",
    title: "Its own subdomain",
    body: "Send app email from one subdomain and campaigns from another, so complaints don't cross over.",
  },
  {
    art: "card-shield-green",
    title: "Its own rules",
    body: "An unsubscribe or a spam complaint stops campaigns only, so password resets and receipts still arrive.",
    tone: "forest" as const,
  },
  {
    art: "card-envelope",
    title: "Your name on every link",
    body: "A custom return-path and tracking domain, with the SSL certificate set up for you.",
  },
];

export const ipOptions = [
  {
    title: "Shared IPs",
    plans: "Free and Pro",
    body: "You send from IPs Lettr runs for many senders, and every new domain is checked before it joins them.",
  },
  {
    title: "Dedicated IP pools",
    plans: "Business add-on, included in Enterprise",
    body: "IPs only your team sends from. We warm a new one up with you on request.",
  },
];

export const alertFacts = [
  {
    title: "Daily DNS check",
    body: "Every verified domain, sending, tracking, inbound and storage, once a day.",
  },
  {
    title: "Alerts where you look",
    body: "In the app, by email to the team owner, or to your webhook.",
  },
  {
    title: "No alert storms",
    body: "A record that stays broken alerts again on day 1, 4 and 11, not every day.",
  },
  {
    title: "Sending keeps going",
    body: "DNS alerts are for you to act on. They never pause a domain on their own.",
  },
  {
    title: "API failure alerts",
    body: "A spike check over 15 minutes, and a daily check for teams that send less.",
  },
  { title: "Public status page", body: "Live status on uptime.lettr.com, without asking us." },
];

/** The warning lines from docs.lettr.com (suppressions introduction). */
export const watchRates = [
  { value: "Under 2%", label: "Bounce rate" },
  { value: "Under 0.1%", label: "Complaint rate" },
  { value: "Under 0.5%", label: "Unsubscribe rate" },
];

export const deliverabilityReads = [
  {
    href: "/blog/spf-dkim-dmarc-explained-for-developers/",
    title: "SPF, DKIM and DMARC explained",
    body: "What each record does and how they fit together.",
  },
  {
    href: "/blog/why-emails-go-to-spam/",
    title: "Why emails go to spam",
    body: "The usual causes, and how to fix each one.",
  },
  {
    href: "/blog/how-to-warm-up-a-sending-domain/",
    title: "How to warm up a new domain",
    body: "Two sample ramp schedules and the signals to watch.",
  },
  {
    href: "/blog/email-deliverability-checklist/",
    title: "Email deliverability checklist",
    body: "Everything to check before you send.",
  },
  {
    href: sendingDomainsHref,
    title: "Sending domains in the docs",
    body: "Every record, status and step, in detail.",
    external: true,
  },
  {
    href: "/security/",
    title: "Security and GDPR",
    body: "Where your data lives and who processes it.",
  },
];

export const deliverabilityFaqs: Faq[] = [
  {
    question: "How does Lettr protect deliverability?",
    answer:
      "Every new sending domain is checked before it can send, and nothing goes out until SPF, DKIM and DMARC are valid. Bounces, complaints and unsubscribes are suppressed automatically, campaigns go through their own queue so they never hold up transactional email, and a daily DNS check alerts you when a record breaks. Live status is on uptime.lettr.com.",
    links: [{ label: "Status page", href: statusHref }],
  },
  {
    question: "Which DNS records does Lettr need?",
    answer:
      "A root domain needs SPF, DKIM and DMARC. A subdomain needs DKIM, DMARC and a bounce CNAME. On Cloudflare, Domain Connect adds them in one click; elsewhere you copy them from the domain page. Verification usually takes a few minutes and can take up to 48 hours.",
    links: [{ label: "Sending domains", href: sendingDomainsHref }],
  },
  {
    question: "Does unsubscribing stop transactional email?",
    answer:
      "No. Unsubscribes and spam complaints suppress marketing email only, so the same person still gets password resets and receipts. A hard bounce suppresses both, because the address doesn't exist.",
    links: [{ label: "Bounces and suppressions", href: bouncesHref }],
  },
  {
    question: "Can I get a dedicated IP?",
    answer:
      "Yes. Dedicated IP pools are an add-on on the Business plan and included in Enterprise. Free and Pro send from shared IPs. We warm a new dedicated IP up with you on request.",
    links: [{ label: "Pricing", href: "/pricing/" }],
  },
  {
    question: "What happens if a DNS record breaks?",
    answer:
      "Lettr checks every verified domain once a day and alerts you in the app, by email or by webhook. The alert never pauses your sending on its own. Fix the record, then click Verify DNS Records.",
    links: [{ label: "Alerts", href: alertsHref }],
  },
  {
    question: "Does Lettr guarantee inbox placement?",
    answer:
      "No provider can. Inboxes decide based on your domain's reputation, your list and your content. Lettr handles the parts it controls: authentication, suppression, separate subdomains and early warnings.",
  },
  {
    question: "Is email sent over TLS?",
    answer: "Yes, whenever the receiving server supports it.",
  },
];
