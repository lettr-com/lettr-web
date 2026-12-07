import type { SwitcherTab } from "$lib/home/codeSamples";

/*
 * Facts for /platform/templates/ (redesign, Dec 2026). Message from the page matrix: "Developers wire it
 * once; your team edits every template". Checked on 7 Dec 2026 against docs.lettr.com:
 * learn/templates/topol-editor (Topol editor, 1-8 column structures, 10 block types, desktop/mobile
 * preview, test sends, autosave), template-language (merge tag syntax, defaults, if/each, triple braces,
 * URL tip), versions (save, publish, schedule, template_version, API publishes at once), saved-blocks
 * (synced sections), editor-settings (custom colours and fonts), premade-templates, projects (purpose:
 * transactional or campaign, copy across), multilingual-campaigns/template-languages, ai-assistant
 * content-creation (Adamko), learn/templates/introduction (MCP template tools), quickstart/smtp (no
 * templates over SMTP). Dropped from the old page: "AI copywriting", "brand kit", a SaaS template
 * library and "best-in-class" (none confirmed, or a claim the positioning rules forbid).
 */

export interface Faq {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}

const docs = "https://docs.lettr.com";
export const templatesDocsHref = `${docs}/learn/templates/introduction`;
export const templateLanguageHref = `${docs}/learn/templates/template-language`;
export const versionsHref = `${docs}/learn/templates/versions`;

/** "Developers wire it once." The send examples, from the homepage samples (codeSamples.ts). */
export const templateSendTabs: SwitcherTab[] = [
  {
    id: "curl",
    label: "cURL",
    lang: "bash",
    code: `curl -X POST https://app.lettr.com/api/emails \\
  -H "Authorization: Bearer $LETTR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "from": "hello@yourdomain.com",
    "to": ["clara@example.com"],
    "template_slug": "welcome",
    "substitution_data": { "first_name": "Clara" }
  }'`,
  },
  {
    id: "node",
    label: "Node.js",
    lang: "typescript",
    code: `import { Lettr } from "lettr";

const client = new Lettr(process.env.LETTR_API_KEY!);

await client.emails.send({
  from: "billing@yourapp.com",
  to: ["ana@example.com"],
  template_slug: "receipt",
  substitution_data: { plan: "Pro", amount: "$49" },
});`,
  },
];

export const templateFacts: { term: string; value: string }[] = [
  { term: "Editor", value: "Topol's drag-and-drop editor, 10 block types" },
  { term: "Sent by", value: "Template slug, with your data as merge tags" },
  { term: "Merge tags", value: "Defaults, conditions and loops" },
  { term: "Versions", value: "Every manual save kept; publish one, now or scheduled" },
  { term: "Shared blocks", value: "Synced sections update every template" },
  { term: "Languages", value: "Several per template, with AI translation" },
  { term: "Start from", value: "Premade templates or your own HTML" },
  { term: "Works with", value: "REST API, SDKs and MCP; not SMTP" },
];

export const editorFeatures = [
  {
    title: "Drag-and-drop layout",
    body: "Rows of 1 to 8 columns, with text, image, GIF, button, spacer, divider, social, video, HTML and product blocks.",
  },
  {
    title: "Desktop and mobile preview",
    body: "Switch views in the toolbar before anything goes out.",
  },
  { title: "Test sends", body: "Send the template to yourself, unsaved changes included." },
  {
    title: "Synced sections",
    body: "Change a header or footer once and every template that uses it follows.",
  },
  {
    title: "Your colours and fonts",
    body: "A shared colour palette and custom web fonts in every editor on the team.",
  },
  {
    title: "Premade templates",
    body: "Start from the gallery, filtered by style and category, and make it your own.",
  },
];

/** Template language, as docs.lettr.com writes it. */
export const mergeTags = [
  {
    syntax: "{{first_name}}",
    body: "Fills in a value from your data. A missing value comes out empty.",
  },
  { syntax: "{{ first_name or 'there' }}", body: "Uses a default when the value is missing." },
  {
    syntax: "{{if trial}} … {{else}} … {{end}}",
    body: "Shows a block only when a condition holds.",
  },
  {
    syntax: "{{each items}} … {{end}}",
    body: "Repeats a block for every item in a list, like the lines of an order.",
  },
  { syntax: "{{{ html }}}", body: "Inserts HTML as it is, without escaping it." },
];

export const versionSteps = [
  {
    title: "Save a version",
    body: "Every manual save is kept as its own version, so nothing your team tried is lost.",
  },
  {
    title: "Publish one",
    body: "Pick the version that goes live, now or at a time you schedule. One is live at a time.",
  },
  {
    title: "Your code sends it",
    body: "A send by slug uses the live version. Add template_version to pin an exact one.",
  },
];

export const whereCards = [
  {
    title: "REST API and SDKs",
    status: "Yes",
    body: "Send by template_slug with substitution_data, from cURL or any official SDK.",
  },
  {
    title: "MCP",
    status: "Yes",
    body: "Claude or Cursor can create, update and send templates through the Lettr MCP server.",
  },
  {
    title: "SMTP",
    status: "No",
    body: "SMTP sends a finished message, so editor templates need the API.",
  },
];

export const templateReads = [
  { href: "/email-api/", title: "Email API", body: "Send transactional email from your code." },
  {
    href: "/email-marketing/",
    title: "Email marketing",
    body: "Campaigns your team writes and sends.",
  },
  {
    href: "/platform/multilingual-campaigns/",
    title: "Multilingual campaigns",
    body: "One campaign, in each contact's language.",
  },
  { href: "/platform/mcp/", title: "MCP server", body: "Lettr inside Claude and Cursor." },
  {
    href: templateLanguageHref,
    title: "Template language in the docs",
    body: "Every tag, operator and macro.",
    external: true,
  },
  {
    href: versionsHref,
    title: "Versions in the docs",
    body: "Saving, publishing and scheduling.",
    external: true,
  },
];

export const templateFaqs: Faq[] = [
  {
    question: "Can my team edit templates without a developer?",
    answer:
      "Yes. Templates are built in Topol's drag-and-drop editor inside Lettr. Your code sends them by slug, so changing copy, images or layout and publishing a new version needs no deploy.",
  },
  {
    question: "How does my code send a template?",
    answer:
      "Call POST https://app.lettr.com/api/emails with template_slug and substitution_data, or do the same through an official SDK. Lettr fills the merge tags and sends the live version.",
    links: [{ label: "Templates in the docs", href: templatesDocsHref }],
  },
  {
    question: "Which merge tag syntax does Lettr use?",
    answer:
      "Double braces, like {{first_name}}. Names are case-sensitive. You can set a default with {{ first_name or 'there' }}, show blocks with {{if}} and {{else}}, repeat them with {{each}}, and insert raw HTML with triple braces.",
    links: [{ label: "Template language", href: templateLanguageHref }],
  },
  {
    question: "Can I roll back a template?",
    answer:
      "Yes. Every manual save is a version. Publish an older one and sends by slug use it right away, or pin a version in the API call with template_version.",
    links: [{ label: "Versions", href: versionsHref }],
  },
  {
    question: "Can I bring my own HTML?",
    answer:
      "Yes. Create a custom HTML template for markup you already have, or drop an HTML block into a drag-and-drop template.",
  },
  {
    question: "Do templates work over SMTP?",
    answer:
      "No. SMTP sends a message that is already built. To send editor templates with merge tags, use the REST API or an SDK.",
  },
  {
    question: "Can one template serve transactional email and campaigns?",
    answer:
      "Each template is one or the other, set when you create it. When you need both, copy it to the other side; the copy gets its own slug.",
  },
];
