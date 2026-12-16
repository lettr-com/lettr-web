import type { SwitcherTab } from "$lib/home/codeSamples";

/*
 * Content for /smtp-relay/ (redesign, Dec 2026), with the growth session's SEO and AI search
 * input (1 Dec: ranked questions, GSC and Bing phrasings, claims to avoid). Facts checked against
 * docs.lettr.com/quickstart/smtp/introduction on 2026-12-01: host smtp.lettr.com; 465 and 2465
 * (implicit TLS), 587 and 2587 (STARTTLS), port 25 left out on growth's advice; username
 * "lettr", password the API key (lttr_…); the From: header must be on a verified domain;
 * sandbox keys work over SMTP; X-Lettr-Track-Opens / X-Lettr-Track-Clicks headers; 50
 * recipients and 50 MB per message; 5 failed logins in 5 minutes block the IP for 15 minutes;
 * BCC isn't private over SMTP; editor templates need the API (smtp-vs-api); no idempotency
 * key over SMTP. The WordPress plugin sends through the API.
 */

const host = "smtp.lettr.com";

/** On the dark code card. Placeholders only; every sample sets a From address. */
export const smtpTabs: SwitcherTab[] = [
  {
    id: "settings",
    label: "Settings",
    lang: "bash",
    code: `SMTP_HOST=${host}
SMTP_PORT=587                   # STARTTLS, or 465 for implicit TLS
SMTP_USERNAME=lettr             # the same for every account
SMTP_PASSWORD=lttr_your_api_key # your Lettr API key

# Test the connection from your terminal
swaks --server ${host}:587 --tls \\
  --auth-user lettr --auth-password lttr_your_api_key \\
  --from hello@yourdomain.com --to you@example.com`,
  },
  {
    id: "laravel",
    label: "Laravel",
    lang: "bash",
    code: `MAIL_MAILER=smtp
MAIL_HOST=${host}
MAIL_PORT=587
MAIL_ENCRYPTION=tls
MAIL_USERNAME=lettr
MAIL_PASSWORD=lttr_your_api_key
MAIL_FROM_ADDRESS=hello@yourdomain.com
MAIL_FROM_NAME="\${APP_NAME}"`,
  },
  {
    id: "rails",
    label: "Rails",
    lang: "ruby",
    code: `# config/environments/production.rb
config.action_mailer.delivery_method = :smtp
config.action_mailer.smtp_settings = {
  address:              '${host}',
  port:                 587,
  user_name:            'lettr',
  password:             ENV['LETTR_API_KEY'],
  authentication:       :plain,
  enable_starttls_auto: true
}`,
  },
  {
    id: "node",
    label: "Node.js",
    lang: "typescript",
    code: `import nodemailer from 'nodemailer';

const transport = nodemailer.createTransport({
    host: '${host}',
    port: 587,
    auth: { user: 'lettr', pass: process.env.LETTR_API_KEY },
});

await transport.sendMail({
    from: 'hello@yourdomain.com',
    to: 'alex@example.com',
    subject: 'Your login code',
    text: 'Your code is 482913',
});`,
  },
  {
    id: "python",
    label: "Python",
    lang: "python",
    code: `import os, smtplib
from email.message import EmailMessage

msg = EmailMessage()
msg["From"] = "hello@yourdomain.com"
msg["To"] = "alex@example.com"
msg["Subject"] = "Your login code"
msg.set_content("Your code is 482913")

with smtplib.SMTP("${host}", 587) as smtp:
    smtp.starttls()
    smtp.login("lettr", os.environ["LETTR_API_KEY"])
    smtp.send_message(msg)`,
  },
  {
    id: "php",
    label: "PHPMailer",
    lang: "php",
    code: `$mail = new PHPMailer(true);
$mail->isSMTP();
$mail->Host       = '${host}';
$mail->Port       = 587;
$mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
$mail->SMTPAuth   = true;
$mail->Username   = 'lettr';
$mail->Password   = getenv('LETTR_API_KEY');

$mail->setFrom('hello@yourdomain.com');
$mail->addAddress('alex@example.com');
$mail->Subject = 'Your login code';
$mail->Body    = 'Your code is 482913';
$mail->send();`,
  },
];

export const smtpFacts: { term: string; value: string; code?: boolean }[] = [
  { term: "Host", value: host, code: true },
  { term: "Ports", value: "465 (TLS) or 587 (STARTTLS), with 2465 and 2587 as alternates" },
  { term: "Username", value: "lettr", code: true },
  { term: "Password", value: "Your API key (lttr_…)" },
  { term: "Per message", value: "Up to 50 recipients and 50 MB" },
  { term: "Tracking", value: "Opens and clicks on, per-message headers to turn off" },
  { term: "Free tier", value: "3,000 emails a month, no card" },
  { term: "Data", value: "Hosted in the EU, sent from the EU" },
];

/** How a message travels through the relay. */
export const relayHops = [
  {
    title: "Your app connects",
    body: "It logs in to smtp.lettr.com with your API key and hands over the message.",
  },
  {
    title: "Lettr accepts it",
    body: "A 250 reply means Lettr has it. The From domain is checked and the message is queued.",
  },
  {
    title: "Delivery comes back",
    body: "Deliveries, bounces and complaints land in your logs and webhooks. Soft bounces retry.",
  },
];

export const smtpApps = [
  {
    title: "Laravel",
    body: "The built-in mailer with a few .env values, no package needed.",
    href: "/integrations/laravel/",
  },
  {
    title: "Rails and Ruby",
    body: "Action Mailer's SMTP settings. There's no Ruby SDK, so SMTP is the way in.",
  },
  {
    title: "Supabase Auth",
    body: "Confirmation, reset and magic link emails through custom SMTP.",
    href: "/integrations/supabase/",
  },
  {
    title: "PHPMailer and Nodemailer",
    body: "Plain PHP or Node apps, custom CMSs and legacy codebases.",
    href: "https://docs.lettr.com/quickstart/smtp/phpmailer",
  },
  {
    title: "Django, n8n and more",
    body: "Anything with an SMTP settings screen: host, port, user, password.",
  },
  {
    title: "WordPress",
    body: "Use the Lettr plugin instead. It sends through the API, so there are no ports to set.",
    href: "/integrations/wordpress/",
  },
];

/** "What should you know before switching?": the honest details, straight from the docs. */
export const smtpGotchas = [
  {
    title: "No editor templates",
    body: "SMTP sends finished messages, so templates from the editor need the API.",
  },
  {
    title: "From must be verified",
    body: "The From: header has to use a domain verified in Lettr. A sandbox key skips this while you test.",
  },
  {
    title: "BCC isn't private",
    body: "SMTP passes BCC in the envelope, so it arrives as To. Send one message per person, or use the API.",
  },
  {
    title: "Five wrong passwords",
    body: "Five failed logins in five minutes block your IP for 15 minutes, on every port.",
  },
];

export const smtpOrApi = {
  smtp: [
    "Apps, plugins and tools you can't change",
    "Moving from another SMTP provider by swapping credentials",
    "Framework mailers that expect SMTP settings, like Rails",
  ],
  api: [
    "New code you control, including serverless functions",
    "Templates from the editor, sent by ID with merge tags",
    "Idempotency keys and a request ID for every send",
    "Private BCC and batch sends",
  ],
};

/**
 * Ranked by the growth session's evidence; several questions use GSC and Bing phrasings word for
 * word. Also the page's FAQPage JSON-LD.
 */
export const smtpFaqs: {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}[] = [
  {
    question: "What are Lettr's SMTP settings?",
    answer:
      "Host smtp.lettr.com, port 465 with implicit TLS or 587 with STARTTLS, username lettr, and your Lettr API key (it starts with lttr_) as the password. Always use TLS, since the key is the password. The From address must be on a domain you verified in Lettr.",
    links: [
      {
        label: "SMTP setup in the docs",
        href: "https://docs.lettr.com/quickstart/smtp/introduction",
      },
    ],
  },
  {
    question: "What's the difference between using SMTP and a REST-based email API?",
    answer:
      "SMTP sends a finished message through four settings, so it suits software you can't change and moving from another provider. The REST API takes JSON from your code, so it adds editor templates with merge tags, idempotency keys, private BCC and batch sends, and suits serverless functions. Lettr does both on one account, quota and set of logs.",
    links: [
      { label: "Email API", href: "/email-api/" },
      { label: "SMTP vs REST API", href: "/blog/smtp-vs-rest-api-how-to-choose/" },
    ],
  },
  {
    question: "Can I use Lettr templates over SMTP?",
    answer:
      "No. SMTP sends a message that is already built, so Lettr can't render an editor template into it. To send templates by ID with merge tags, use the REST API or an SDK.",
  },
  {
    question: "Do SMTP emails get the same tracking, logs and webhooks?",
    answer:
      "Yes, they go through the same pipeline as API sends: the same logs, the 22 webhook event types, and automatic suppression of bounces and complaints. Opens and clicks are tracked by default; add X-Lettr-Track-Opens: false or X-Lettr-Track-Clicks: false to a message to turn either off. You can set up to 10 custom headers per email.",
    links: [{ label: "Tracking headers", href: "https://docs.lettr.com/learn/sending/tracking" }],
  },
  {
    question: "How can you confirm the relay delivered a message instead of merely accepting it?",
    answer:
      "A 250 reply only means Lettr accepted the message. Delivery, bounce and complaint events then appear in the logs and as webhooks, so you see whether the recipient's server took it. Soft bounces are retried automatically.",
    links: [{ label: "Webhook events", href: "https://docs.lettr.com/learn/webhooks/event-types" }],
  },
  {
    question: "Can I test the relay before verifying a domain?",
    answer:
      "Yes. Use a sandbox API key as the SMTP password. Every message goes to your own inbox from a pre-verified sandbox domain, so you can check your settings before any DNS work.",
    links: [{ label: "Sandbox keys", href: "https://docs.lettr.com/learn/api-keys/sandbox" }],
  },
  {
    question: "Which port should I use?",
    answer:
      "465 with implicit TLS or 587 with STARTTLS. If a firewall blocks those, 2465 (TLS) and 2587 (STARTTLS) usually get through.",
  },
  {
    question: "Does it work with Laravel, Rails or Supabase?",
    answer:
      "Yes. Laravel's mailer, Rails' Action Mailer, Supabase Auth custom SMTP, Django, PHPMailer, Nodemailer and n8n all take the four settings. There's no Ruby SDK, so SMTP is the way to send from Rails. For WordPress, use the Lettr plugin, which sends through the API.",
    links: [
      { label: "Laravel", href: "/integrations/laravel/" },
      { label: "Supabase", href: "/integrations/supabase/" },
      { label: "WordPress", href: "/integrations/wordpress/" },
    ],
  },
  {
    question: "Is the SMTP relay free?",
    answer:
      "It uses the same free tier and API key as the API: 3,000 emails a month, up to 100 a day, with no credit card.",
    links: [
      { label: "Free email API", href: "/free-email-api/" },
      { label: "Compare plans", href: "/pricing/" },
    ],
  },
  {
    question: "How do I avoid duplicate sends over SMTP?",
    answer:
      "SMTP has no idempotency key, so deduplicate in your app before you submit a message. If you need guaranteed one-time sends, use the API's Idempotency-Key header.",
    links: [{ label: "Idempotency", href: "https://docs.lettr.com/learn/sending/idempotency" }],
  },
  {
    question: "How stable is Lettr's SMTP performance?",
    answer:
      "Soft bounces are retried automatically, bounces and complaints are suppressed before they hurt your sending, and live status is public on uptime.lettr.com.",
    links: [{ label: "Status page", href: "https://uptime.lettr.com" }],
  },
  {
    question: "Does BCC work over SMTP?",
    answer:
      "Not privately. SMTP passes BCC recipients in the envelope, so the relay delivers them as regular recipients. Send one message per person, or use the API, which handles BCC correctly.",
  },
  {
    question: "What is an SMTP relay?",
    answer:
      "A mail server that takes email from your app over SMTP and delivers it for you. You give your app a host, port, username and password instead of running your own mail server.",
    links: [{ label: "What is an SMTP relay?", href: "/blog/smtp-relay/" }],
  },
  {
    question: "Where is my data stored?",
    answer:
      "Lettr is hosted in the EU and sends from the EU. Lettr processes personal data under the GDPR, with a data processing agreement in the Terms.",
    links: [{ label: "Security and GDPR", href: "/security/" }],
  },
];
