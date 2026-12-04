/*
 * Copy and facts for /smtp-relay/microsoft-365/ (new page, Dec 2026), from growth's copy file
 * docs/growth/pages/smtp-relay-microsoft-365.md (owner approved the page on 4 Dec 2026). Sources,
 * checked 4 Dec 2026:
 * - Microsoft Exchange Team, "Updated Exchange Online SMTP AUTH Basic Authentication deprecation
 *   timeline" (27 Jan 2026, v3.0 29 Jan 2026). Microsoft *announces* the final removal date in the
 *   second half of 2027; it does not remove it then.
 * - Microsoft Learn, "How to set up a multifunction device or application to send email using
 *   Microsoft 365 or Office 365" (updated 5 Oct 2026), for the options table.
 * - docs.lettr.com SMTP quickstart and rate limits for Lettr's settings and limits.
 * The error strings are what admins report in forums, so the page calls them examples.
 * Held back until confirmed: relay by IP without a login, uptime, "EU-hosted", "works with every device".
 */
import type { SwitcherTab } from "$lib/home/codeSamples";

export const microsoftTimelineHref =
  "https://techcommunity.microsoft.com/blog/exchange/updated-exchange-online-smtp-auth-basic-authentication-deprecation-timeline/4489835";
export const microsoftOptionsHref =
  "https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/how-to-set-up-a-multifunction-device-or-application-to-send-email-using-microsoft-365-or-office-365";
export const lastChecked = "4 December 2026";

export const m365Tabs: SwitcherTab[] = [
  {
    id: "lettr",
    label: "Device or app settings",
    lang: "bash",
    code: `SMTP server:   smtp.lettr.com
Port:          587 (STARTTLS) or 465 (SSL/TLS)
Username:      lettr
Password:      your Lettr API key
From address:  any address on your verified domain`,
  },
  {
    id: "microsoft",
    label: "Before (Microsoft 365)",
    lang: "bash",
    code: `SMTP server:   smtp.office365.com
Port:          587 (STARTTLS)
Username:      scanner@yourcompany.com
Password:      the mailbox password
# The password login stops working by default, end of December 2026`,
  },
];

export const m365Facts: { term: string; value: string; code?: boolean }[] = [
  {
    term: "Microsoft's change",
    value: "Basic auth for SMTP AUTH off by default, end of December 2026",
  },
  {
    term: "Who is affected",
    value: "Printers, scanners, ERP and business apps, scripts that send with a mailbox password",
  },
  { term: "Lettr server", value: "smtp.lettr.com, port 587 or 465" },
  { term: "Login", value: "Username lettr, an API key as the password" },
  { term: "Per message", value: "Up to 50 recipients, up to 50 MB" },
  { term: "Free plan", value: "3,000 emails a month, 100 a day" },
];

/** The timeline strip; `now` marks the step the page is written around. */
export const m365Timeline = [
  {
    when: "Until December 2026",
    change: "Nothing changes.",
    meaning: "Devices keep sending with a username and password.",
  },
  {
    when: "End of December 2026",
    change: "Basic auth for SMTP AUTH is turned off by default for existing tenants.",
    meaning:
      "Devices that log in with a password start failing. Your admin can turn it back on for now.",
    now: true,
  },
  {
    when: "After December 2026",
    change: "New Microsoft 365 tenants get OAuth only.",
    meaning: "New offices and subsidiaries can't use password SMTP at all.",
  },
  {
    when: "Second half of 2027",
    change: "Microsoft announces the final removal date.",
    meaning: "After that date, turning it back on is no longer an option.",
  },
];

export const affectedDevices = [
  "Multifunction printers and scanners with scan to email",
  "ERP, accounting and invoicing systems",
  "Monitoring, backup and alerting tools",
  "Website contact forms, WordPress plugins and scripts",
  "Business apps your team or a supplier built",
];

export const exampleErrors = [
  "535 5.7.3 Authentication unsuccessful",
  "550 5.7.30 Basic authentication is not supported for Client Submission",
];

export const m365Options = [
  {
    option: "Switch the device to OAuth (modern auth)",
    outside: "Yes",
    change: "Firmware or app must support OAuth",
    need: "A device that supports it",
    goodFor: "Newer devices and apps",
  },
  {
    option: "Microsoft 365 SMTP relay (connector)",
    outside: "Yes",
    change: "New server and port 25",
    need: "A static IP that isn't shared, or a certificate",
    goodFor: "Offices with a fixed IP and an admin to set up the connector",
  },
  {
    option: "Direct Send",
    outside: "No, only your Microsoft 365 users",
    change: "New server and port 25",
    need: "Nothing extra",
    goodFor: "Internal alerts only",
  },
  {
    option: "High Volume Email (HVE)",
    outside: "No, only internal recipients",
    change: "New server, port 587",
    need: "An HVE account in Microsoft 365",
    goodFor: "Internal notifications at volume",
  },
  {
    option: "An SMTP relay service such as Lettr",
    outside: "Yes",
    change: "New server, username and password",
    need: "DNS records on your sending domain",
    goodFor: "Mixed internal and external mail, devices that only know username and password",
    lettr: true,
  },
];

export const m365Steps = [
  { title: "Create a free Lettr account.", body: "No credit card." },
  {
    title: "Add your sending domain",
    body: "and add the DNS records Lettr shows you. They sit next to your Microsoft 365 records: your mailboxes and MX records don't change.",
  },
  {
    title: "Create one API key per device or app,",
    body: "named after it (“Reception printer”, “ERP invoices”). Give it the Sending Only permission, and limit it to your office IP addresses if you like.",
  },
  {
    title: "Enter the settings in the device:",
    body: "server smtp.lettr.com, port 587 (STARTTLS) or 465 (SSL/TLS), username lettr, the API key as the password, and a From address on your verified domain.",
  },
  { title: "Send a test", body: "and find it in the Lettr log, with its delivery status." },
];

export const m365Benefits = [
  {
    title: "A login per device",
    body: "Each device has its own API key. Revoke one without touching the rest.",
  },
  {
    title: "Keys you can lock down",
    body: "Sending Only keys, limited to your domains and to the IP addresses you list.",
  },
  {
    title: "A log of every message",
    body: "Search by recipient and see whether it was delivered, bounced or suppressed.",
  },
  {
    title: "A free plan that covers most offices",
    body: "3,000 emails a month (100 a day), then $15 for 50,000.",
  },
];

export const m365Gotchas = [
  {
    title: "Sent mail doesn't appear in Outlook",
    body: "Messages sent through Lettr don't land in the mailbox's Sent folder; check the Lettr log instead.",
  },
  {
    title: "The From address must be on your verified domain",
    body: "A device sending as scanner@yourcompany.com works once yourcompany.com is verified in Lettr.",
  },
  { title: "Up to 50 recipients per message", body: "Larger distribution lists need to be split." },
  {
    title: "The free plan sends up to 100 emails a day",
    body: "Sending pauses at the limit, with no charge; upgrade if a device sends more.",
  },
  {
    title: "Devices that can't log in at all",
    body: "need a username and password field. If a device only supports sending without a login, talk to us before you switch.",
  },
];

export const m365Faqs: {
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
}[] = [
  {
    question:
      "What does “550 5.7.30 Basic authentication is not supported for Client Submission” mean?",
    answer:
      "Microsoft 365 refused the device's username and password login, because Basic authentication for SMTP AUTH is turned off for your tenant. Either your admin turns it back on (a temporary fix until Microsoft's final removal date), the device moves to OAuth, or you point it at another SMTP relay such as Lettr.",
  },
  {
    question: "When does Microsoft turn off Basic auth for SMTP?",
    answer:
      "At the end of December 2026 it is turned off by default for existing tenants, and admins can still turn it back on. Microsoft will announce the final removal date in the second half of 2027.",
    links: [{ label: "Microsoft's announcement", href: microsoftTimelineHref }],
  },
  {
    question: "Can I keep my Microsoft 365 domain and mailboxes?",
    answer:
      "Yes. You add Lettr's DNS records to your domain for sending; your Microsoft 365 mailboxes, MX records and Outlook keep working as before.",
  },
  {
    question: "Do I need to change my MX records?",
    answer:
      "No. MX records decide where incoming mail goes. Lettr only sends, so they stay pointed at Microsoft 365.",
  },
  {
    question: "Which port should a printer use?",
    answer:
      "Port 587 with STARTTLS. Use 465 if the device only offers SSL/TLS. Ports 25, 2587 and 2465 also work, but many networks block 25.",
  },
  {
    question: "Is there a free plan?",
    answer:
      "Yes: 3,000 emails a month, up to 100 a day, no credit card. Pro starts at $15 a month for 50,000 emails.",
    links: [{ label: "Pricing", href: "/pricing/" }],
  },
  {
    question: "What happens if a device goes over 100 emails a day on the free plan?",
    answer:
      "Sending pauses until the next day, with no charge. Upgrade to Pro to remove the daily limit.",
  },
  {
    question: "Will scan to email work with attachments?",
    answer: "Yes, up to 50 MB per message, attachments included.",
  },
];
