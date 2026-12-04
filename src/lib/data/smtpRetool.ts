/*
 * Copy and facts for /smtp-relay/retool/ (new page, Dec 2026), from growth's copy file
 * docs/growth/pages/smtp-relay-retool.md (owner chose a landing page over an integration entry on
 * 4 Dec 2026: Lettr and Retool haven't built anything together). Sources, checked 4 Dec 2026:
 * - Retool docs, "Retool Email": Free plan organisations can't use it from 1 January 2027; up to
 *   50 emails a day on Free until then, up to 120 an hour on paid cloud plans.
 * - Retool docs, "Connect to SMTP": Host, Port, Username and password, a Test connection button,
 *   no TLS setting. Works in apps, workflows and agent tools through a Resource query.
 * - docs.lettr.com SMTP quickstart and pricing.ts for Lettr's settings and plans.
 * Port test (owner, 4 Dec 2026): Test connection passes in Retool's form on both 587 and 465.
 * Held back: shared-domain blocking, Gmail and SendGrid limits, "integration", "official", "partner".
 */
import type { SwitcherTab } from "$lib/home/codeSamples";

export const retoolEmailHref = "https://docs.retool.com/data-sources/concepts/intro/retool-email";
export const retoolSmtpHref = "https://docs.retool.com/data-sources/guides/connect/smtp";
export const smtpGuideHref = "https://docs.lettr.com/quickstart/smtp/introduction";
export const lastChecked = "4 December 2026";

export const retoolTabs: SwitcherTab[] = [
  {
    id: "resource",
    label: "SMTP resource",
    lang: "bash",
    code: `Host:      smtp.lettr.com
Port:      587
Username:  lettr
Password:  your Lettr API key`,
  },
  {
    id: "query",
    label: "Resource query",
    lang: "bash",
    code: `Resource:  Lettr
From:      alerts@yourcompany.com
To:        {{ table1.selectedRow.email }}
Subject:   Your request was approved
Body:      HTML, Markdown or plain text`,
  },
];

export const retoolFacts: { term: string; value: string }[] = [
  {
    term: "Retool's change",
    value: "Retool Email off on the Free plan from 1 January 2027",
  },
  {
    term: "Who is affected",
    value: "Free plan apps and workflows that send with Retool Email",
  },
  { term: "Lettr server", value: "smtp.lettr.com, port 587" },
  { term: "Login", value: "Username lettr, an API key as the password" },
  { term: "Per message", value: "Up to 50 recipients, up to 50 MB" },
  { term: "Free plan", value: "3,000 emails a month, 100 a day" },
];

/** The timeline strip; `now` marks the step the page is written around. */
export const retoolTimeline: { when: string; change: string; meaning: string; now?: boolean }[] = [
  {
    when: "Until 31 December 2026",
    change: "Free plan organisations can send up to 50 emails a day with Retool Email.",
    meaning: "Nothing breaks yet.",
  },
  {
    when: "From 1 January 2027",
    change: "Free plan organisations can't use Retool Email.",
    meaning:
      "Queries that send with Retool Email stop working until you point them at another provider.",
    now: true,
  },
  {
    when: "Paid Retool plans",
    change: "Retool Email stays, up to 120 emails an hour on cloud plans.",
    meaning: "Fine for light use; heavier sending needs your own provider.",
  },
];

export const retoolOptions: {
  option: string;
  sendsFrom: string;
  need: string;
  goodFor: string;
  lettr?: boolean;
}[] = [
  {
    option: "Upgrade to a paid Retool plan",
    sendsFrom: "Retool's sending service",
    need: "A paid plan; up to 120 emails an hour on cloud",
    goodFor: "Teams already paying for Retool with light email",
  },
  {
    option: "Gmail resource",
    sendsFrom: "One Gmail or Google Workspace mailbox",
    need: "A Google account and its sending limits",
    goodFor: "A handful of internal emails",
  },
  {
    option: "SendGrid resource",
    sendsFrom: "Your domain, through SendGrid",
    need: "A SendGrid account and API key",
    goodFor: "Teams already on SendGrid",
  },
  {
    option: "An SMTP resource such as Lettr",
    sendsFrom: "Your domain, through any SMTP relay",
    need: "DNS records on your sending domain",
    goodFor: "Apps and workflows that email customers or many people, on any Retool plan",
    lettr: true,
  },
];

export const retoolSteps = [
  { title: "Create a free Lettr account.", body: "No credit card." },
  {
    title: "Verify your sending domain",
    body: "with the DNS records Lettr shows you, and create an API key with the Sending Only permission.",
  },
  {
    title: "In Retool, create a new resource and choose SMTP.",
    body: "Name it Lettr. Enter host smtp.lettr.com, port 587, username lettr, and your Lettr API key as the password. Keep the key in a Retool secret or configuration variable.",
  },
  { title: "Click Test connection,", body: "then save the resource." },
  {
    title: "Switch your queries.",
    body: "In each app or workflow that used Retool Email, pick the Lettr resource and fill in From with an address on your verified domain. Send a test and find it in the Lettr log. In Retool's AI app builder, mention @Lettr in the chat instead.",
  },
];

export const retoolBenefits = [
  {
    title: "Your own domain",
    body: "Emails come from your address, with SPF, DKIM and DMARC set up, so replies and reputation stay with you.",
  },
  {
    title: "A log of every message",
    body: "Search by recipient and see whether it was delivered, bounced or suppressed.",
  },
  {
    title: "A key per app",
    body: "Give each Retool resource its own API key and revoke one without touching the others.",
  },
  {
    title: "A free plan for internal tools",
    body: "3,000 emails a month (100 a day), then $15 for 50,000 with no daily limit.",
  },
];

export const retoolGotchas = [
  {
    title: "The From address must be on your verified domain",
    body: "A query sending as alerts@yourcompany.com works once yourcompany.com is verified in Lettr.",
  },
  {
    title: "Each query needs the new resource",
    body: "Queries don't move over on their own; open each one that used Retool Email and pick the Lettr resource.",
  },
  {
    title: "Up to 50 recipients per message",
    body: "For bigger lists, loop over recipients in a workflow.",
  },
  {
    title: "The free plan sends up to 100 emails a day",
    body: "Sending pauses at the limit, with no charge; upgrade if your tools send more.",
  },
];

export const retoolFaqs: {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}[] = [
  {
    question: "What happens to Retool Email on 1 January 2027?",
    answer:
      "Retool stops Retool Email for organisations on its Free plan. Until then, Free plans can send up to 50 emails a day through it. Retool suggests connecting SendGrid, Gmail or your own SMTP server instead, and Lettr works as that server.",
    links: [{ label: "Retool docs: Retool Email", href: retoolEmailHref }],
  },
  {
    question: "Do I need a paid Retool plan?",
    answer:
      "No. Retool's docs point Free plan organisations to SMTP as the replacement for Retool Email. Lettr's free plan covers 3,000 emails a month, up to 100 a day, with no credit card.",
  },
  {
    question: "Which port should I use?",
    answer:
      "Use 587. Port 465 works too: both pass Retool's Test connection. Retool's SMTP form has no separate TLS setting, so click Test connection before you save. Ports 2587 and 2465 work when the standard ones are blocked.",
  },
  {
    question: "Can I send more than Retool Email's 120 emails an hour?",
    answer:
      "Yes, on a paid Lettr plan. Retool Email on paid cloud plans is capped at 120 emails an hour. Lettr's paid plans have no daily limit, and each message can go to up to 50 recipients.",
    links: [{ label: "Pricing", href: "/pricing/" }],
  },
  {
    question: "Does it work in Retool Workflows?",
    answer:
      "Yes. The SMTP resource works in apps, workflows and agent tools through a Resource query.",
  },
  {
    question: "Can I send HTML emails and attachments?",
    answer:
      "Yes. The body can be plain text, HTML or Markdown, and attachments up to 50 MB per message go through.",
  },
];
