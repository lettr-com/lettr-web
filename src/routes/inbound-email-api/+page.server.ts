import type { PageServerLoad } from "./$types";

import { highlightTabs } from "$lib/server/highlight";
import type { CodeTab } from "$lib/utils/shiki";

// What developers actually write — a webhook receiver that turns an inbound
// email into a ticket. The payload is a JSON array of events; each one carries
// the parsed fields plus the raw MIME message, which is where attachments are.
const handlerTabs: CodeTab[] = [
  {
    label: "Node.js",
    lang: "javascript",
    code: `import express from 'express';
import { simpleParser } from 'mailparser';

const app = express();

// The raw message rides in the JSON body, so raise the 100 KB default
app.post('/webhooks/inbound', express.json({ limit: '50mb' }), async (req, res) => {
  for (const event of req.body) {
    const { msg_from, content } = event.msys.relay_message;

    // Attachments are inside the raw MIME message
    const raw = content.email_rfc822_is_base64
      ? Buffer.from(content.email_rfc822, 'base64')
      : content.email_rfc822;
    const { attachments } = await simpleParser(raw);

    createTicket({ from: msg_from, subject: content.subject, body: content.text, attachments });
  }

  // Respond 200 fast; dedupe on the Message-ID header
  res.sendStatus(200);
});`,
  },
  {
    label: "PHP",
    lang: "php",
    code: `// POST /webhooks/inbound
use ZBateson\\MailMimeParser\\Message;

$events = json_decode(file_get_contents('php://input'), true);

foreach ($events as $event) {
    $relay   = $event['msys']['relay_message'];
    $content = $relay['content'];

    // Attachments are inside the raw MIME message
    $raw = $content['email_rfc822'];
    if (!empty($content['email_rfc822_is_base64'])) {
        $raw = base64_decode($raw);
    }

    createTicket(
        from:        $relay['msg_from'],
        subject:     $content['subject'],
        body:        $content['text'] ?? '',
        attachments: Message::from($raw, false)->getAllAttachmentParts(),
    );
}

// Respond 200 fast; dedupe on the Message-ID header
http_response_code(200);`,
  },
  {
    label: "Ruby",
    lang: "ruby",
    code: `# POST /webhooks/inbound
post '/webhooks/inbound' do
  JSON.parse(request.body.read).each do |event|
    relay   = event.dig('msys', 'relay_message')
    content = relay['content']

    Ticket.create!(
      from:    relay['msg_from'],
      subject: content['subject'],
      body:    content['text']
    )
  end

  # Respond 200 fast; dedupe on the Message-ID header
  status 200
end`,
  },
  {
    label: "Go",
    lang: "go",
    code: `func inbound(w http.ResponseWriter, r *http.Request) {
    var events []struct {
        Msys struct {
            RelayMessage struct {
                MsgFrom string \`json:"msg_from"\`
                Content struct {
                    Subject string \`json:"subject"\`
                    Text    string \`json:"text"\`
                } \`json:"content"\`
            } \`json:"relay_message"\`
        } \`json:"msys"\`
    }
    json.NewDecoder(r.Body).Decode(&events)

    // Turn each inbound email into a ticket
    for _, e := range events {
        m := e.Msys.RelayMessage
        createTicket(m.MsgFrom, m.Content.Subject, m.Content.Text)
    }

    w.WriteHeader(http.StatusOK)
}`,
  },
];

/** Highlights the webhook handlers at prerender time, so the page ships no highlighter. */
export const load: PageServerLoad = async () => ({
  handlerTabs: await highlightTabs(handlerTabs),
});
