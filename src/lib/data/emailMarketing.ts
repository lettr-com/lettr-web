/*
 * Facts for /email-marketing/ (redesign, Dec 2026). Every line is checked against docs.lettr.com
 * on 2 Dec 2026 (campaigns, audience, segments, topics and preferences, double opt-in, multilingual,
 * analytics, billing) and the MCP tools article. Not available today, and said so on the page:
 * automations or sequences, A/B tests, hosted sign-up forms, contact sync from integrations.
 * "Campaigns go through their own queue" is the owner-approved wording.
 */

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
  { term: "Unsubscribes", value: "One-click, plus a hosted preference page in 18 languages" },
  { term: "Editor", value: "Drag-and-drop, with synced headers and footers" },
  { term: "Automations", value: "Not yet" },
];

/** How a campaign goes out, in the order the dashboard asks for it. */
export const campaignSteps = [
  {
    title: "Pick who gets it",
    body: "All contacts, a list or a segment. Segments update themselves as contacts change, so the audience is right at send time.",
  },
  {
    title: "Write it",
    body: "Drag-and-drop editor with synced sections, AI subject suggestions and a spam check on the subject line.",
  },
  {
    title: "Send or schedule",
    body: "Send a test to yourself, then send now or pick a time. The report shows deliveries, opens, clicks, bounces and unsubscribes.",
  },
];

/** The three ways contacts get into Lettr. */
export const contactPaths = [
  {
    title: "Import a CSV",
    body: "Export from your current tool and map the columns. Map its Status column and unsubscribed contacts stay unsubscribed.",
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
      "Not yet. Today you send one-off or scheduled campaigns to lists and segments, and transactional email from your app. Automated sequences, like a welcome series, are not available yet.",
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
    question: "Can Claude or ChatGPT send my campaigns?",
    answer:
      "Through Lettr's MCP server, an assistant like Claude or ChatGPT can send, schedule and report on campaigns you built in the dashboard, and manage contacts, lists, topics and segments. Sends and deletions are marked so the assistant asks first.",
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
