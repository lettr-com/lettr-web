<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import CopySetupPromptButton from '$lib/components/CopySetupPromptButton.svelte';
	import SetupPromptForAgents from '$lib/components/SetupPromptForAgents.svelte';
	import PointCards from '$lib/components/home/PointCards.svelte';
	import AgentCards from '$lib/components/AgentCards.svelte';
	import InvoiceSection from '$lib/components/home/InvoiceSection.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import { docsLinks } from '$lib/data/agentSetup';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { productPageJsonLd } from '$lib/utils/pageJsonLd';

	/*
	 * /builders/ (Dec 2026, docs/design/ai-positioning.md): who is building and what they can ship.
	 * For indie hackers, solo founders, designers and anyone building with an AI coding tool. Outcomes
	 * first (the emails an app needs), then handing setup to an agent, then what stays true as it grows.
	 * /ai/ is the technical page on how agents connect. Automated sequences are not launched, so
	 * onboarding here means emails your app triggers, not a drip builder.
	 */
	const metaDescription =
		'Add password resets, receipts, notifications and newsletters to your app. Set up Lettr yourself or with your coding agent. Free for 3,000 emails a month.';

	let registerHref = $state(registerUrl);

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);
	});

	function trackCta(placement: string, label: string, href: string) {
		void capturePosthogEvent('cta_clicked', { placement, label, href, variant: 'primary', destination_type: 'external' });
		trackSignupClick(placement, href);
	}

	const emails = [
		{ art: 'card-padlock', title: 'Password resets', body: 'A reset link the moment someone asks, ahead of any campaign in the queue.' },
		{ art: 'card-shield', title: 'Email verification', body: 'Confirm a new address before the account goes live.' },
		{ art: 'card-document', title: 'Payment confirmations', body: 'Receipts and invoices, sent when the payment clears.' },
		{ art: 'card-bell', title: 'Product notifications', body: 'Comments, invites, alerts: whatever your app needs to say.' },
		{ art: 'card-mailbox', title: 'Onboarding emails', body: 'A welcome on sign-up, and the next email whenever your app decides.' },
		{ art: 'card-megaphone', title: 'Newsletters and campaigns', body: 'Updates and launches to your whole list, from the same account.', tone: 'forest' as const }
	];

	const growth = [
		{ title: 'Test without DNS', body: 'A sandbox key sends to your own inbox from a pre-verified domain, so you can build before you own a domain.' },
		{ title: 'Then use your domain', body: 'Add the records Lettr shows you, or let Cloudflare add them, and switch to a live key.' },
		{ title: 'Hand the copy over', body: 'Teammates edit templates in a drag-and-drop editor. Your code sends by template, so no redeploys.' },
		{ title: 'See every send', body: 'Each email has a record: accepted, delivered, opened or bounced, and why.' }
	];

	const shortcuts = [
		{ href: docsLinks.supabase, title: 'Supabase Auth', body: 'Point Supabase at Lettr over SMTP, and sign-up and reset emails come from your domain. No code.' },
		{ href: docsLinks.nextjs, title: 'Next.js', body: 'Send from an App Router route with the Node.js SDK.' },
		{ href: docsLinks.serverless, title: 'Vercel and Cloudflare', body: 'Send from serverless functions over the HTTP API.' }
	];

	const builderFaqs = [
		{
			question: 'Do I need to know how to code?',
			answer:
				"A little helps. If you build with a coding agent like Claude Code or Cursor, paste our setup prompt and it does the integration; you add a few DNS records when you're ready to use your own domain. If your app runs on Supabase Auth, its emails can go through Lettr with no code at all.",
			links: [{ label: 'Supabase guide', href: docsLinks.supabase }]
		},
		{
			question: 'Is Lettr only for small projects?',
			answer:
				'No. The same account handles product email and campaigns as you grow, with logs, webhooks, separate sending domains and a team that can edit templates without you. Published plans run to 1 million emails a month, with custom terms above that.',
			links: [{ label: 'Pricing', href: '/pricing/' }]
		},
		{
			question: 'What does the free plan include?',
			answer:
				'3,000 emails a month (up to 100 a day) and 500 marketing contacts, with no card. Paid plans start at $15 a month for 50,000 emails.',
			links: [{ label: 'Free email API', href: '/free-email-api/' }]
		},
		{
			question: 'Can I send a newsletter too?',
			answer:
				'Yes. Build it in the same editor, pick a list or segment, and send now or schedule it. Campaigns are billed per stored contact, and they run on their own queue, so they never hold up a password reset.',
			links: [{ label: 'Email marketing', href: '/email-marketing/' }]
		},
		{
			question: 'Where do I put the API key?',
			answer:
				'On the server, in an environment variable such as LETTR_API_KEY. Never in client code, a public repo or a no-code front end. The setup prompt tells your agent the same.'
		}
	];

	const related = [
		{ href: '/ai/', title: 'Lettr for AI agents', body: 'The MCP server, headless access and the limits an agent works within.' },
		{ href: '/email-api/', title: 'Email API', body: 'REST, SMTP and SDKs for the emails your app sends.' },
		{ href: '/platform/templates/', title: 'Visual editor', body: 'Drag-and-drop templates your whole team can edit.' },
		{ href: '/pricing/', title: 'Pricing', body: 'Per email for product email, per contact for campaigns.' }
	];
</script>

{#snippet sectionHead(id: string, title: string, lead: string)}
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 {id} class="type-h2 m-0 text-surface">{title}</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">{lead}</p>
	</div>
{/snippet}

<Seo title="Email for your app: resets, receipts and newsletters | Lettr" description={metaDescription} ogDescription={metaDescription} />

<svelte:head>
	{@html jsonLdScript(productPageJsonLd({ path: '/builders/', name: 'Lettr for builders', description: metaDescription }))}
</svelte:head>

<section aria-labelledby="builders-title" class="pt-page pb-10">
	<div class="flex flex-col items-start gap-6">
		<h1 id="builders-title" class="m-0 flex flex-col items-start type-display text-surface">
			Email for whatever
			<span class="type-accent text-primary">you're building.</span>
		</h1>
		<p class="-mt-2 max-w-[560px] type-lead text-surface">
			Password resets, receipts and newsletters for your app, from one account. Set it up yourself, or hand the job to
			your coding agent. Free for 3,000 emails a month.
		</p>
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('builders_hero', 'Start free', registerHref)}>Start free</Button>
			<CopySetupPromptButton placement="builders_hero" />
		</div>
		<p class="m-0 text-sm text-muted">No card. Test with a sandbox key before you touch DNS.</p>
	</div>
</section>

<section aria-labelledby="emails-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead('emails-heading', 'What will your app send?', 'The emails almost every app needs, and the ones you send to grow it.')}
	<PointCards cards={emails} columns={3} label="Emails you can send with Lettr" padded={false} />
</section>

<AgentCards {registerHref} placement="builders_agent_cards" />

<section aria-labelledby="shortcuts-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead('shortcuts-heading', 'Already on a stack?', 'Guides for the tools builders reach for first.')}
	<ul class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each shortcuts as link (link.href)}
			<li class="flex">
				<a href={link.href} target="_blank" rel="noopener noreferrer" class="group flex w-full flex-col gap-2 bg-white p-6 transition-colors hover:bg-white/70 md:p-8">
					<span class="type-h6 flex items-center justify-between gap-4 text-surface">
						{link.title}
						<ArrowRightIcon size={18} class="shrink-0 text-primary transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
					</span>
					<span class="text-base leading-[1.6] text-subtle">{link.body}</span>
				</a>
			</li>
		{/each}
	</ul>
</section>

<section aria-labelledby="growth-heading" class="section-y flex flex-col gap-10">
	{@render sectionHead('growth-heading', 'Starts small. Stays put.', 'The setup you do this weekend is the one you keep when real users show up.')}
	<ol class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-4">
		{#each growth as step, i (step.title)}
			<li class="flex flex-col gap-6 bg-white p-6 md:p-8">
				<span class="type-h3 text-primary" aria-hidden="true">{i + 1}</span>
				<div class="flex flex-col gap-2">
					<h3 class="type-h6 m-0 text-surface">{step.title}</h3>
					<p class="m-0 text-base leading-[1.6] text-subtle">{step.body}</p>
				</div>
			</li>
		{/each}
	</ol>
</section>

<SetupPromptForAgents />

<InvoiceSection heading="What does it cost?" />

<FaqSection items={builderFaqs} heading="Builder questions." placement="builders" />

<section aria-labelledby="related-heading" class="section-y flex flex-col gap-10">
	<h2 id="related-heading" class="type-h2 m-0 text-surface">Keep going.</h2>
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-4">
		{#each related as link (link.href)}
			<li class="flex">
				<a href={link.href} class="group flex w-full flex-col gap-2 bg-white p-6 transition-colors hover:bg-white/70 md:p-8">
					<span class="type-h6 flex items-center justify-between gap-4 text-surface">
						{link.title}
						<ArrowRightIcon size={18} class="shrink-0 text-primary transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
					</span>
					<span class="text-base leading-[1.6] text-subtle">{link.body}</span>
				</a>
			</li>
		{/each}
	</ul>
</section>
