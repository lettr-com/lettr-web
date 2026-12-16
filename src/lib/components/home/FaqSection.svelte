<script lang="ts">
	import { capturePosthogEvent } from '$lib/analytics/posthog';

	// The homepage FAQ (brand and growth reviews, 1 Dec): objections first, opened by the one-paragraph
	// "What is Lettr?" that AI answers and the markdown twin can quote. Answers are in the HTML (inert
	// while a row is closed), and the same text goes into FAQPage JSON-LD. Copy from discovery/hifi-homepage-copy.md §8,
	// with the sandbox line dropped (growth log, 25 Nov) and two questions growth asked for: pricing and
	// automations (not launched). The sandbox came back on 16 Dec as a staging safeguard (growth brief sandbox-testing.md). No Mailchimp importer exists, so moving names API senders only.
	interface Faq {
		question: string;
		answer: string;
		links?: { label: string; href: string }[];
	}

	interface Props {
		/** The questions; the homepage set by default. */
		items?: Faq[];
		heading?: string;
		/** Where the toggles are tracked from. */
		placement?: string;
	}

	const homeFaqs: Faq[] = [
		{
			question: 'What is Lettr?',
			answer:
				'The email layer for your app: the emails your app sends (password resets, receipts, invites) and the campaigns your team sends, in one account. Developers connect by API, SMTP or SDK, and coding agents connect over MCP. The team edits templates in a drag-and-drop editor, with languages and synced sections. Every send and delivery event is logged.'
		},
		{
			question: 'How does pricing work?',
			answer:
				'Emails are priced per send, campaigns per stored contact, on one invoice. You get 3,000 emails a month and 500 marketing contacts free, with no card. Paid plans start at $15 a month for 50,000 emails and $10 a month for 2,000 contacts.',
			links: [{ label: 'Compare plans', href: '/pricing/' }]
		},
		{
			question: 'Do I need a developer?',
			answer:
				'For the first connection, someone adds one API call, or lets a coding agent do it with our setup prompt. After that your team edits templates and sends campaigns without code changes. (SMTP works too, but editor templates need the API.)'
		},
		{
			question: 'Can my coding agent set up Lettr?',
			answer:
				'Yes. Paste our setup prompt into Claude Code, Cursor or another coding agent and it installs the package and sends a test with a sandbox key. Or connect our hosted MCP server at app.lettr.com/mcp, and the agent can add domains, build templates, send and read the logs, inside the team you connect it to.',
			links: [
				{ label: 'Lettr for AI agents', href: '/ai/' },
				{ label: 'Setup prompt', href: '/setup-prompt.md' }
			]
		},
		{
			question: 'Can I test without emailing real customers?',
			answer:
				'Yes. Use a sandbox key in development and staging: every test email goes to you, never to a customer. Sandbox sends are free and need no domain, and production uses a live key.',
			links: [{ label: 'Sandbox keys', href: '/platform/sandbox/' }]
		},
		{
			question: 'Do you have automations?',
			answer:
				'Not yet. Today you send transactional email from your app, and one-off or scheduled campaigns to lists and segments. Automated sequences, like a welcome series, are not available yet.'
		},
		{
			question: 'How soon can I send from my own domain?',
			answer:
				'After you add a few DNS records, or connect Cloudflare in one click, and the domain passes a short review.'
		},
		{
			question: 'Can I move from SendGrid, Mailgun or Amazon SES?',
			answer:
				"Yes. Your sending domain stays yours: point your app at Lettr's API or SMTP and add Lettr's DNS records.",
			links: [
				{ label: 'Lettr vs SendGrid', href: '/compare/sendgrid/' },
				{ label: 'Lettr vs Mailgun', href: '/compare/mailgun/' },
				{ label: 'Amazon SES alternatives', href: '/compare/aws-ses-alternatives/' }
			]
		},
		{
			question: 'Where is my data stored?',
			answer: 'Lettr is hosted in the EU and sends from the EU. Lettr processes personal data under the GDPR, with a data processing agreement in the Terms.',
			links: [{ label: 'Security and GDPR', href: '/security/' }]
		}
	];

	// One question open at a time, all closed to start, like the feature accordions.
	let { items = homeFaqs, heading = 'Questions before we start?', placement = 'home' }: Props = $props();

	let openIndex: number | null = $state(null);

	function toggle(i: number) {
		const wasOpen = openIndex === i;
		openIndex = wasOpen ? null : i;
		void capturePosthogEvent('faq_toggled', { placement, index: i, question: items[i].question, opened: !wasOpen });
	}

	const jsonLd = $derived(
		JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: items.map((faq) => ({
			'@type': 'Question',
			name: faq.question,
			acceptedAnswer: { '@type': 'Answer', text: faq.answer }
		}))
		})
	);
</script>

<svelte:head>
	{@html `<script type="application/ld+json">${jsonLd}<\/script>`}
</svelte:head>

<section aria-labelledby="faq-heading" class="section-y flex flex-col gap-10">
	<h2 id="faq-heading" class="type-h2 m-0 text-balance text-surface">{heading}</h2>

	<!-- The same rows as the page's feature accordions (FeatureAccordion.svelte), in look and behaviour
	     (owner, 1 Dec): white, no outline, a crimson edge and blush on hover, the sign only on hover or
	     when open, one question open at a time, all closed to start. Answers stay in the HTML (inert
	     while closed), so search engines and the markdown twin still read them. -->
	<ul class="m-0 flex list-none flex-col gap-2 p-0">
		{#each items as faq, i (faq.question)}
			{@const isOpen = openIndex === i}
			<li class="group border-l-[3px] transition-colors {isOpen ? 'border-primary bg-white' : 'border-transparent bg-white hover:border-primary hover:bg-primary-soft'}">
				<h3 class="m-0 type-h6">
					<button
						type="button"
						id="faq-{i}-trigger"
						aria-expanded={isOpen}
						aria-controls="faq-{i}-panel"
						onclick={() => toggle(i)}
						class="flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-4 py-6 pr-5 pl-5 text-left transition-colors md:pr-6 md:pl-5 {isOpen ? 'bg-primary-soft' : ''}"
					>
						<span class="font-body text-[1.0625rem] leading-6 font-semibold text-surface md:text-xl {isOpen ? '' : 'text-muted group-hover:text-surface'}">{faq.question}</span>
						<span class="w-6 shrink-0 text-center text-2xl leading-6 text-primary {isOpen ? "after:content-['−']" : "opacity-0 group-hover:opacity-100 after:content-['+']"} transition-opacity" aria-hidden="true"></span>
					</button>
				</h3>

				<div
					id="faq-{i}-panel"
					role="region"
					aria-labelledby="faq-{i}-trigger"
					class="grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none {isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}"
				>
					<div class="min-h-0 overflow-hidden" inert={!isOpen}>
						<div class="flex flex-col gap-4 px-5 pt-6 pb-7 md:pr-6">
							<p class="m-0 max-w-measure text-base leading-[25px] text-muted">{faq.answer}</p>
							{#if faq.links}
								<ul class="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
									{#each faq.links as link (link.href)}
										<li>
											<a href={link.href} target={/^https?:/.test(link.href) ? '_blank' : undefined} rel={/^https?:/.test(link.href) ? 'noopener noreferrer' : undefined} class="text-base text-surface underline decoration-border underline-offset-4 hover:decoration-surface">{link.label}</a>
										</li>
									{/each}
								</ul>
							{/if}
						</div>
					</div>
				</div>
			</li>
		{/each}
	</ul>
</section>
