/*
 * Facts for /platform/sandbox/ (new, Dec 2026), from growth's brief docs/growth/pages/sandbox-testing.md.
 * Checked on 16 Dec 2026 against docs.lettr.com: learn/api-keys/sandbox (recipients, From domain, cost,
 * limits, allowed endpoints, data isolation, Events switch, no webhooks, SMTP), learn/sending/test-emails
 * (the two ways to test, same features as live keys) and learn/inbound/sandbox. Growth checked the code
 * in lettr-app d47b3cab (SandboxEmailDataTransformer empties cc and bcc and sends one copy to the owner).
 * Guardrails: never "only Lettr has a sandbox", never a deliverability test, no webhooks for sandbox sends.
 * The 2,000 a day limit counts requests, not only sends.
 */

export interface Faq {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}

const docs = "https://docs.lettr.com";
export const sandboxDocsHref = `${docs}/learn/api-keys/sandbox`;
export const testEmailsHref = `${docs}/learn/sending/test-emails`;
export const inboundSandboxHref = `${docs}/learn/inbound/sandbox`;

export const sandboxFacts: { term: string; value: string }[] = [
  { term: "Key", value: "Starts with lttr_sandbox_. A live key starts with lttr_" },
  {
    term: "Who gets it",
    value: "Only the person who created the key. Nobody in to, cc or bcc receives it",
  },
  { term: "Sent from", value: "Your From address on dev.uselettr.com, so no domain is needed" },
  { term: "Cost", value: "Free. Doesn't count toward your monthly quota or daily limit" },
  {
    term: "Limits",
    value: "20 requests a second, 120 a minute, 2,000 a day, apart from live traffic",
  },
  { term: "Works over", value: "The API, SMTP (the key is the password) and the MCP server" },
  { term: "Can't", value: "Change domains, templates or webhooks" },
];

export const sandboxSteps = [
  {
    title: "Create a sandbox key",
    body: "In API Keys, create a key and set its type to Sandbox. Name it after where it runs, like Staging or CI.",
  },
  {
    title: "Put it in every .env but production",
    body: "Development, staging and CI get the sandbox key. Production gets a live key. The code stays the same.",
  },
  {
    title: "Send as usual",
    body: "Templates, attachments, tags and scheduled sends all work. Every message lands in your own inbox.",
  },
];

/** "Can it reach a customer by mistake?" */
export const safeguards = [
  {
    title: "Recipients are replaced on Lettr’s side",
    body: "Whatever your code puts in to, cc or bcc, Lettr sends one copy to the key’s creator. A bug in staging can’t change that.",
  },
  {
    title: "It can’t change your account",
    body: "A sandbox key sends and reads. Creating or deleting domains, templates or webhooks returns 403 sandbox_restricted.",
  },
  {
    title: "Each key sees its own mail",
    body: "When several developers have sandbox keys, each one lists only the emails and events sent to its owner.",
  },
];

/** "Where do I see what was sent?" */
export const whereToLook = [
  {
    title: "Your inbox",
    body: "Every sandbox email arrives as a customer would see it, from your From address on dev.uselettr.com.",
  },
  {
    title: "The Events page",
    body: "Turn on the Sandbox switch to see sandbox traffic and open any email’s timeline. Sandbox sends don’t fire webhooks.",
  },
  {
    title: "The inbound sandbox",
    body: "To check mail as it’s received, send it to your team’s sandbox address and read it in the dashboard. No MX records needed.",
  },
];

/** "Which tool for which test?" Honest about what other tools do better. */
export const testMatrix = [
  {
    when: "Unit tests",
    use: "Your framework’s fake, like Mail::fake()",
    why: "Nothing leaves the test run.",
  },
  {
    when: "Local catch-all",
    use: "Mailpit or a similar tool",
    why: "Catches mail on your own machine.",
  },
  {
    when: "Staging and CI, against the real API",
    use: "A Lettr sandbox key",
    why: "Real requests, real rendering, delivered only to you.",
  },
  {
    when: "A real send to Gmail and Outlook",
    use: "Lettr test emails",
    why: "Sent from your verified domain to the addresses you pick, kept out of analytics.",
  },
];

export const sandboxLimits = [
  {
    title: "It isn’t a deliverability test",
    body: "Sandbox mail goes out from a shared test domain, so where it lands says nothing about your own domain. Use test emails for that.",
  },
  {
    title: "No webhooks",
    body: "Sandbox sends run apart from live traffic and don’t trigger your webhooks. Use the Events page to check them.",
  },
  {
    title: "2,000 requests a day",
    body: "Enough for test runs, not for load tests. Going over returns 429 with a Retry-After header.",
  },
];

export const sandboxReads = [
  { href: "/laravel/", title: "Lettr for Laravel", body: "Sandbox keys in your staging .env." },
  { href: "/email-api/", title: "Email API", body: "Send transactional email from your code." },
  {
    href: "/compare/resend/",
    title: "Lettr vs Resend",
    body: "How the two compare, testing included.",
  },
  {
    href: sandboxDocsHref,
    title: "Sandbox keys in the docs",
    body: "Endpoints, headers and limits.",
    external: true,
  },
  {
    href: testEmailsHref,
    title: "Test emails in the docs",
    body: "Real sends to check rendering.",
    external: true,
  },
  {
    href: "/glossary/sandbox-mode/",
    title: "What is sandbox mode?",
    body: "How test modes differ between providers.",
  },
];

export const sandboxFaqs: Faq[] = [
  {
    question: "Can a sandbox key send to a customer by mistake?",
    answer:
      "No. Lettr replaces the recipients on its side, whatever your code passes in to, cc or bcc. Every email goes to the person who created the key.",
  },
  {
    question: "Do sandbox emails cost anything?",
    answer: "No. Sandbox sends are free and don't count toward your monthly quota or daily limit.",
  },
  {
    question: "Do I need to verify a domain first?",
    answer:
      "No. Lettr rewrites the From domain to dev.uselettr.com, which is ready to use, so you can send from a brand-new account.",
    links: [{ label: "Sandbox keys", href: sandboxDocsHref }],
  },
  {
    question: "Can I use a sandbox key over SMTP?",
    answer:
      "Yes. Use the sandbox key as the SMTP password. SMTP mail goes through the same pipeline, so it's redirected to you too.",
  },
  {
    question: "Do webhooks fire for sandbox sends?",
    answer:
      "No. Sandbox sends don't trigger your webhooks. Turn on the Sandbox switch on the Events page to see them.",
  },
  {
    question: "Does it replace Mailpit or Mail::fake()?",
    answer:
      "No, it does a different job. Fakes and local catch-alls keep mail on your machine. A sandbox key runs your real API calls against Lettr and delivers the result to you.",
  },
];
