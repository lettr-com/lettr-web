import type { SwitcherTab } from "$lib/home/codeSamples";

/*
 * Content for /smtp-relay/ (redesign, Dec 2026). Facts checked against
 * docs.lettr.com/quickstart/smtp/introduction on 2026-12-01: host smtp.lettr.com; ports 465
 * and 2465 (implicit TLS), 587, 2587 and 25 (STARTTLS); username "lettr", password the API key
 * (lttr_…); the From: header must be on a verified domain; sandbox keys work over SMTP;
 * X-Lettr-Track-Opens / X-Lettr-Track-Clicks headers; 50 recipients and 50 MB per message;
 * 5 failed logins in 5 minutes block the IP for 15 minutes; BCC isn't private over SMTP;
 * guides for Laravel, PHPMailer and Supabase. The WordPress plugin sends through the API.
 */

const host = "smtp.lettr.com";

/** "Four settings.", on the dark code card. Placeholders only; every sample sets a From header. */
export const smtpTabs: SwitcherTab[] = [
  {
    id: "settings",
    label: "Settings",
    lang: "bash",
    code: `SMTP_HOST=${host}
SMTP_PORT=587                   # STARTTLS, or 465 for implicit TLS
SMTP_USERNAME=lettr             # the same for every account
SMTP_PASSWORD=lttr_your_api_key # your Lettr API key`,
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
MAIL_FROM_ADDRESS=hello@yourdomain.com`,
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
  { term: "Ports", value: "587 or 25 (STARTTLS), 465 (TLS), 2587 and 2465 as alternates" },
  { term: "Username", value: "lettr", code: true },
  { term: "Password", value: "Your API key (lttr_…)" },
  { term: "Per message", value: "Up to 50 recipients and 50 MB" },
  { term: "Tracking", value: "Opens and clicks on, per-message headers to turn off" },
  { term: "Free tier", value: "3,000 emails a month, no card" },
  { term: "Data", value: "Account data stored in the EU" },
];

/** How a message travels, for "What is an SMTP relay?". */
export const relayHops = [
  {
    title: "Your app connects",
    body: "It logs in to smtp.lettr.com with your API key and hands over the message.",
  },
  {
    title: "Lettr checks and sends",
    body: "The From domain is verified, the message is signed with DKIM and queued for delivery.",
  },
  {
    title: "Every event comes back",
    body: "Deliveries, bounces, opens and clicks land in your logs and webhooks.",
  },
];

export const smtpApps = [
  {
    title: "Laravel",
    body: "The built-in mailer with five .env values, no package needed.",
    href: "/integrations/laravel/",
  },
  {
    title: "Supabase Auth",
    body: "Confirmation, reset and magic link emails through Lettr.",
    href: "/integrations/supabase/",
  },
  {
    title: "WordPress",
    body: "The Lettr plugin (it uses the API), or any SMTP plugin.",
    href: "/integrations/wordpress/",
  },
  {
    title: "PHPMailer",
    body: "Plain PHP apps, custom CMSs and legacy codebases.",
    href: "https://docs.lettr.com/quickstart/smtp/phpmailer",
  },
  { title: "Django, Rails and others", body: "Any framework mailer that takes SMTP settings." },
  {
    title: "CRMs and tools",
    body: "Anything with an SMTP settings screen: host, port, user, password.",
  },
];

/** "What should you know before switching?": the honest details, straight from the docs. */
export const smtpGotchas = [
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
  {
    title: "Big messages are fine",
    body: "Up to 50 MB with attachments, 50 recipients, and UTF-8 or older charsets.",
  },
];

export const smtpOrApi = {
  smtp: [
    "Apps, plugins and tools you can't change",
    "Moving from another SMTP provider by swapping credentials",
    "Framework mailers that expect SMTP settings",
  ],
  api: [
    "New code you control",
    "Templates from the editor, sent by ID",
    "A request ID back for every send, and idempotency keys",
    "Private BCC and batch sends",
  ],
};

/** Ranked by what people and AI agents ask about an SMTP relay; also the FAQPage JSON-LD. */
export const smtpFaqs: {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}[] = [
  {
    question: "What is an SMTP relay?",
    answer:
      "A mail server that accepts email from your app over SMTP and delivers it for you. Instead of running your own server, you give your app a host, port, username and password, and the relay handles authentication, queueing, delivery and bounces.",
  },
  {
    question: "What are Lettr's SMTP settings?",
    answer:
      "Host smtp.lettr.com, port 587 with STARTTLS or 465 with implicit TLS, username lettr, and your Lettr API key (it starts with lttr_) as the password. The From address must be on a domain you verified in Lettr.",
    links: [
      {
        label: "SMTP setup in the docs",
        href: "https://docs.lettr.com/quickstart/smtp/introduction",
      },
    ],
  },
  {
    question: "Which port should I use?",
    answer:
      "587 with STARTTLS works almost everywhere. Use 465 if your client prefers implicit TLS. If a firewall blocks those, 2587 (STARTTLS) and 2465 (TLS) usually get through. Port 25 with STARTTLS works too.",
  },
  {
    question: "Is there a free SMTP relay tier?",
    answer:
      "Yes. 3,000 emails a month (up to 100 a day) are free, with no credit card. Paid plans start at $15 a month for 50,000 emails, and SMTP and API sends count toward the same quota.",
    links: [{ label: "Compare plans", href: "/pricing/" }],
  },
  {
    question: "Can I test the relay before verifying a domain?",
    answer:
      "Yes. Use a sandbox API key as the password. Every message goes to your own inbox from a pre-verified sandbox domain, so you can check your settings before any DNS work.",
    links: [{ label: "Sandbox keys", href: "https://docs.lettr.com/learn/api-keys/sandbox" }],
  },
  {
    question: "Can I use it with Supabase, Laravel or WordPress?",
    answer:
      "Yes. Supabase Auth and Laravel's built-in mailer take the four SMTP settings directly, and the docs have a guide for each. For WordPress, the Lettr plugin sends through the API, or any SMTP plugin works with the same settings.",
    links: [
      { label: "Supabase", href: "/integrations/supabase/" },
      { label: "Laravel", href: "/integrations/laravel/" },
      { label: "WordPress", href: "/integrations/wordpress/" },
    ],
  },
  {
    question: "Should I use SMTP or the REST API?",
    answer:
      "Use SMTP for software you can't change and for moving from another provider without code changes. Use the API for new code: you get editor templates sent by ID, a request ID back, idempotency keys, private BCC and batch sends. Both run on the same account, logs and quota.",
    links: [
      { label: "Email API", href: "/email-api/" },
      { label: "SMTP vs REST API", href: "/blog/smtp-vs-rest-api-how-to-choose/" },
    ],
  },
  {
    question: "Do SMTP sends show up in the logs and webhooks?",
    answer:
      "Yes. Messages sent over SMTP get the same logs, webhook events and bounce and complaint suppression as API sends.",
  },
  {
    question: "Does BCC work over SMTP?",
    answer:
      "Not privately. SMTP passes BCC recipients in the envelope, so the relay can't tell them apart and delivers them as regular recipients. Send one message per person, or use the API, which handles BCC correctly.",
  },
  {
    question: "What are the message size and recipient limits?",
    answer:
      "Up to 50 recipients per message (To, Cc and Bcc together) and 50 MB per message, attachments included. Five failed logins in five minutes block your IP for 15 minutes.",
  },
  {
    question: "Can I turn off open and click tracking?",
    answer:
      "Yes, per message. Tracking is on by default; add X-Lettr-Track-Opens: false or X-Lettr-Track-Clicks: false as headers to turn either off.",
    links: [{ label: "Tracking headers", href: "https://docs.lettr.com/learn/sending/tracking" }],
  },
  {
    question: "How do I switch from another SMTP provider?",
    answer:
      "Verify your sending domain in Lettr, then replace the host, port, username and password in your app with Lettr's. Nothing else in your code changes.",
  },
  {
    question: "Where is my data stored?",
    answer: "Account data is stored in the EU, and Lettr is GDPR compliant.",
  },
];
