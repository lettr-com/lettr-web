<script lang="ts">
	import { onMount } from 'svelte';
	import { slide } from 'svelte/transition';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import CodeSnippet from '$lib/components/CodeSnippet.svelte';
	import TalkToExpert from '$lib/components/TalkToExpert.svelte';
	import Pricing from '$lib/components/Pricing.svelte';
	import RelatedFeatures from '$lib/components/RelatedFeatures.svelte';
	import TrayIcon from 'phosphor-svelte/lib/TrayIcon';
	import TicketIcon from 'phosphor-svelte/lib/TicketIcon';
	import ArrowBendUpLeftIcon from 'phosphor-svelte/lib/ArrowBendUpLeftIcon';
	import PaperclipIcon from 'phosphor-svelte/lib/PaperclipIcon';
	import TreeStructureIcon from 'phosphor-svelte/lib/TreeStructureIcon';
	import DatabaseIcon from 'phosphor-svelte/lib/DatabaseIcon';
	import GlobeIcon from 'phosphor-svelte/lib/GlobeIcon';
	import LinkIcon from 'phosphor-svelte/lib/LinkIcon';
	import PaperPlaneTiltIcon from 'phosphor-svelte/lib/PaperPlaneTiltIcon';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import CaretDownIcon from 'phosphor-svelte/lib/CaretDownIcon';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { productPageJsonLd } from '$lib/utils/pageJsonLd';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const metaDescription =
		'Receive and parse inbound email via API and webhooks. Point your domain at Lettr and get every message as clean JSON fired to your endpoint.';

	const INBOUND_DOCS_URL = 'https://docs.lettr.com/learn/receiving/introduction';

	let registerHref: string = $state(registerUrl);
	let openFaq: number | null = $state(null);

	function trackCta(
		placement: string,
		label: string,
		href: string,
		variant: 'primary' | 'secondary'
	) {
		void capturePosthogEvent('cta_clicked', {
			placement,
			label,
			href,
			variant,
			destination_type: /^https?:\/\//.test(href) ? 'external' : 'internal'
		});
		if (variant === 'primary' && /register/.test(href)) {
			trackSignupClick(placement, href);
		}
	}

	function toggleFaq(i: number) {
		const wasOpen = openFaq === i;
		openFaq = wasOpen ? null : i;
		void capturePosthogEvent('faq_toggled', {
			index: i,
			question: faqs[i].question,
			opened: !wasOpen
		});
	}

	const useCases = [
		{
			icon: TicketIcon,
			title: 'Email-to-ticket support',
			description:
				'Route support@ to Lettr and turn every inbound message into a ticket in your help desk — sender, subject, and body already parsed into JSON.'
		},
		{
			icon: ArrowBendUpLeftIcon,
			title: 'Reply-to-thread handling',
			description:
				'Use variable addressing like reply+ticket_42@inbound.yourdomain.com and read the Message-ID and In-Reply-To headers to thread replies back to the right conversation.'
		},
		{
			icon: TreeStructureIcon,
			title: 'Email-to-app workflows',
			description:
				'Let users forward, file, or trigger actions by email. Each inbound message becomes a webhook your app acts on — create records, kick off jobs, or notify a channel.'
		},
		{
			icon: PaperclipIcon,
			title: 'Attachments & data',
			description:
				'Receipts, CSVs, signed PDFs, screenshots. Every attachment arrives with the email, inside the raw MIME message in the payload. Read the files with a MIME library and store them wherever you like.'
		},
		{
			icon: DatabaseIcon,
			title: 'Ticket & CRM sync',
			description:
				'Pipe inbound replies straight into your CRM or database. The structured payload maps cleanly to a contact, deal, or case.'
		},
		{
			icon: TrayIcon,
			title: 'Shared & functional inboxes',
			description:
				'Back sales@, billing@, or hello@ with code instead of a person refreshing a mailbox. Auto-acknowledge, classify, and assign the moment mail lands.'
		}
	];

	const setupProof = [
		'Parsed JSON — sender, recipients, subject, text, HTML, and headers as fields',
		'An auth token on every POST so you know it came from Lettr',
		'The complete raw MIME message, so every attachment and inline image is included',
		'Message-ID and In-Reply-To headers for reliable conversation threading',
		'No copy kept by Lettr — inbound mail goes to your endpoint and stays in your systems'
	];

	// Snippet-bait FAQ: plain answers that also fold in "email webhook" and
	// "inbound vs webhook" terminology for search coverage.
	const faqs = [
		{
			question: 'What is an inbound email API?',
			answer:
				'An inbound email API lets your application receive and process incoming email programmatically. Instead of polling an IMAP mailbox and parsing raw MIME, you point a domain or subdomain at the provider via MX records; when mail arrives, the provider parses it and delivers a structured JSON payload — sender, recipients, subject, plain-text and HTML bodies, and headers — to a webhook endpoint in your app. With Lettr the payload also carries the complete raw message, which is where attachments live. Lettr handles the receiving, parsing, and delivery so you only handle the data.'
		},
		{
			question: 'How do I route inbound email to my app?',
			answer:
				'Add an inbound route in the Lettr dashboard for a domain or subdomain (for example inbound.yourdomain.com), then add the MX records Lettr gives you to that domain’s DNS. Point your route at an HTTPS webhook endpoint in your app. From then on, any email sent to an address on that domain is parsed and POSTed to your endpoint as JSON. Using a subdomain keeps your root domain’s existing email provider untouched.'
		},
		{
			question: 'What is the difference between an inbound email API and an email webhook?',
			answer:
				'They work together. The inbound email API is the feature that receives and parses incoming mail; the email webhook is the HTTP POST that delivers the parsed result to your application in real time. In Lettr, configuring an inbound route means giving it a webhook URL — when an email arrives, Lettr parses it and fires the webhook so your app can act on it immediately, without polling a mailbox.'
		},
		{
			question: 'Does the inbound API parse attachments?',
			answer:
				'Attachments are delivered with the email, but not as separate files or download links. Every payload carries the complete raw MIME message in content.email_rfc822, base64-encoded when email_rfc822_is_base64 is true, and each attachment and inline image is inside it. Parse that field with a MIME library such as mailparser for Node.js, the email module in Python, or zbateson/mail-mime-parser for PHP. Lettr does not store inbound mail, so save the files you need while you handle the webhook, and make sure your endpoint accepts request bodies as large as the biggest email you expect.'
		},
		{
			question: 'How do I verify a webhook came from Lettr?',
			answer:
				'Set an auth token when you create the route. Lettr sends it in the X-MessageSystems-Webhook-Token header of every request, and your endpoint compares it with the token you saved before processing the email, so only requests from Lettr are accepted. Respond with a 200 status quickly and dedupe on the Message-ID header to safely handle any repeated delivery.'
		},
		{
			question: 'Can I send and receive email on the same platform?',
			answer:
				'Yes. Lettr is a two-way platform: the same account that sends transactional email over the REST API and SMTP relay also receives inbound email through inbound routes. Sends and receives share one set of logs, one domain setup, and one bill — so a support flow that receives a question and sends a reply lives in a single place instead of two providers.'
		},
		{
			question: 'Is inbound email included in my plan?',
			answer:
				'Inbound routes are available on paid plans: the Pro plan includes 1 inbound route, Business includes 10, and Enterprise is unlimited. Each route can back a domain or subdomain and deliver to its own webhook endpoint. See the pricing page for the full breakdown.'
		}
	];

	const bothWays = {
		send: [
			'Fire transactional email via REST API or SMTP relay',
			'Webhooks for delivered, opened, clicked, and bounced',
			'SPF, DKIM, DMARC, and dedicated IPs built in',
			'Drag-and-drop templates your whole team can edit'
		],
		receive: [
			'Receive inbound email parsed into clean JSON',
			'Route by address, subdomain, or variable patterns',
			'Headers and bodies extracted, attachments in the raw message',
			'Token-verified webhooks fired in real time'
		]
	};

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);

	});
</script>

<Seo
	title="Inbound Email API – Receive and Parse Email | Lettr"
	description={metaDescription}
	ogDescription="Receive inbound email as parsed JSON via webhooks. Build email-to-ticket support, reply handling, and email-to-app workflows on the same platform you send from."
/>

<svelte:head>
	{@html jsonLdScript(
		productPageJsonLd({
			path: '/inbound-email-api/',
			name: 'Inbound Email API',
			description: metaDescription
		})
	)}
	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqs.map((faq) => ({
			'@type': 'Question',
			name: faq.question,
			acceptedAnswer: { '@type': 'Answer', text: faq.answer }
		}))
	})}<\/script>`}
</svelte:head>

<!-- Hero -->
<section class="pt-page pb-16 border-b border-border/30">
	<div class="grid gap-12 lg:grid-cols-1">
		<div class="flex flex-col">
			<div
				class="mb-4 inline-flex items-center gap-2 text-[11px] font-medium tracking-label uppercase text-primary/80"
			>
				<span class="block w-6 h-px bg-primary/60"></span>
				Inbound email API
			</div>
			<h1 class="type-display text-surface mb-4">
				Inbound Email API<br />
				<span class="text-primary">receive and parse email in your app.</span>
			</h1>

			<p class="max-w-[650px] text-body text-muted mb-10">
				Lettr's inbound email API receives and parses incoming email programmatically — set a route,
				get structured JSON on your webhook. Every message arrives as JSON in real time — sender,
				subject, body, and headers as fields, plus the raw message with every attachment. No IMAP
				polling, no mail server to run. Build
				support inboxes, reply handling, and email-to-app workflows on the same platform you send
				from.
			</p>

			<div class="flex flex-wrap items-center mb-3 gap-2">
				<Button
					size="lg"
					variant="primary"
					href={registerHref}
					onclick={() => trackCta('inbound_api_hero', 'Get started free', registerHref, 'primary')}
				>Get started free</Button>
				<Button
					size="lg"
					variant="secondary"
					href={INBOUND_DOCS_URL}
					target="_blank"
					rel="noopener noreferrer"
					onclick={() => trackCta('inbound_api_hero', 'Read inbound docs', INBOUND_DOCS_URL, 'secondary')}
				>Read inbound docs</Button>
			</div>
			<p class="max-w-md text-sm text-muted">
				Send and receive on one platform. <a class="text-primary underline underline-offset-2" href="/email-api/">See the email API</a>.
			</p>
		</div>

		<div class="min-w-0">
			<CodeSnippet
				tabs={data.handlerTabs}
				primaryTabIndices={[0, 1]}
				moreTabIndices={[2, 3]}
				filename={undefined}
			/>
		</div>
	</div>
</section>

<!-- What is an inbound email API -->
<section class="section-y border-b border-border/30">
	<div class="grid gap-12 lg:grid-cols-2 lg:items-start">
		<div>
			<div class="mb-4 inline-flex items-center gap-2 text-[11px] font-medium tracking-label uppercase text-primary/80">
				<span class="block w-6 h-px bg-primary/60"></span>
				The basics
			</div>
			<h2 class="mb-4 text-surface">
				What is an<br /><span class="text-primary">inbound email API?</span>
			</h2>
			<p class="text-body text-muted mb-4 max-w-[52ch]">
				An <strong class="text-surface">inbound email API</strong> lets your application receive and
				process incoming email programmatically — without running a mail server or polling an IMAP
				mailbox.
			</p>
			<p class="text-body text-muted max-w-[52ch]">
				You point a domain or subdomain at the provider with MX records. When mail arrives, Lettr
				parses it and delivers a structured payload to your app over a <strong class="text-surface">webhook</strong>,
				so the sender, subject, body, and headers are JSON fields your code reads directly.
			</p>
		</div>

		<div class="border border-border/40 bg-white p-6">
			<div class="text-[11px] uppercase tracking-wider text-muted/70 mb-4">From mailbox to your code</div>
			<ol class="space-y-4">
				<li class="flex items-start gap-3">
					<span class="font-code text-xs text-primary mt-0.5">01</span>
					<span class="text-sm text-muted">Someone emails an address on <span class="text-surface font-medium">your inbound domain</span>.</span>
				</li>
				<li class="flex items-start gap-3">
					<span class="font-code text-xs text-primary mt-0.5">02</span>
					<span class="text-sm text-muted">Their mail server follows your <span class="text-surface font-medium">MX records</span> to Lettr.</span>
				</li>
				<li class="flex items-start gap-3">
					<span class="font-code text-xs text-primary mt-0.5">03</span>
					<span class="text-sm text-muted"><span class="text-surface font-medium">Lettr parses</span> the message into JSON — body and headers, plus the raw message.</span>
				</li>
				<li class="flex items-start gap-3">
					<span class="font-code text-xs text-primary mt-0.5">04</span>
					<span class="text-sm text-muted">A <span class="text-surface font-medium">webhook</span> fires to your endpoint and your app takes over.</span>
				</li>
			</ol>
			<div class="mt-5 border-t border-border/30 pt-4">
				<p class="text-caption text-muted leading-relaxed">
					The inbound API does the receiving and parsing; the <strong class="text-surface">email webhook</strong>
					is how the parsed result reaches your code in real time.
				</p>
			</div>
		</div>
	</div>
</section>

<!-- What you can build -->
<section class="section-y border-b border-border/30">
	<div class="mb-12">
		<div class="mb-4 inline-flex items-center gap-2 text-[11px] font-medium tracking-label uppercase text-primary/80">
			<span class="block w-6 h-px bg-primary/60"></span>
			What you can build
		</div>
		<h2 class="mb-3 text-surface">
			Email becomes an<br /><span class="text-primary">input to your product.</span>
		</h2>
		<p class="text-body text-muted max-w-[55ch]">
			Once incoming mail is structured JSON, anything your code can do with an API request, it can do
			with an email.
		</p>
	</div>

	<div class="grid gap-5 sm:grid-cols-2">
		{#each useCases as item}
			<div class="flex items-start gap-5 border border-border/40 bg-white p-6">
				<div class="flex h-10 w-10 shrink-0 items-center justify-center border border-border/50 bg-background">
					<item.icon size={20} class="text-primary" />
				</div>
				<div>
					<h3 class="mb-1 text-base text-surface">{item.title}</h3>
					<p class="text-sm leading-relaxed text-muted wrap-anywhere">{item.description}</p>
				</div>
			</div>
		{/each}
	</div>
</section>

<!-- How Lettr's inbound works -->
<section class="section-y border-b border-border/30">
	<div class="mb-12">
		<div class="mb-4 inline-flex items-center gap-2 text-[11px] font-medium tracking-label uppercase text-primary/80">
			<span class="block w-6 h-px bg-primary/60"></span>
			How it works
		</div>
		<h2 class="mb-3 text-surface">
			Process inbound emails programmatically.<br /><span class="text-primary">Three things to set
			up.</span>
		</h2>
		<p class="text-body text-muted max-w-[55ch]">
			Create a route, point your domain, and give Lettr an endpoint. Every email to that domain is
			parsed and delivered to your app from then on.
		</p>
	</div>

	<div class="grid gap-5 sm:grid-cols-3">
		<div class="border border-border/40 bg-white p-6">
			<div class="mb-4 flex h-10 w-10 items-center justify-center border border-border/50 bg-background">
				<GlobeIcon size={20} class="text-primary" />
			</div>
			<div class="font-code text-xs text-primary mb-1">01</div>
			<h3 class="mb-1 text-base text-surface">Add an inbound route</h3>
			<p class="text-sm leading-relaxed text-muted">
				Create a route for a domain or subdomain like <span class="font-code text-surface">inbound.yourdomain.com</span>
				and add the MX records Lettr shows you to its DNS.
			</p>
		</div>
		<div class="border border-border/40 bg-white p-6">
			<div class="mb-4 flex h-10 w-10 items-center justify-center border border-border/50 bg-background">
				<TrayIcon size={20} class="text-primary" />
			</div>
			<div class="font-code text-xs text-primary mb-1">02</div>
			<h3 class="mb-1 text-base text-surface">Lettr parses the email</h3>
			<p class="text-sm leading-relaxed text-muted">
				Incoming mail is received, validated, and parsed into structured JSON — body and headers as
				fields, with the raw message alongside for attachments.
			</p>
		</div>
		<div class="border border-border/40 bg-white p-6">
			<div class="mb-4 flex h-10 w-10 items-center justify-center border border-border/50 bg-background">
				<LinkIcon size={20} class="text-primary" />
			</div>
			<div class="font-code text-xs text-primary mb-1">03</div>
			<h3 class="mb-1 text-base text-surface">A webhook hits your app</h3>
			<p class="text-sm leading-relaxed text-muted">
				Lettr POSTs the parsed message to your HTTPS endpoint in real time. Verify the auth token,
				respond 200, and act on the data.
			</p>
		</div>
	</div>
</section>

<!-- Webhook payload example -->
<section class="section-y border-b border-border/30">
	<div class="grid gap-12 lg:grid-cols-2 lg:items-center">
		<div>
			<div class="mb-4 inline-flex items-center gap-2 text-[11px] font-medium tracking-label uppercase text-primary/80">
				<span class="block w-6 h-px bg-primary/60"></span>
				Webhook payload
			</div>
			<h2 class="mb-4 text-surface">
				The shape of a<br /><span class="text-primary">parsed inbound email.</span>
			</h2>
			<p class="text-body text-muted mb-6 max-w-[52ch]">
				This is what lands on your endpoint when an email arrives: a JSON array of events, each with
				the fields your code needs ready to read and the raw message for everything else.
			</p>
			<ul class="space-y-3">
				{#each ['envelope sender, recipient, and friendly sender name', 'subject with plain-text and HTML bodies', 'full headers for threading and routing', 'the raw MIME message, with attachments and inline images inside'] as item}
					<li class="flex items-start gap-3 text-sm text-muted">
						<span class="mt-2 block h-1.5 w-1.5 rounded-full bg-primary shrink-0"></span>
						<span>{item}</span>
					</li>
				{/each}
			</ul>
		</div>

		<div class="min-w-0 border border-border/40 bg-white p-6">
			<div class="mb-4 flex items-center gap-2">
				<LinkIcon size={16} class="text-primary" />
				<span class="font-code text-xs text-muted">POST your-app.com/webhooks/inbound</span>
			</div>
			<pre class="overflow-x-auto font-code text-caption leading-relaxed text-surface">{`[
  {
    "msys": {
      "relay_message": {
        "msg_from": "alex@customer.com",
        "friendly_from": "Alex <alex@customer.com>",
        "rcpt_to": "support@inbound.yourdomain.com",
        "content": {
          "subject": "Question about my order",
          "text": "Hi — is order #1043 shipped yet?",
          "html": "<p>Hi — is order #1043 shipped yet?</p>",
          "to": ["support@inbound.yourdomain.com"],
          "headers": [
            { "Message-ID": "<abc123@customer.com>" },
            { "In-Reply-To": "<ticket-42@yourdomain.com>" }
          ],
          "email_rfc822": "TUlNRS1WZXJzaW9uOiAxLjAK…",
          "email_rfc822_is_base64": true
        }
      }
    }
  }
]`}</pre>
		</div>
	</div>
</section>

<!-- Quick start -->
<section class="section-y border-b border-border/30">
	<div class="mb-12">
		<div class="mb-4 inline-flex items-center gap-2 text-[11px] font-medium tracking-label uppercase text-primary/80">
			<span class="block w-6 h-px bg-primary/60"></span>
			Quick start
		</div>
		<h2 class="mb-3 text-surface">
			Receive email via API.<br /><span class="text-primary">Your first message in minutes.</span>
		</h2>
		<p class="text-body text-muted max-w-[55ch]">
			Stand up an endpoint, point a route at it, and send a test email. The handler on the right is
			the whole integration.
		</p>
	</div>

	<div class="grid gap-12 lg:grid-cols-2 lg:items-start">
		<div class="flex flex-col gap-6">
			<div class="flex items-start gap-4">
				<span class="flex h-8 w-8 shrink-0 items-center justify-center border border-border/50 bg-background font-code text-sm text-primary">1</span>
				<div>
					<h3 class="mb-1 text-base text-surface">Expose a webhook endpoint</h3>
					<p class="text-sm leading-relaxed text-muted">Add an HTTPS route in your app that accepts a JSON POST — the handler on the right is all you need.</p>
				</div>
			</div>
			<div class="flex items-start gap-4">
				<span class="flex h-8 w-8 shrink-0 items-center justify-center border border-border/50 bg-background font-code text-sm text-primary">2</span>
				<div>
					<h3 class="mb-1 text-base text-surface">Create an inbound route</h3>
					<p class="text-sm leading-relaxed text-muted">In the dashboard, add a route for your domain, paste your endpoint URL, and add the MX records to your DNS.</p>
				</div>
			</div>
			<div class="flex items-start gap-4">
				<span class="flex h-8 w-8 shrink-0 items-center justify-center border border-border/50 bg-background font-code text-sm text-primary">3</span>
				<div>
					<h3 class="mb-1 text-base text-surface">Send a test email</h3>
					<p class="text-sm leading-relaxed text-muted">Email an address on your inbound domain and watch the parsed payload hit your endpoint within seconds.</p>
				</div>
			</div>

			<div class="mt-2 border border-border/40 bg-white p-5">
				<div class="text-[11px] uppercase tracking-wider text-muted/70 mb-3">What you get out of the box</div>
				<ul class="space-y-3">
					{#each setupProof as item}
						<li class="flex items-start gap-3 text-sm text-muted">
							<CheckIcon size={16} class="mt-0.5 shrink-0 text-primary" />
							<span>{item}</span>
						</li>
					{/each}
				</ul>
			</div>
		</div>

		<div class="min-w-0">
			<CodeSnippet
				tabs={data.handlerTabs}
				primaryTabIndices={[0, 1]}
				moreTabIndices={[2, 3]}
				shadow={false}
				filename={undefined}
			/>
		</div>
	</div>
</section>

<!-- Inbound + outbound in one -->
<section class="section-y border-b border-border/30">
	<div class="mb-12">
		<div class="mb-4 inline-flex items-center gap-2 text-[11px] font-medium tracking-label uppercase text-primary/80">
			<span class="block w-6 h-px bg-primary/60"></span>
			Send + receive
		</div>
		<h2 class="mb-3 text-surface">
			Two-way email.<br /><span class="text-primary">One platform.</span>
		</h2>
		<p class="text-body text-muted max-w-[55ch]">
			Most providers only send. Lettr does both — so a flow that receives a question and sends a reply
			lives in one account, with one domain setup, one set of logs, and one bill.
		</p>
	</div>

	<div class="grid gap-5 lg:grid-cols-2">
		<div class="border border-border/40 bg-white p-6">
			<div class="mb-4 flex items-center gap-2">
				<PaperPlaneTiltIcon size={18} class="text-primary" />
				<h3 class="text-base text-surface">Outbound — send</h3>
			</div>
			<ul class="space-y-3">
				{#each bothWays.send as item}
					<li class="flex items-start gap-3 text-sm text-muted">
						<CheckIcon size={16} class="mt-0.5 shrink-0 text-primary" />
						<span>{item}</span>
					</li>
				{/each}
			</ul>
		</div>

		<div class="border border-border/40 bg-white p-6">
			<div class="mb-4 flex items-center gap-2">
				<TrayIcon size={18} class="text-primary" />
				<h3 class="text-base text-surface">Inbound — receive</h3>
			</div>
			<ul class="space-y-3">
				{#each bothWays.receive as item}
					<li class="flex items-start gap-3 text-sm text-muted">
						<CheckIcon size={16} class="mt-0.5 shrink-0 text-primary" />
						<span>{item}</span>
					</li>
				{/each}
			</ul>
		</div>
	</div>

	<p class="mt-6 text-sm text-muted">
		Already sending with Lettr? Add receiving to the same setup — see the
		<a class="text-primary underline underline-offset-2" href="/email-api/">transactional email API</a> and
		<a class="text-primary underline underline-offset-2" href="/smtp-relay/">SMTP relay</a>.
	</p>
</section>

<TalkToExpert />
<Pricing />

<!-- FAQ -->
<section class="py-16 border-b border-border/30">
	<div class="mb-10">
		<div class="mb-4 inline-flex items-center gap-2 text-[11px] font-medium tracking-label uppercase text-primary/80">
			<span class="block w-6 h-px bg-primary/60"></span>
			FAQ
		</div>
		<h2 class="mb-3 text-surface">Inbound email <span class="text-primary">questions</span></h2>
		<p class="text-body text-muted max-w-[55ch]">
			Everything developers ask before routing inbound mail through an API.
		</p>
	</div>

	<div class="space-y-0" data-markdown="faq">
		{#each faqs as faq, i}
			<div class="{i < faqs.length - 1 ? 'border-b border-border/20' : ''}">
				<button
					onclick={() => toggleFaq(i)}
					class="flex w-full items-center justify-between py-5 text-left"
				>
					<h3 class="text-sm text-surface">{faq.question}</h3>
					<CaretDownIcon
						size={14}
						class="shrink-0 ml-4 text-muted transition-transform duration-200 {openFaq === i ? 'rotate-180' : ''}"
					/>
				</button>
				{#if openFaq === i}
					<div transition:slide={{ duration: 200 }}>
						<p class="text-caption text-muted leading-relaxed max-w-[65ch] pb-5">{faq.answer}</p>
					</div>
				{/if}
			</div>
		{/each}
	</div>
</section>

<div class="py-16">
	<RelatedFeatures
		links={[
			{ href: '/email-api/', label: 'Transactional Email', description: 'Send via REST API and SMTP, billed per email.' },
			{ href: '/smtp-relay/', label: 'SMTP Relay', description: 'Drop-in SMTP for any app, framework, or server.' },
			{ href: '/platform/analytics/', label: 'Analytics & Logs', description: 'Delivery metrics, searchable logs, and webhooks.' }
		]}
	/>
</div>

<!-- Final CTA -->
<section class="section-y">
	<div class="flex flex-col items-center text-center">
		<h2 class="mb-3 text-surface">
			Start <span class="text-primary">receiving email</span> in your app.
		</h2>
		<p class="mb-8 max-w-[46ch] text-body text-muted">
			Add an inbound route, point your domain, and get parsed email on your webhook — on the same
			platform you already send from.
		</p>
		<div class="flex flex-wrap items-center justify-center gap-2">
			<Button
				size="lg"
				variant="primary"
				href={registerHref}
				onclick={() => trackCta('inbound_api_footer', 'Get started free', registerHref, 'primary')}
			>Get started free</Button>
			<Button
				size="lg"
				variant="secondary"
				href={INBOUND_DOCS_URL}
				target="_blank"
				rel="noopener noreferrer"
				onclick={() => trackCta('inbound_api_footer', 'Read inbound docs', INBOUND_DOCS_URL, 'secondary')}
			>Read inbound docs</Button>
		</div>
	</div>
</section>
