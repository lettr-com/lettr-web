/*
 * Facts for /platform/multilingual-campaigns/ (redesign, Dec 2026). Checked on 16 Dec 2026 against
 * docs.lettr.com/learn/multilingual-campaigns (introduction, template-languages, template-translation,
 * how-template-languages-work, contact-language, campaign-setup, sending-and-results).
 * Changed from the old page: the editor control is "Create mutation" (not "Multilingual"), the hosted
 * preference and unsubscribe pages exist in 18 languages (the footer in 19: the pages lack Finnish), and AI
 * translation in the editor is new. Limits kept honest: engagement metrics are not split by language, and
 * API sends always use the primary language.
 */

export interface Faq {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}

const docs = "https://docs.lettr.com/learn/multilingual-campaigns";
export const mlcDocsHref = `${docs}/introduction`;
export const mlcTemplateHref = `${docs}/template-languages`;
export const mlcTranslationHref = `${docs}/template-translation`;
export const mlcContactHref = `${docs}/contact-language`;
export const mlcSetupHref = `${docs}/campaign-setup`;
export const mlcResultsHref = `${docs}/sending-and-results`;

export const mlcFacts: { term: string; value: string }[] = [
  {
    term: "Turn it on",
    value:
      "Nothing to switch on: a campaign whose template has more than one language is multilingual",
  },
  {
    term: "Languages",
    value:
      "Picked from the editor's list, one version per language (en, de, fr). No regional variants",
  },
  { term: "Per language", value: "Content, subject, from name, from email and reply-to" },
  { term: "No match", value: "The contact gets the primary language. Nobody is skipped" },
  {
    term: "Translation",
    value:
      "By hand, or with AI in the editor: one block, one language or all at once. Review each language before sending",
  },
  {
    term: "Translated for you",
    value: "Unsubscribe footer in 19 languages, preference page in 18",
  },
];

/** "How do I set it up?" Three steps, as the docs' quick start orders them. */
export const mlcSteps = [
  {
    title: "Add languages to the template",
    body: "In the editor, click Create mutation (the editor’s name for a language version). Add the language the template is written in first, then each translation. Every version shares one layout.",
  },
  {
    title: "Mark where the language lives",
    body: "Tick Use as communication language on one contact property. A property named language, lang or locale works without it.",
  },
  {
    title: "Send the campaign once",
    body: "Link the template in Compose and the languages show up. There is no setting to turn on.",
  },
];

/** The three matching rules, strictest first (contact-language, "How values are matched"). */
export const matchRules = [
  { title: "Same tag", body: "Ignores case, spaces, and _ versus -, so DE matches de." },
  { title: "Same base language", body: "Drops the region, so de-AT and de_CH match de." },
  {
    title: "Same language by name",
    body: "Knows names and spellings such as German, Deutsch or français.",
  },
];

/** "What gets translated?" In the order a recipient meets them. */
export const recipientParts = [
  {
    title: "The email",
    body: "The template's version in their language, with their own merge tag values.",
  },
  {
    title: "Subject and sender",
    body: "The language's own subject, from name, from email and reply-to where you set them. The primary values where you didn't.",
  },
  {
    title: "Unsubscribe footer",
    body: "Added automatically in 19 languages. Any other language gets the English footer.",
  },
  { title: "View in browser", body: "Opens the same language version the recipient was sent." },
  {
    title: "Preference page",
    body: "The unsubscribe and preference pages open in their language, in 18 languages. Otherwise in your team's default language.",
  },
  {
    title: "Activity feed",
    body: "Recipients of a secondary language get a badge such as DE, showing what they actually received.",
  },
];

/** "What should I know before relying on it?" The limits the docs state. */
export const mlcLimits = [
  {
    title: "Untranslated text shows the primary language",
    body: "A block nobody translated isn't empty, and nothing marks it. Send a test in each language before the real send.",
  },
  {
    title: "Results are for the whole campaign",
    body: "The panel shows how many people got each language. Opens, clicks and bounces aren't split by language.",
  },
  {
    title: "Only campaigns pick a language",
    body: "An email sent through the API with a multilingual template uses the primary language. For transactional email, keep one template per language.",
  },
];

export const mlcReads = [
  {
    href: "/email-marketing/",
    title: "Email marketing",
    body: "Campaigns, audiences and segments.",
  },
  { href: "/platform/templates/", title: "Visual editor", body: "Where languages are added." },
  {
    href: "/blog/introducing-multilingual-campaigns/",
    title: "Introducing multilingual campaigns",
    body: "The launch post, with the reasoning.",
  },
  {
    href: mlcContactHref,
    title: "Contact language in the docs",
    body: "Property names, matching and every accepted spelling.",
    external: true,
  },
  {
    href: mlcTranslationHref,
    title: "Template translation in the docs",
    body: "AI translation by block, language or all at once.",
    external: true,
  },
  {
    href: "https://docs.lettr.com/knowledge-base/use-cases/multilingual-newsletter",
    title: "A worked example",
    body: "One newsletter in German, French and English.",
    external: true,
  },
];

export const mlcFaqs: Faq[] = [
  {
    question: "Do I need a separate campaign or segment for each language?",
    answer:
      "No. One template holds every language and one campaign goes to one audience. Each contact gets the version that matches their language property, and there is one report.",
  },
  {
    question: "What happens to contacts with no language, or one I don't have?",
    answer:
      "They get the template's primary language, so nobody is skipped. Before you send, the review panel counts contacts with no value and lists the values that matched nothing.",
    links: [{ label: "Contact language", href: mlcContactHref }],
  },
  {
    question: "Which language values does Lettr understand?",
    answer:
      "Language codes in any case, with or without a region, so de, DE, de-AT and de_CH all reach German. For 19 languages it also knows names and spellings such as german, Deutsch or français.",
    links: [{ label: "Accepted spellings", href: mlcContactHref }],
  },
  {
    question: "Can AI translate the template?",
    answer:
      "Yes, in the editor: one block, one language, or every language at once. It changes the words and keeps styling, merge tags and tone. Review each language before sending.",
    links: [{ label: "Template translation", href: mlcTranslationHref }],
  },
  {
    question: "If I edit the template after scheduling, what gets sent?",
    answer:
      "What was there when you scheduled. Lettr saves a copy of the template in every language the moment a campaign is scheduled or started. Unschedule it to pick up your edits.",
    links: [{ label: "Sending and results", href: mlcResultsHref }],
  },
  {
    question: "Can I send transactional emails in several languages?",
    answer:
      "Not by language property. An API send with a multilingual template always uses the primary language. Keep one template per language and choose it in your code.",
  },
];
