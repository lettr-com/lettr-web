import type { ChangelogMonth } from "../types";

export const month: ChangelogMonth = {
  id: "2026-11",
  published: "2026-12-01",

  features: [],

  improvements: [
    {
      title: "Redesigned Manage Email Preferences Page With Switches That Save On Tap",
      modules: ["campaigns", "audience"],
      tags: ["UI/UX"],
      lead:
        "The page recipients open from an unsubscribe link has been rebuilt around one switch per" +
        " topic, and each switch saves as soon as it is tapped.",
      body: [
        "The header now shows your brand kit logo, or the first letter of your sender name when" +
          " there is no logo, followed by “Emails from” and your sender name. Below it are the" +
          " recipient's address and whether they are subscribed, paused, unsubscribed or" +
          " inactive. The sender name is your brand kit's business name, or else your team's" +
          " current name, so renaming the team now updates the page. Lettr's logo is no longer in" +
          " the header, only in a small “Emails by Lettr” footer.",
        "A saved switch briefly offers Undo, and a failed save flips back with a Retry link." +
          " Turning off the last topic opens the unsubscribe dialog. Turning a topic on for an" +
          " unsubscribed contact resubscribes them to that topic only. An “Unsubscribe from all" +
          " marketing emails” button with an optional reason is always visible, and on phones it" +
          " stays pinned to the bottom of the screen. For a team without topics, the page used to" +
          " have no unsubscribe button at all; it now has one.",
        "A pause now always lasts 30 days; the 60- and 90-day options are gone. So are the list" +
          " of recent emails and the Update preferences button. The new copy is translated into" +
          " all 18 languages, and the preview in the app shows the same page.",
      ],
    },
    {
      title: "Warnings For Missing Required Merge Tags On Template Sends",
      modules: ["transactional"],
      tags: ["API"],
      lead:
        "Template sends that leave out a merge tag the email marks as required now return a" +
        " `warnings` array naming the missing tags, and can be refused instead with" +
        " `enforce_required_merge_tags`.",
      body: [
        "This applies to `POST /emails`, `POST /emails/scheduled` and the MCP" +
          " `send_template_email` and `schedule_email` tools. A tag counts as missing when it is" +
          " absent, `null` or blank. By default the email still goes out, and the response" +
          " carries a `missing_required_merge_tags` warning. With `enforce_required_merge_tags:" +
          " true` in the request, the send is refused with a 422 and one" +
          " `substitution_data.<tag>` error per missing tag, and nothing is sent or scheduled.",
        "Existing emails still mark every merge tag as required, so integrations that leave" +
          " tags out on purpose will start seeing warnings; mark those tags optional to stop" +
          " them. In new versions, tags start optional unless they look like the email's action," +
          " such as names ending in `_url`, `_link`, `_code`, `_token` or `_otp`, apart from" +
          " standard links like `unsubscribe_url`. The Required setting you choose for a tag now" +
          " carries over to the next version.",
      ],
    },
    {
      title: "The can_send Field Now Requires A Verified Sending Domain",
      modules: ["platform"],
      tags: ["API", "Breaking"],
      lead:
        "`can_send` on a sending domain is now `true` only when the domain is approved and its" +
        " DNS records are verified.",
      body: [
        "Verified means DKIM, DMARC and SPF for a root domain, or DKIM, DMARC and the CNAME" +
          " record for a subdomain. It used to be `true` as soon as a domain was approved, so a" +
          " brand-new domain with no DNS records reported it could send. The change covers `GET" +
          " /domains`, `GET /domains/{domain}`, the MCP `get_domain` and `list_sending_domains`" +
          " tools and the dashboard. In MCP, such a domain now reads “Approved, DNS not verified" +
          " (cannot send yet)”, and each domain lists its DMARC and SPF status.",
        "An integration that waits for `can_send` before sending will now see `false` on a new" +
          " domain until its DNS records are verified.",
      ],
      docs: {
        label: "Get a domain",
        href: "https://docs.lettr.com/api-reference/domains/get-domain",
      },
    },
    {
      title: "Validation For The Allowed IPs Of API Keys",
      modules: ["platform"],
      tags: ["Security", "API", "Breaking"],
      lead:
        "The Allowed IPs field of an API key is now checked when you save the key, and IPv6" +
        " addresses and ranges now match correctly.",
      body: [
        "Each entry must be an IPv4 or IPv6 address or a CIDR range, and the error names the" +
          " entries that aren't. Any text used to be accepted, so a typo produced a key that" +
          " refused every request with “Your IP address is not allowed” and no hint why. IPv6" +
          " addresses now match however they are written, and so do IPv6 ranges. The edit dialog" +
          " now shows validation errors, which it never did before.",
        "Existing keys keep their lists, and valid entries keep working. A malformed entry such" +
          " as `10.0.0.0/abc` used to let in every IPv4 address and now matches nothing, so a key" +
          " with one will start refusing requests. Check the Allowed IPs of your restricted keys;" +
          " a key with a bad entry can't be saved until the entry is fixed.",
      ],
      docs: {
        label: "API key permissions",
        href: "https://docs.lettr.com/learn/api-keys/permissions",
      },
    },
    {
      title: "Distinct Brand Kit Colors And Readable Buttons In AI-Made Emails",
      modules: ["transactional", "campaigns"],
      tags: ["AI"],
      lead:
        "Brand kits generated from your website now leave out look-alike colors, and AI-made" +
        " emails keep their buttons visible.",
      body: [
        "A theme or accent color that only looks like the primary color is dropped, and a page" +
          " background painted in the primary color is replaced with a light, distinct one." +
          " Colors from chat widgets and cookie banners, such as Intercom, Crisp or OneTrust, no" +
          " longer count as brand colors. When AI styles an email from a kit, a button that would" +
          " blend into its background turns black or white with readable text. That last fix also" +
          " covers kits saved before this change, whose other colors stay as they are until the" +
          " kit is generated again.",
      ],
    },
  ],

  bugfixes: [
    {
      modules: ["transactional", "campaigns", "audience"],
      text:
        "Links to stored files, such as email thumbnails, brand kit logos and the downloads in" +
        " archive and export emails, no longer expire early.",
    },
    {
      modules: ["campaigns"],
      text:
        "Campaign stats such as opens, clicks and bounces can no longer count the same events" +
        " twice when they are delivered again.",
    },
    {
      modules: ["platform"],
      tags: ["Deliverability"],
      text:
        "Fixed domain verification timing out on a slow DNS server. A record that couldn't be" +
        " looked up in time now shows as not checked and keeps its last known status.",
    },
    {
      modules: ["platform"],
      tags: ["Deliverability"],
      text:
        "Fixed sends being refused with `unconfigured_domain` for a domain your team had" +
        " verified, when another team had added the same domain.",
    },
    {
      modules: ["platform"],
      tags: ["Webhooks", "API"],
      text:
        "A rejected webhook URL now gets a readable reason in the form, the API and MCP, instead" +
        " of the raw response or a whole HTML error page.",
    },
    {
      modules: ["campaigns"],
      tags: ["UI/UX"],
      text:
        "Saving in a campaign's HTML editor now attaches the content to the campaign and can no" +
        " longer overwrite a scheduled or sending one.",
    },
    {
      modules: ["campaigns"],
      tags: ["UI/UX"],
      text:
        "A new campaign no longer opens with every “… is required” warning showing; each step's" +
        " warnings appear once you move past it.",
    },
    {
      modules: ["campaigns"],
      text:
        "Fixed the campaign wizard showing a raw error when the team has no verified sending" +
        " domain. Review & Send now says so, links to Domains and keeps Send disabled.",
    },
    {
      modules: ["transactional", "campaigns"],
      tags: ["UI/UX"],
      text:
        "Publishing an email for the first time no longer warns about merge tag differences with" +
        " every tag listed as new.",
    },
    {
      modules: ["transactional", "campaigns"],
      tags: ["UI/UX"],
      text:
        "Saved sections in the email editor now always belong to the team that owns the email," +
        " even after you switch teams in another tab.",
    },
    {
      modules: ["transactional", "campaigns"],
      tags: ["UI/UX"],
      text:
        "Going back from an email to a long, scrolled Emails list now returns you to the same" +
        " rows and scroll position.",
    },
    {
      modules: ["transactional", "campaigns"],
      text:
        "Fixed a duplicated email getting a broken thumbnail. Copies made before this fix keep it" +
        " until they are saved again.",
    },
    {
      modules: ["transactional", "campaigns"],
      tags: ["AI"],
      text:
        "Header and footer sections built by AI now use your team's current name instead of the" +
        " name it had at signup.",
    },
    {
      modules: ["transactional", "campaigns"],
      text:
        "Teams that use their own image storage no longer get an image upload error every time" +
        " the email editor opens.",
    },
    {
      modules: ["transactional"],
      tags: ["UI/UX"],
      text:
        "Fixed typed dates in the date range picker on Analytics, Events and Log being rewritten" +
        " while you edit them. A reversed range now disables Apply instead of failing.",
    },
    {
      modules: ["transactional"],
      text:
        "On the Events page in sandbox mode, View Details now shows the sandbox email's events" +
        " instead of a blank page, and Refresh keeps sandbox mode.",
    },
    {
      modules: ["platform"],
      tags: ["Billing"],
      text:
        "Settings → Billing now labels the $0 plan Free instead of Pro, and choosing it reads" +
        " “Downgrade to Free”.",
    },
    {
      modules: ["platform"],
      text:
        "The signup page now states that creating an account means agreeing to our Terms of" +
        " Service and Privacy Policy, with links to both.",
    },
  ],
};
