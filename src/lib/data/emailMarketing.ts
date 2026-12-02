/*
 * Facts for /email-marketing/ (redesign, Dec 2026). Every line is checked against docs.lettr.com
 * on 2 Dec 2026 (campaigns, audience, segments, topics and preferences, double opt-in, multilingual,
 * analytics, billing, API key permissions) and the MCP tools article. Not available today, and said
 * so on the page: automations or sequences, A/B tests, hosted sign-up forms, contact sync from
 * integrations. "Campaigns go through their own queue" is the owner-approved wording.
 * Section plan: growth review of 2 Dec (multilingual and MCP as their own questions, an annotated
 * editor, a price strip, the six feature cards folded into these facts).
 */
import { marketingSteps } from "./pricing";

export interface Faq {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}

export const marketingFacts: { term: string; value: string }[] = [
  { term: "Pricing", value: "Per stored contact, with unlimited campaigns" },
  { term: "Free", value: "500 contacts, no card" },
  { term: "Sends", value: "One-off or scheduled, to lists and segments" },
  { term: "Audience", value: "Lists, segments, topics and your own contact properties" },
  { term: "Languages", value: "One campaign, sent in each contact's language" },
  { term: "Editor", value: "Drag-and-drop, with synced headers and footers" },
  { term: "Versions", value: "Drafts, published versions and autosave history" },
  { term: "Test sends", value: "To any address, before the real send" },
  { term: "Reports", value: "Nine metrics, and each recipient's activity for 30 days" },
  { term: "Unsubscribes", value: "One-click, plus a hosted preference page in 18 languages" },
  { term: "Double opt-in", value: "Through the API, from your own sign-up form" },
  { term: "Automations", value: "Not yet" },
];

/** The marketing tiers for the price strip, from the /pricing/ data so the two can't drift. */
export const priceTiers = marketingSteps.slice(0, 4).map((step) => ({
  contacts: step.contacts,
  price: step.price === "$0" ? "Free" : `${step.price} a month`,
}));

/** What the multilingual section lists, in the order a send goes. */
export const languagePoints = [
  "One campaign holds every language. Each contact gets the version that matches their language property.",
  "Matching is forgiving: de-AT, german and Deutsch all count as German. Anyone without a match gets your primary language.",
  "Subject line and sender per language, with AI translation for a block, a language or all of them.",
  "The footer, the web version and the preference page are translated too, in 18 languages.",
];

/** The annotated editor: five parts, in the order of a send. Numbers match the markers on the image. */
export const editorParts = [
  {
    title: "Blocks and premade templates",
    body: "Drag in text, images, buttons and loops, or start from a premade template.",
  },
  {
    title: "Synced sections and merge tags",
    body: "Change a header or footer once and every email follows. Merge tags fill in each contact's details.",
  },
  {
    title: "A version per language",
    body: "Switch languages above the canvas and edit each one, or let AI translate it.",
  },
  {
    title: "Pick the audience",
    body: "All contacts, a list or a segment, with the recipient count before you send.",
  },
  {
    title: "Check, test, send",
    body: "An AI spam check on the subject, a test send to yourself, then send now or schedule.",
  },
];

/** The three ways contacts get into Lettr. */
export const contactPaths = [
  {
    title: "Move from Mailchimp or MailerLite",
    body: "Export your audience as a CSV and map the columns. Map its Status column and unsubscribed contacts stay unsubscribed.",
    href: "https://docs.lettr.com/learn/audience/importing-and-exporting",
    link: "Importing contacts",
  },
  {
    title: "Add them from your app",
    body: "Create contacts through the API as people sign up, one at a time or 1,000 per request, with optional double opt-in.",
    href: "https://docs.lettr.com/api-reference/audience/create-a-contact",
    link: "Contacts API",
  },
  {
    title: "Let them choose",
    body: "Topics such as product news or tips. Every unsubscribe link opens a preference page where people pick what they get.",
    href: "https://docs.lettr.com/learn/audience/topics",
    link: "Topics and preferences",
  },
];

export const notYet = [
  "Automated sequences, like a welcome series. Campaigns are one-off or scheduled sends.",
  "Hosted sign-up forms and landing pages. Contacts come in from your own form through the API.",
  "A/B tests of subject lines or content.",
];

export const marketingFaqs: Faq[] = [
  {
    question: "Do you have automations?",
    answer:
      "Not today. Lettr sends one-off and scheduled campaigns to lists and segments, plus the transactional email your app triggers. A welcome series or other automated sequence isn't possible yet.",
  },
  {
    question: "How is email marketing priced?",
    answer:
      "Per stored contact, with unlimited campaigns: 500 contacts free, then $10 a month for 2,000, $30 for 5,000 and $50 for 10,000. Every stored contact counts, unsubscribed and bounced ones included. Campaign sends don't use your transactional email allowance.",
    links: [{ label: "Compare plans", href: "/pricing/" }],
  },
  {
    question: "Can my marketer send campaigns without a developer?",
    answer:
      "Yes. Once contacts are in, from a CSV or your app, anyone on the team can write in the editor, pick a segment and send or schedule. No code and no deploy.",
  },
  {
    question: "Can I send one campaign in several languages without duplicating contacts?",
    answer:
      "Yes. One template holds every language, and each contact gets the version that matches their language property. Anyone without a match gets your primary language, so nobody is skipped.",
    links: [{ label: "Multilingual campaigns", href: "/platform/multilingual-campaigns/" }],
  },
  {
    question: "Is it safe to let an AI assistant send campaigns?",
    answer:
      "Lettr's MCP server marks sends and deletions as destructive, so a client like Claude asks before calling them. You can also connect it with an API key limited to the permissions you choose.",
    links: [{ label: "Lettr MCP server", href: "/platform/mcp/" }],
  },
  {
    question: "Will campaigns slow down my password resets?",
    answer:
      "No. Campaigns go through their own queue, so password resets don't line up behind them. You can also send campaigns from their own subdomain to keep the two reputations apart.",
  },
  {
    question: "Can I move from Mailchimp?",
    answer:
      "Yes. Export your audience as a CSV and import it, mapping the Status column so unsubscribed contacts stay unsubscribed. There's no one-click importer; rebuild templates in the editor, or let Adamko, Lettr's AI assistant, draft them from your website.",
    links: [
      {
        label: "Importing contacts",
        href: "https://docs.lettr.com/learn/audience/importing-and-exporting",
      },
    ],
  },
  {
    question: "Is there double opt-in?",
    answer:
      "Yes, through the API: create the contact with double opt-in and they stay unverified until they click the confirmation link. Lettr has no hosted sign-up form, so it runs from your own form.",
  },
];
