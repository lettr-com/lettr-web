import type { SwitcherTab } from "$lib/home/codeSamples";

/*
 * Content for /inbound-email-api/ (redesign, Dec 2026). Facts checked against docs.lettr.com
 * (learn/inbound/*) on 2026-12-01: an inbound domain or subdomain with a forwarding URL (required,
 * tested with a POST that must return 2xx) and three MX records of equal priority; every address on
 * the domain is forwarded; an optional auth token in the X-MessageSystems-Webhook-Token header; the
 * payload is a JSON array of events with sender, recipients, subject, text and HTML, headers and the
 * raw MIME message (email_rfc822), with no separate attachments field; Lettr doesn't store inbound
 * mail or attachments, doesn't filter spam, and may deliver the same email more than once; setup is
 * in the dashboard only (no API), with one-click DNS on Cloudflare; the inbound sandbox inbox needs
 * no DNS and keeps mail 60 days but never forwards it; reply tracking uses a variable reply_to
 * address; plans: Pro 1 inbound route, Business 10, Enterprise unlimited (pricing.ts).
 * The MX hostnames name the underlying provider, so the page says "the MX records Lettr shows you".
 */

/** "Your handler.", on the dark code card. Every sample checks the auth token and reads the array. */
export const handlerTabs: SwitcherTab[] = [
  {
    id: "node",
    label: "Node.js",
    lang: "typescript",
    code: `import express from 'express';
import { timingSafeEqual } from 'node:crypto';

const app = express();
const HEADER = 'X-MessageSystems-Webhook-Token';
const token = Buffer.from(process.env.INBOUND_TOKEN!);
const json = express.json({ limit: '50mb' }); // the raw message is big

function fromLettr(req: express.Request) {
    const sent = Buffer.from(req.get(HEADER) ?? '');
    return sent.length === token.length && timingSafeEqual(sent, token);
}

app.post('/webhooks/inbound', json, (req, res) => {
    if (!fromLettr(req)) return res.sendStatus(401);

    for (const event of req.body) {
        const relay = event.msys.relay_message;
        createTicket(relay.msg_from, relay.rcpt_to, relay.content);
    }

    res.sendStatus(200);
});`,
  },
  {
    id: "python",
    label: "Python",
    lang: "python",
    code: `import hmac, os
from flask import Flask, request, abort

app = Flask(__name__)
TOKEN = os.environ["INBOUND_TOKEN"]

@app.post("/webhooks/inbound")
def inbound():
    sent = request.headers.get("X-MessageSystems-Webhook-Token", "")
    if not hmac.compare_digest(sent, TOKEN):
        abort(401)

    for event in request.get_json():
        relay = event["msys"]["relay_message"]
        create_ticket(relay["msg_from"], relay["rcpt_to"], relay["content"])

    return "", 200`,
  },
  {
    id: "php",
    label: "PHP",
    lang: "php",
    code: `// POST /webhooks/inbound
$sent = $_SERVER['HTTP_X_MESSAGESYSTEMS_WEBHOOK_TOKEN'] ?? '';

if (!hash_equals(getenv('INBOUND_TOKEN'), $sent)) {
    http_response_code(401);
    exit;
}

$events = json_decode(file_get_contents('php://input'), true);

foreach ($events as $event) {
    $relay = $event['msys']['relay_message'];
    createTicket($relay['msg_from'], $relay['rcpt_to'], $relay['content']);
}

http_response_code(200);`,
  },
  {
    id: "ruby",
    label: "Ruby",
    lang: "ruby",
    code: `post '/webhooks/inbound' do
  sent = request.env['HTTP_X_MESSAGESYSTEMS_WEBHOOK_TOKEN'].to_s
  halt 401 unless Rack::Utils.secure_compare(sent, ENV['INBOUND_TOKEN'])

  JSON.parse(request.body.read).each do |event|
    relay = event.dig('msys', 'relay_message')
    Ticket.create_from_email!(relay['msg_from'], relay['rcpt_to'],
                              relay['content'])
  end

  status 200
end`,
  },
];

/** "What does the payload look like?": shortened from the docs' parsing reference. */
export const payloadTabs: SwitcherTab[] = [
  {
    id: "payload",
    label: "JSON payload",
    lang: "json",
    code: `[
  {
    "msys": {
      "relay_message": {
        "msg_from": "alex@customer.com",
        "friendly_from": "Alex Kim <alex@customer.com>",
        "rcpt_to": "reply+ticket_8f3k2@mail.yourapp.com",
        "content": {
          "subject": "Re: Your order has shipped",
          "text": "Thanks! Can I change the delivery address?",
          "html": "<p>Thanks! Can I change the delivery address?</p>",
          "to": ["reply+ticket_8f3k2@mail.yourapp.com"],
          "headers": [{ "Message-ID": "<a1b2@customer.com>" }],
          "email_rfc822": "TUlNRS1WZXJzaW9uOiAxLjAN...",
          "email_rfc822_is_base64": true
        }
      }
    }
  }
]`,
  },
];

export const inboundFacts: { term: string; value: string; code?: boolean }[] = [
  { term: "Setup", value: "Three MX records on a domain or subdomain" },
  { term: "Addresses", value: "Every address on the domain, plus addressing included" },
  { term: "Delivery", value: "A JSON POST to your forwarding URL" },
  { term: "Auth", value: "An optional token in X-MessageSystems-Webhook-Token" },
  { term: "Attachments", value: "Inside the raw MIME message" },
  { term: "Spam", value: "Not filtered, so check it in your handler" },
  { term: "Storage", value: "None: the payload is your only copy" },
  { term: "Plans", value: "Pro 1 inbound domain (a route on the pricing page), Business 10" },
  { term: "Test", value: "Sandbox inbox, no DNS needed" },
];

export const inboundSteps = [
  {
    title: "Build an endpoint",
    body: "A URL in your app that accepts a POST and answers 2xx. Lettr tests it before saving.",
  },
  {
    title: "Add an inbound domain",
    body: "In the dashboard, with your forwarding URL and an auth token. A subdomain keeps your inbox as it is.",
  },
  {
    title: "Point the MX records",
    body: "Add the three records Lettr shows you, or set them in one click on Cloudflare.",
  },
  {
    title: "Receive JSON",
    body: "Mail to any address on the domain is posted to your endpoint as it arrives.",
  },
];

export const payloadFields = [
  { term: "msg_from", value: "The envelope sender" },
  { term: "rcpt_to", value: "The address on your domain that got the email" },
  { term: "content.subject", value: "The subject line" },
  { term: "content.text / html", value: "The bodies, when the email has them" },
  { term: "content.headers", value: "Every header, Message-ID and In-Reply-To included" },
  { term: "content.email_rfc822", value: "The whole raw message, with attachments" },
];

/** "What should you know before you start?": the honest details from the docs. */
export const inboundGotchas = [
  {
    title: "No spam filter",
    body: "Every accepted email reaches your endpoint, spam included. Score or drop it in your handler.",
  },
  {
    title: "Deliveries can repeat",
    body: "The same email can arrive more than once, so key what you store on its Message-ID.",
  },
  {
    title: "Nothing is kept",
    body: "Lettr stores no inbound mail or attachments, so store the raw body before you process it.",
  },
  {
    title: "Anyone can write in",
    body: "Every address works, made-up ones too. Check the sender before you trust the email.",
  },
];

/** Ranked by what people and AI agents ask about receiving email by API; also the FAQPage JSON-LD. */
export const inboundFaqs: {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}[] = [
  {
    question: "What is an inbound email API?",
    answer:
      "A way for your app to receive email without running a mail server or polling IMAP. You point a domain at the provider with MX records, and each incoming email is posted to your endpoint as JSON: sender, recipients, subject, text and HTML bodies, headers and the raw message.",
  },
  {
    question: "How do I process inbound emails programmatically with an API?",
    answer:
      "Create an inbound domain in the Lettr dashboard, ideally on a subdomain, with the forwarding URL of an endpoint that accepts a POST and returns 2xx. Add the three MX records it shows you and verify them. From then on, every email sent to any address on that domain is posted to your URL as JSON.",
    links: [{ label: "Inbound setup", href: "https://docs.lettr.com/learn/inbound/setup" }],
  },
  {
    question: "How do I turn incoming email into a webhook?",
    answer:
      "That is what an inbound domain does: Lettr receives the email and sends it to your forwarding URL as an HTTP POST with a JSON body, in real time. There's no mailbox to poll.",
  },
  {
    question: "How do I get attachments from inbound email?",
    answer:
      "There's no separate attachments field. Each payload carries the whole raw MIME message in content.email_rfc822 (base64-encoded when email_rfc822_is_base64 is true), and attachments and inline images are inside it. Parse it with a MIME library, such as mailparser for Node.js or the email module in Python, and raise your server's request body limit.",
    links: [
      {
        label: "Attachments in the docs",
        href: "https://docs.lettr.com/learn/inbound/attachments",
      },
    ],
  },
  {
    question: "How do I verify a request came from Lettr?",
    answer:
      "Set an auth token on the inbound domain. Lettr then sends it in the X-MessageSystems-Webhook-Token header of every request; compare it with your copy in constant time and reject anything that doesn't match. It's a shared token, not an HMAC signature. Don't rely on IP allowlists, because the sending IPs aren't fixed.",
    links: [{ label: "Inbound security", href: "https://docs.lettr.com/learn/inbound/security" }],
  },
  {
    question: "How do I track replies to emails I sent?",
    answer:
      "Send with a variable reply-to address on your inbound domain, such as reply+ticket_8f3k2@mail.yourapp.com. Every address on the domain is forwarded, so the reply arrives with that address in rcpt_to and your handler matches it to the ticket. Use an unguessable token rather than a sequential ID.",
    links: [
      { label: "Reply tracking", href: "https://docs.lettr.com/learn/inbound/reply-tracking" },
    ],
  },
  {
    question: "Does Lettr filter spam on inbound email?",
    answer:
      "No. Every accepted email is posted to your forwarding URL, spam included, with no spam score in the payload. Filter it in your handler, for example on the authentication results headers, and still answer 2xx for messages you drop.",
    links: [
      { label: "Spam filtering", href: "https://docs.lettr.com/learn/inbound/spam-filtering" },
    ],
  },
  {
    question: "Can I test inbound email without setting up DNS?",
    answer:
      "Yes, for looking at what arrives: every team has a sandbox inbox at an address on sandbox.uselettr.com, and its messages show in the dashboard for 60 days. Sandbox mail isn't forwarded to your endpoint, so test your handler with an inbound domain on a test subdomain.",
    links: [{ label: "Inbound sandbox", href: "https://docs.lettr.com/learn/inbound/sandbox" }],
  },
  {
    question: "Does Lettr store the emails I receive?",
    answer:
      "No. Lettr doesn't store inbound messages or their attachments, so the payload is your only copy: store the raw body before you process it. The same email can be delivered more than once, so deduplicate on its Message-ID. The sandbox inbox is the exception: it keeps test emails for 60 days, without attachments.",
  },
  {
    question: "Can I use a subdomain so my normal inbox keeps working?",
    answer:
      "Yes. Put the inbound domain on a subdomain like mail.yourdomain.com and add the MX records there. Your root domain's mail provider stays as it is.",
  },
  {
    question: "Which plans include inbound email?",
    answer:
      "Inbound is on paid plans, not Free: Pro ($15 a month) includes 1 inbound domain, Business 10 and Enterprise unlimited. The pricing page calls them inbound routes. The sandbox inbox is free on every plan.",
    links: [{ label: "Compare plans", href: "/pricing/" }],
  },
  {
    question: "Which email API supports both sending and parsing in one integration?",
    answer:
      "Lettr does. The account that sends by API or SMTP also receives and parses email on inbound domains, with the same domains and logs, so a support flow that takes in a question and sends the answer runs in one place, on one invoice.",
    links: [
      { label: "Email API", href: "/email-api/" },
      { label: "SMTP relay", href: "/smtp-relay/" },
    ],
  },
  {
    question: "Can I route different addresses to different endpoints?",
    answer:
      "Not in Lettr. There are no routing rules: every address on an inbound domain is posted to that domain's one forwarding URL, and your handler decides what to do, for example by reading rcpt_to or a reply+42@ address. Use a second inbound domain if you need a second URL.",
    links: [{ label: "Routing in the docs", href: "https://docs.lettr.com/learn/inbound/routing" }],
  },
  {
    question: "Can I manage inbound domains through the API?",
    answer:
      "Not yet. Inbound domains are created and managed in the Lettr dashboard; the emails themselves reach your app by webhook.",
  },
];
