/*
 * Facts for /security/ (new page, Dec 2026). Every line is checked on 2 Dec 2026 against the Terms
 * (static/legals/terms.md: 16.11, the DPA in Annex 1, the subprocessors in Annex C), the privacy policy,
 * docs.lettr.com (settings/security, teams, api-keys/permissions, logs, email transport security) and
 * the changelog. EU wording (16 Dec, Martin, TPL-4623): "Hosted in the EU, sent from the EU", replacing
 * the 2 Dec "Account data stored in the EU". It ships only once the new DPA is live (TPL-4622), which
 * rests on dev confirming EU sending (TPL-4621). Owner rules (2 Dec): no "Frankfurt", no delivery provider named, no certifications. Growth (2 Dec): no "GDPR compliant" as a
 * bare claim, no "data never leaves the EU", no uptime figure. Retention is left out until the plan
 * figures and the docs agree. The Terms stay the binding source; this page links them.
 */

export interface Faq {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}

export const termsHref = "/terms/";
export const securityContact = "support@lettr.com";
export const statusHref = "https://uptime.lettr.com";

export const securityFacts: { term: string; value: string }[] = [
  { term: "Your data", value: "Stored, processed and sent in the EU" },
  { term: "Company", value: "TOPOL.io s.r.o., Prague" },
  { term: "Subprocessors", value: "8, listed below and in the Terms" },
  { term: "DPA", value: "Part of the Terms (Annex 1)" },
  { term: "Sign-in", value: "Two-factor with an app or a passkey" },
  { term: "Team rule", value: "Owners can require 2FA" },
  { term: "API keys", value: "Sending Only or Full Access, IP allow-list" },
  { term: "In transit", value: "HTTPS for the API, TLS 1.2+ for SMTP" },
];

/** Where data lives: three plain statements, so nobody reads "EU" as more than it is. */
export const dataLocation = [
  {
    title: "Your account",
    body: "Account data, from your team and settings to billing contacts and usage, is stored in the EU.",
  },
  {
    title: "The email you send",
    body: "Email is sent from the EU. Message content, recipient addresses and delivery events stay in the EU.",
  },
  {
    title: "What the API request log leaves out",
    body: "The API request log keeps no recipient addresses, content or attachments, and personalisation values aren't stored.",
  },
];

/**
 * Annex C of the Terms, in its order. "Outside the EU" condenses the Terms' transfer column; the Terms
 * are the binding list, so the purposes follow its wording.
 * TODO(TPL-4623): rebuild from the new Annex C in two groups (email data; account, billing and support
 * data) once it exists. Until then this is the current Annex C, unchanged.
 */
export const subprocessors = [
  {
    name: "Amazon Web Services EMEA SARL",
    purpose: "Web service",
    outsideEu:
      "Data is stored in the EU and may go to the US under the EU-US Data Privacy Framework.",
  },
  {
    name: "Cloudflare, Inc.",
    purpose: "Web service",
    outsideEu:
      "Data is stored in the EU and may go to the US under the EU-US Data Privacy Framework.",
  },
  {
    name: "Intercom R&D Unlimited Company",
    purpose: "Customer messaging and support chat",
    outsideEu:
      "Chat messages may go to the US, under Standard Contractual Clauses and the Data Privacy Framework.",
  },
  {
    name: "Linear Orbit, Inc.",
    purpose: "Project management and issue tracking",
    outsideEu: "Processed mainly in the US, under Standard Contractual Clauses.",
  },
  {
    name: "MessageBird B.V.",
    purpose: "CRM for emails",
    outsideEu:
      "Data is stored in the EU and may go to the US under the EU-US Data Privacy Framework.",
  },
  {
    name: "Stripe Payments Europe Ltd.",
    purpose: "Payments",
    outsideEu:
      "Data goes to Stripe, Inc. under the Data Privacy Framework and Standard Contractual Clauses.",
  },
  {
    name: "OpenAI Ireland Ltd.",
    purpose: "Generative AI (ChatGPT)",
    outsideEu: "Data may leave the EU under Standard Contractual Clauses.",
  },
  {
    name: "Anthropic PBC",
    purpose: "Generative AI (Claude Code)",
    outsideEu: "Data may leave the EU under Standard Contractual Clauses.",
  },
];

/** What the DPA (Annex 1 of the Terms) commits Lettr to. */
export const dpaTerms = [
  { value: "48 hours", label: "at most to tell you about a personal data breach" },
  { value: "5 days", label: "to object after we tell you about a new subprocessor" },
  { value: "60 days", label: "after the contract ends, your data is made inaccessible" },
];

/** The three account controls with illustrations; the rest follow as plain cards. */
export const accountHighlights = [
  {
    art: "card-padlock",
    title: "Two-factor sign-in",
    body: "A code from an authenticator app, a passkey, or both. Recovery codes work once.",
  },
  {
    art: "card-shield",
    title: "Require 2FA for the team",
    body: "Owners can make two-factor a rule. Members without it can't open the dashboard.",
  },
  {
    art: "card-badge",
    title: "API keys you can limit",
    body: "Sending Only or Full Access, limited to some domains and to the IP addresses you list.",
  },
];

export const accountControls = [
  {
    title: "Roles",
    body: "Owner, Admin and Member. Only the owner handles billing, security settings and deleting the team.",
  },
  {
    title: "Codes for sensitive actions",
    body: "Accounts that sign in with Google or GitHub confirm a password, email or 2FA change with a code sent by email.",
  },
  {
    title: "Keys shown once",
    body: "A new API key is shown once, then only its first characters.",
  },
  {
    title: "Teams kept apart",
    body: "An API key from one team can't reach another team's resources.",
  },
  {
    title: "Every API request logged",
    body: "Method, path, status and IP address of each request your keys make.",
  },
  {
    title: "The AI assistant's activity log",
    body: "Everything the assistant creates, changes or deletes is recorded for your whole team, and can be undone.",
  },
];

export const transportFacts = [
  { title: "API over HTTPS", body: "Every API request travels encrypted." },
  {
    title: "SMTP with TLS 1.2+",
    body: "STARTTLS on ports 587 and 2587, implicit TLS on 465 and 2465.",
  },
  {
    title: "TLS to inboxes",
    body: "Mail goes to recipient servers over TLS whenever they support it.",
  },
  {
    title: "Encrypted servers",
    body: "Data on Lettr's servers is encrypted, as the privacy policy describes.",
  },
  {
    title: "Authenticated domains",
    body: "SPF, DKIM and DMARC set up with guided DNS records before you send.",
  },
  {
    title: "Campaigns kept apart",
    body: "Campaigns go through their own queue and can send from their own subdomain.",
  },
];

export const securityFaqs: Faq[] = [
  {
    question: "Does Lettr keep my data in the EU?",
    answer:
      "Yes. Lettr is hosted in the EU and email is sent from the EU. The tools we use for billing, support and the AI assistant are listed separately in the Terms.",
    links: [{ label: "Subprocessors", href: "#subprocessors" }],
  },
  {
    question: "Is Lettr GDPR compliant?",
    answer:
      "Lettr processes personal data under the GDPR. For the email you send, Lettr is your processor and follows your instructions under the data processing agreement, which is part of the Terms.",
    links: [{ label: "Data processing agreement", href: "#dpa" }],
  },
  {
    question: "How do I get a signed DPA?",
    answer:
      "The DPA is Annex 1 of the Terms, so it applies once you accept them. If your company needs a copy signed by both sides, email support@lettr.com.",
  },
  {
    question: "Is there a European alternative to Resend or SendGrid?",
    answer:
      "Lettr is run by TOPOL.io s.r.o. in Prague, from the team behind Ecomail (since 2014). It is hosted in the EU, sends from the EU, and handles transactional email by API or SMTP and marketing campaigns from the same account.",
    links: [{ label: "Compare Lettr", href: "/compare/" }],
  },
  {
    question: "Can I send two-factor codes and password resets with Lettr?",
    answer:
      "Yes. Send them through the transactional email API or SMTP. Campaigns go through their own queue, so a big newsletter never delays a login code, and an idempotency key stops a retried request from sending the same code twice.",
    links: [{ label: "Email API", href: "/email-api/" }],
  },
  {
    question: "Can I limit what an API key can do?",
    answer:
      "Yes. Make it Sending Only or Full Access, limit a Sending Only key to some of your domains, and add an IP allow-list so requests from anywhere else are refused.",
  },
];
