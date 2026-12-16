/*
 * Data for /compare/<provider>/ (redesign, Dec 2026). Every competitor fact and price comes from
 * that vendor's own pricing page or docs, read on `checked`; Lettr facts come from docs.lettr.com
 * and $lib/data/pricing. Rules from audit 04 and the page matrix:
 * - the savings line is computed from `prices`, never typed in, so the headline can't disagree
 *   with the table (the old pages said "up to 62%" above a table showing 67%);
 * - prices are monthly billing, the cheapest published plan at each volume; a path that needs an
 *   overage rate the vendor doesn't publish is left out;
 * - each page says where the other tool is the better pick, and what Lettr doesn't have
 *   (automations, CRM, SMS) in plain words;
 * - no retention number for Lettr (billing and the events docs disagree) and no EU claim beyond
 *   the approved "Hosted in the EU, sent from the EU" (16 Dec, replacing "Account data is stored in the EU").
 * Text may use {range} ("12 to 31%") and {max} ("31%"), filled from `prices`.
 * The Testing row (added 16 Dec 2026) comes from growth's research in
 * docs/growth/pages/research/test-environments-competitors.md, each line from the vendor's own docs.
 */
import { transactionalSteps } from "./pricing";

export interface PriceRow {
  volume: number;
  /** The competitor's monthly price in USD; null when only a quote is available. */
  competitor: number | null;
  /** The plan (and any extra emails) that price buys. */
  plan: string;
}

export interface CompareRow {
  feature: string;
  lettr: string;
  competitor: string;
}

export interface ProviderFaq {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}

export interface ProviderData {
  name: string;
  slug: string;
  logo: string;
  /** One line for cards on /compare/ and under "Other comparisons". */
  tagline: string;
  /** The hero's answer-first paragraph. */
  verdict: string;
  /** ISO date the competitor's pages were read. */
  checked: string;
  sources: { label: string; url: string }[];
  rows: CompareRow[];
  pickLettr: string[];
  pickCompetitor: string[];
  prices: PriceRow[];
  /** What the competitor prices are based on, shown under the price table. */
  priceNote: string;
  /** Questions specific to this provider; pricing, switching and data questions are added for every page. */
  faqs: ProviderFaq[];
  /**
   * The line the meta description and OG text are built from: the pre-redesign tagline, kept
   * because SEO data changes only with the owner's OK (2 Dec 2026). Brevo is new, so it got one.
   */
  metaTagline: string;
}

/** Lettr's monthly price at a volume from the price table, from the /pricing/ plan steps. */
export function lettrPrice(volume: number): number {
  const step = transactionalSteps.find((s) => Number(s.volume.replace(/\D/g, "")) === volume);
  if (!step || !step.price.startsWith("$")) throw new Error(`No Lettr price for ${volume} emails`);
  return Number(step.price.slice(1));
}

/** How much less Lettr costs than the competitor at this row, in whole percent (negative when it costs more). */
export function priceDifference(row: PriceRow): number | null {
  if (row.competitor === null) return null;
  return Math.round(((row.competitor - lettrPrice(row.volume)) / row.competitor) * 100);
}

function differences(provider: ProviderData): number[] {
  return provider.prices.map(priceDifference).filter((d): d is number => d !== null);
}

/** The biggest saving in the price table; 0 when Lettr is never cheaper. */
export function maxSavings(provider: ProviderData): number {
  return Math.max(0, ...differences(provider));
}

/** The most the competitor costs over Lettr in the price table, in whole percent of Lettr's price; 0 when it is never dearer. */
export function maxMarkup(provider: ProviderData): number {
  const markups = provider.prices
    .filter((row): row is PriceRow & { competitor: number } => row.competitor !== null)
    .map((row) =>
      Math.round(((row.competitor - lettrPrice(row.volume)) / lettrPrice(row.volume)) * 100),
    );
  return Math.max(0, ...markups);
}

/** The smallest saving in the price table. */
export function minSavings(provider: ProviderData): number {
  return Math.min(...differences(provider));
}

/** Replaces {range} and {max} with numbers from the provider's price table. */
export function fillSavings(text: string, provider: ProviderData): string {
  const max = maxSavings(provider);
  const min = minSavings(provider);
  return text
    .replaceAll("{range}", min === max ? `${max}%` : `${min} to ${max}%`)
    .replaceAll("{max}", `${max}%`);
}

export function checkedLabel(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const money = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

/** The page's FAQ: the pricing question first, the provider's own questions, then switching and data. */
export function providerFaqs(provider: ProviderData): ProviderFaq[] {
  const first = provider.prices[0];
  const pricing: ProviderFaq = {
    question: `Is Lettr cheaper than ${provider.name}?`,
    answer: fillSavings(
      `For transactional email, at the volumes we checked it costs {range} less. Lettr is $${lettrPrice(first.volume)} a month for ${first.volume.toLocaleString("en-US")} emails; ${provider.name} is ${first.competitor === null ? "priced on request" : money(first.competitor)} on ${first.plan}. Prices checked ${checkedLabel(provider.checked)}.`,
      provider,
    ),
    links: [{ label: "Lettr pricing", href: "/pricing/" }],
  };
  const switching: ProviderFaq = {
    question: `How do I move from ${provider.name} to Lettr?`,
    answer: `Create an API key, add Lettr's DNS records for your domain, then point your app at Lettr's API or SMTP relay. Changing credentials takes minutes; moving a lot of templates can take a day. You can keep sending through ${provider.name} until you're sure.`,
    links: [
      { label: "SMTP setup", href: "https://docs.lettr.com/quickstart/smtp/introduction" },
      { label: "Lettr docs", href: "https://docs.lettr.com/introduction" },
    ],
  };
  const data: ProviderFaq = {
    question: "Where is my data stored with Lettr?",
    answer:
      "Lettr is hosted in the EU and sends from the EU. Lettr processes personal data under the GDPR, with a data processing agreement in the Terms, and accounts can use two-factor sign-in.",
    links: [{ label: "Security and GDPR", href: "/security/" }],
  };
  return [pricing, ...provider.faqs, switching, data];
}

/**
 * Title, description and OG text in the pre-redesign wording (owner, 2 Dec 2026: redesigns keep SEO
 * data as it was). Only the saving is updated, from the price table, so it matches the page; the old
 * em dash became a comma (no em dashes in Lettr copy).
 */
export function providerMeta(provider: ProviderData): {
  title: string;
  description: string;
  ogDescription: string;
} {
  const max = maxSavings(provider);
  return {
    title: `${provider.name} Alternative – Lettr vs ${provider.name} (2026) | Lettr`,
    description: `Compare Lettr with ${provider.name} on price, deliverability, and features. ${provider.metaTagline}, save up to ${max}% on transactional email.`,
    ogDescription: `${provider.metaTagline}. Save up to ${max}% on transactional email.`,
  };
}

/** What each provider gives free, for the free-plan table on /compare/ (from the same rows as each page). */
export function freePlan(provider: ProviderData): string {
  return provider.rows.find((row) => row.feature === "Free plan")?.competitor ?? "";
}

/** Lettr's column, shared by every page so the facts stay the same everywhere. */
export const lettr = {
  free: "3,000 emails a month (100 a day) and 500 marketing contacts, with no end date",
  sending: "REST API and SMTP relay, with idempotency keys and scheduled sending",
  sdks: "Node.js, PHP, Python, Go, Rust and Java, plus a Laravel package",
  testing: "A separate sandbox key: every send goes only to you, free, no domain needed",
  inbound: "Parsed to JSON on your endpoint, on Pro (1 route) and Business (10 routes)",
  campaigns: "Campaigns to lists and segments, priced per stored contact ($10 for 2,000)",
  automations: "Not yet",
  editor: "Drag-and-drop for templates and campaigns, with comments for the team",
  webhooks: "22 event types",
  data: "Hosted in the EU, sent from the EU",
  ips: "Add-on on the Business plan",
};

function rows(competitor: {
  free: string;
  sending: string;
  sdks: string;
  testing: string;
  inbound: string;
  campaigns: string;
  automations: string;
  editor: string;
  webhooks: string;
  data: string;
  ips: string;
  extra?: { feature: string; lettr: string; competitor: string };
}): CompareRow[] {
  const list: CompareRow[] = [
    { feature: "Free plan", lettr: lettr.free, competitor: competitor.free },
    { feature: "Sending", lettr: lettr.sending, competitor: competitor.sending },
    { feature: "Official SDKs", lettr: lettr.sdks, competitor: competitor.sdks },
    { feature: "Testing", lettr: lettr.testing, competitor: competitor.testing },
    { feature: "Inbound email", lettr: lettr.inbound, competitor: competitor.inbound },
    { feature: "Marketing campaigns", lettr: lettr.campaigns, competitor: competitor.campaigns },
    { feature: "Automations", lettr: lettr.automations, competitor: competitor.automations },
    { feature: "Visual editor", lettr: lettr.editor, competitor: competitor.editor },
    { feature: "Webhooks", lettr: lettr.webhooks, competitor: competitor.webhooks },
    { feature: "Where data lives", lettr: lettr.data, competitor: competitor.data },
    { feature: "Dedicated IPs", lettr: lettr.ips, competitor: competitor.ips },
  ];
  if (competitor.extra) list.push(competitor.extra);
  return list;
}

const CHECKED = "2026-12-02";

export const providers: Record<string, ProviderData> = {
  resend: {
    name: "Resend",
    slug: "resend",
    logo: "/images/compare/resend.svg",
    tagline:
      "Two developer APIs with campaigns. Lettr costs less and keeps hosting and sending in the EU.",
    verdict:
      "Both are email APIs for developers, with a visual editor and marketing campaigns. Lettr costs {range} less for transactional email and keeps hosting and sending in the EU. Resend has automations and more SDKs today.",
    checked: CHECKED,
    sources: [
      { label: "resend.com/pricing", url: "https://resend.com/pricing" },
      { label: "resend.com/docs", url: "https://resend.com/docs" },
      {
        label: "Resend test emails",
        url: "https://resend.com/docs/dashboard/emails/send-test-emails",
      },
    ],
    rows: rows({
      free: "3,000 emails a month (100 a day) and 1,000 marketing contacts",
      sending: "REST API and SMTP relay",
      sdks: "Node.js, PHP, Laravel, Python, Ruby, Go, Java, Rust and .NET",
      testing:
        "No test key: dev and staging use a live key, with test addresses like delivered@resend.dev that count toward your quota",
      inbound: "On every plan, the free one included",
      campaigns: "Broadcasts, priced per contact ($40 for 5,000)",
      automations: "Event-triggered, with delays and branches",
      editor: "No-code editor for templates and broadcasts",
      webhooks: "1 to 10 endpoints, by plan",
      data: "Sending from Ireland is available; account data and logs stay in the US",
      ips: "$30 a month, on the Scale plan",
    }),
    pickLettr: [
      "You want the whole service hosted in the EU, not just the sending region.",
      "You send 500,000 emails or more a month, where the gap reaches {max}.",
      "Your campaigns go to a few thousand contacts: 5,000 cost $30 a month on Lettr.",
      "You want staging and CI to use a separate key that can never reach a real customer.",
    ],
    pickCompetitor: [
      "You need automated sequences, like a welcome series, today.",
      "You want inbound email on a free plan.",
      "Your app is in Ruby or .NET and you want an official SDK.",
    ],
    prices: [
      { volume: 50000, competitor: 20, plan: "Pro 50k" },
      { volume: 100000, competitor: 35, plan: "Pro 100k" },
      { volume: 200000, competitor: 125, plan: "Pro 100k + 100k extra at $0.90 per 1,000" },
      { volume: 500000, competitor: 350, plan: "Scale 500k" },
      { volume: 1000000, competitor: 650, plan: "Scale 1M" },
    ],
    priceNote:
      "Resend: Pro and Scale plans, billed monthly; marketing contacts are priced separately.",
    faqs: [
      {
        question: "Does Lettr have automations like Resend?",
        answer:
          "Not yet. Today you send transactional email from your app, and one-off or scheduled campaigns to lists and segments. If you need automated sequences now, Resend has them.",
      },
    ],
    metaTagline: "Move beyond basic email APIs",
  },
  postmark: {
    name: "Postmark",
    slug: "postmark",
    logo: "/images/compare/postmark.svg",
    tagline: "Transactional sending plus campaigns, for less.",
    verdict:
      "Both send transactional email over API and SMTP. Lettr costs {range} less, adds campaigns and a drag-and-drop editor your team can use, and keeps hosting and sending in the EU. Postmark keeps a longer message history and has a long track record.",
    checked: CHECKED,
    sources: [
      { label: "postmarkapp.com/pricing", url: "https://postmarkapp.com/pricing" },
      { label: "postmarkapp.com/eu-privacy", url: "https://postmarkapp.com/eu-privacy" },
      {
        label: "Postmark sandbox mode",
        url: "https://postmarkapp.com/developer/user-guide/sandbox-mode",
      },
    ],
    rows: rows({
      free: "100 emails a month",
      sending: "REST API and SMTP relay",
      sdks: "TypeScript, Node.js, Python, Ruby, .NET, Java and PHP",
      testing:
        "A test token and sandbox servers: mail is processed but never sent, and sandbox sends count toward your monthly volume",
      inbound: "On Pro and Platform plans, not on Basic",
      campaigns: "Broadcast streams sent through the API; no contact lists or campaign builder",
      automations: "None",
      editor: "Template editor and HTML import",
      webhooks: "Yes",
      data: "US data centers; no EU servers planned",
      ips: "From $50 a month, on Pro and up, from 300,000 emails",
    }),
    pickLettr: [
      "Price matters: 100,000 emails cost $30 a month on Lettr.",
      "Your team wants to send campaigns from the same account, in a drag-and-drop editor.",
      "You want hosting and sending in the EU.",
    ],
    pickCompetitor: [
      "You want 45 days of message history, or up to 365 with an add-on.",
      "You want DMARC monitoring from the same vendor.",
      "Your app is in Ruby or .NET and you want an official SDK.",
    ],
    prices: [
      { volume: 50000, competitor: 55, plan: "Basic 50k" },
      { volume: 100000, competitor: 115, plan: "Basic 125k" },
      { volume: 200000, competitor: 245, plan: "Basic 300k" },
      { volume: 500000, competitor: 455, plan: "Basic 700k" },
      { volume: 1000000, competitor: 775, plan: "Basic 1.5M" },
    ],
    priceNote:
      "Postmark: Basic plan, the cheapest, billed monthly; inbound email needs Pro, which costs more.",
    faqs: [
      {
        question: "Does Lettr separate transactional email from campaigns?",
        answer:
          "Campaigns go through their own queue, so password resets don't line up behind them. You can also send each kind from its own subdomain, and Business plans can add a dedicated IP.",
      },
    ],
    metaTagline: "Everything Postmark does, and more",
  },
  sendgrid: {
    name: "SendGrid",
    slug: "sendgrid",
    logo: "/images/compare/sendgrid.svg",
    tagline: "App email and campaigns on one account, with a free plan that stays free.",
    verdict:
      "Lettr is the simpler alternative to SendGrid: app email and campaigns on one account and one invoice, a free plan that doesn't end, and hosting and sending in the EU. It costs {range} less. SendGrid has automations in its separate marketing product and an email validation API.",
    checked: CHECKED,
    sources: [
      {
        label: "twilio.com SendGrid Email API pricing",
        url: "https://www.twilio.com/en-us/products/email-api/pricing",
      },
      {
        label: "SendGrid sandbox mode",
        url: "https://www.twilio.com/docs/sendgrid/for-developers/sending-email/sandbox-mode",
      },
    ],
    rows: rows({
      free: "A 60-day trial at 100 emails a day, then it ends",
      sending: "REST API and SMTP relay",
      sdks: "C#, Go, Java, Node.js, PHP, Python and Ruby",
      testing:
        "A sandbox_mode flag in the request: the email is checked, never delivered, and creates no events",
      inbound: "Inbound Parse, on every plan",
      campaigns: "Marketing Campaigns, a separate product with its own bill (from $15)",
      automations: "In Marketing Campaigns",
      editor: "Drag-and-drop design editor and code editor",
      webhooks: "1 to 5 endpoints, by plan",
      data: "EU data residency on Pro and Premier plans only",
      ips: "1 included on Pro",
    }),
    pickLettr: [
      "You want a free plan that keeps going after 60 days.",
      "You want app email and campaigns on one account and one invoice.",
      "You send 200,000 or more emails a month, where Lettr costs about half.",
    ],
    pickCompetitor: [
      "You need marketing automations today.",
      "You use SendGrid's email validation API or other Twilio products.",
      "You need a dedicated IP included in the plan from 300,000 emails.",
    ],
    prices: [
      { volume: 50000, competitor: 19.95, plan: "Essentials 50k" },
      { volume: 100000, competitor: 34.95, plan: "Essentials 100k" },
      { volume: 200000, competitor: 249, plan: "Pro 300k" },
      { volume: 500000, competitor: 499, plan: "Pro 700k" },
      { volume: 1000000, competitor: 799, plan: "Pro 1.5M" },
    ],
    priceNote:
      "SendGrid: Email API plans, billed monthly. SendGrid doesn't publish its overage rates, so each volume uses the smallest plan that covers it.",
    faqs: [
      {
        question: "Do Lettr campaigns cost extra, like SendGrid Marketing Campaigns?",
        answer:
          "They're priced per stored contact on the same invoice: 500 contacts free, then from $10 a month for 2,000. Transactional email is priced per send.",
        links: [{ label: "Email marketing", href: "/email-marketing/" }],
      },
    ],
    metaTagline: "A modern alternative to SendGrid",
  },
  mailgun: {
    name: "Mailgun",
    slug: "mailgun",
    logo: "/images/compare/mailgun.svg",
    tagline: "A developer API with campaigns for your team built in.",
    verdict:
      "Both are email APIs built for developers. Lettr costs {range} less and lets your team send campaigns from the same account. Mailgun adds email validation and lets you pick a US or EU region.",
    checked: CHECKED,
    sources: [
      { label: "mailgun.com/pricing", url: "https://www.mailgun.com/pricing/" },
      {
        label: "Mailgun test mode",
        url: "https://documentation.mailgun.com/docs/mailgun/user-manual/sending-messages/test-mode",
      },
    ],
    rows: rows({
      free: "100 emails a day, with 1 day of logs",
      sending: "REST API and SMTP relay",
      sdks: "Go, Node.js, PHP, Java, Ruby and Python",
      testing:
        "A test mode flag (checked, not sent, still charged), plus a sandbox domain that delivers to up to 5 verified recipients",
      inbound: "Inbound routes on every plan (1 on the free one)",
      campaigns: "No campaign builder; a mailing lists API",
      automations: "None",
      editor: "HTML or drag-and-drop template builder",
      webhooks: "Yes",
      data: "US or EU region, chosen per domain",
      ips: "Included from 100,000 emails; more at $59 a month each",
    }),
    pickLettr: [
      "Price matters: 100,000 emails cost $30 a month on Lettr.",
      "Your team wants to send campaigns without a second tool.",
      "You want a free plan of 3,000 emails a month.",
    ],
    pickCompetitor: [
      "You want to validate addresses before you send.",
      "You need to choose between a US and an EU sending region.",
      "You want a dedicated IP included from 100,000 emails.",
    ],
    prices: [
      { volume: 50000, competitor: 35, plan: "Foundation 50k" },
      { volume: 100000, competitor: 75, plan: "Foundation 100k" },
      { volume: 200000, competitor: 205, plan: "Foundation 100k + 100k extra at $1.30 per 1,000" },
      { volume: 500000, competitor: 400, plan: "Scale 500k" },
      { volume: 1000000, competitor: 700, plan: "Scale 1M" },
    ],
    priceNote: "Mailgun: Foundation and Scale plans, billed monthly.",
    faqs: [
      {
        question: "Can Lettr route inbound email like Mailgun?",
        answer:
          "Yes, on paid plans. Lettr receives email on your inbound domain and posts it to your endpoint as JSON. Pro includes 1 route and Business 10.",
        links: [{ label: "Inbound email API", href: "/inbound-email-api/" }],
      },
    ],
    metaTagline: "More than just an email API",
  },
  mailersend: {
    name: "MailerSend",
    slug: "mailersend",
    logo: "/images/compare/mailersend.svg",
    tagline: "Email API and campaigns in one account, for less.",
    verdict:
      "Both have an email API with a drag-and-drop builder, and both keep data in the EU. Lettr costs {range} less and adds campaigns in the same account. MailerSend adds SMS, WhatsApp and blocklist monitoring.",
    checked: CHECKED,
    sources: [
      { label: "mailersend.com/pricing", url: "https://www.mailersend.com/pricing" },
      {
        label: "MailerSend email testing",
        url: "https://www.mailersend.com/help/how-to-test-email-sending-in-mailersend",
      },
    ],
    rows: rows({
      free: "500 emails a month",
      sending: "REST API and SMTP relay",
      sdks: "PHP, Laravel, Node.js, Go, Python, Ruby and Java",
      testing:
        "A sandbox account mode that delivers to 2 recipients until approval, plus black hole test addresses",
      inbound: "On every plan; inbound emails count toward your allowance",
      campaigns: "None (marketing is its sister product, MailerLite)",
      automations: "None built in",
      editor: "Drag-and-drop builder, on every plan",
      webhooks: "Yes",
      data: "Stored in the EU",
      ips: "Add-on",
      extra: {
        feature: "Other channels",
        lettr: "Email only",
        competitor: "SMS (US and Canada) and a WhatsApp add-on",
      },
    }),
    pickLettr: [
      "Price matters: 100,000 emails cost $30 a month on Lettr.",
      "Your team wants to send campaigns from the same account.",
      "You want a free plan of 3,000 emails a month.",
    ],
    pickCompetitor: [
      "You want SMS or WhatsApp next to email.",
      "You want blocklist and DMARC monitoring from the same vendor.",
      "You want inbound email on every plan.",
    ],
    prices: [
      { volume: 50000, competitor: 35, plan: "Starter 50k" },
      { volume: 100000, competitor: 68, plan: "Starter 100k" },
      { volume: 200000, competitor: 162.5, plan: "Starter 250k" },
      { volume: 500000, competitor: 325, plan: "Starter 500k" },
      { volume: 1000000, competitor: 600, plan: "Starter 1M" },
    ],
    priceNote: "MailerSend: Starter plan, billed monthly (the page defaults to yearly).",
    faqs: [],
    metaTagline: "Built for developers who care about email",
  },
  brevo: {
    name: "Brevo",
    slug: "brevo",
    logo: "/images/compare/brevo.svg",
    tagline: "An email platform built around your API, next to a marketing suite.",
    verdict:
      "Brevo is a marketing suite: CRM, SMS, WhatsApp, chat and automations, with email in it. Lettr is email only, built around the API your app sends from, and costs {range} less for transactional volume. If you need the suite, pick Brevo.",
    checked: CHECKED,
    sources: [
      { label: "brevo.com/pricing", url: "https://www.brevo.com/pricing/" },
      {
        label: "Brevo free plan limits",
        url: "https://help.brevo.com/hc/en-us/articles/208580669",
      },
      {
        label: "Brevo data storage",
        url: "https://help.brevo.com/hc/en-us/articles/360001005510",
      },
      { label: "Brevo sandbox mode", url: "https://developers.brevo.com/docs/using-sandbox-mode" },
    ],
    rows: rows({
      free: "300 emails a day, transactional included, and 100,000 contacts",
      sending: "REST API and SMTP relay",
      sdks: "Node.js, PHP, Python, Rust, C#, Java, Ruby and Go",
      testing:
        "A sandbox header in the request: the email is checked, not sent, and no logs are created",
      inbound: "Inbound parsing webhook",
      campaigns: "Included; campaigns and transactional share one email allowance",
      automations: "Marketing automation on Standard and up",
      editor: "Drag-and-drop, on every plan",
      webhooks: "Yes",
      data: "All servers in the EU",
      ips: "$251 a year, on Professional and up",
      extra: {
        feature: "Beyond email",
        lettr: "Nothing: no CRM, SMS or chat",
        competitor: "CRM, SMS, WhatsApp, live chat, landing pages, forms and push",
      },
    }),
    pickLettr: [
      "Most of your email is sent by your app, and you want sandbox keys, idempotency and 22 webhook events.",
      "Price matters for transactional volume: 100,000 emails cost $30 a month on Lettr.",
      "You want one focused email tool, not a sales and marketing suite.",
    ],
    pickCompetitor: [
      "You need a CRM, SMS, WhatsApp or chat next to email.",
      "You need marketing automations today.",
      "You have a big contact list: Brevo's free plan holds 100,000 contacts.",
    ],
    prices: [
      { volume: 50000, competitor: 56, plan: "Starter, 50k emails" },
      { volume: 100000, competitor: 82, plan: "Starter, 100k emails" },
      { volume: 200000, competitor: 249, plan: "Standard, 250k emails" },
      { volume: 500000, competitor: 429, plan: "Standard, 500k emails" },
      { volume: 1000000, competitor: 999, plan: "Professional, 1M emails" },
    ],
    priceNote:
      "Brevo: base plan plus email credits, billed monthly; the allowance covers campaigns and transactional email together.",
    faqs: [
      {
        question: "Does Lettr have a CRM, SMS or automations like Brevo?",
        answer:
          "No. Lettr is email only: transactional email from your app and campaigns from your team. There's no CRM, SMS or chat, and automated sequences aren't available yet. If you need those, Brevo covers them.",
      },
      {
        question: "Is Brevo or Lettr better for developers?",
        answer:
          "Both have a REST API, SMTP and SDKs. Lettr is built around the API: sandbox keys that send only to your inbox, idempotency keys, scheduled sends, 22 webhook event types and an inbound email API.",
        links: [{ label: "Email API", href: "/email-api/" }],
      },
    ],
    metaTagline: "Built for developers, not a marketing suite",
  },
};

export const providerList = Object.values(providers);
export const providerSlugs = Object.keys(providers);
