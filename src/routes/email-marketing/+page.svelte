<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import CampaignEditorPreview from '$lib/components/CampaignEditorPreview.svelte';
	import PointCards from '$lib/components/home/PointCards.svelte';
	import InvoiceSection from '$lib/components/home/InvoiceSection.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import { campaignSteps, contactPaths, marketingFacts, marketingFaqs, notYet } from '$lib/data/emailMarketing';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { productPageJsonLd } from '$lib/utils/pageJsonLd';

	/*
	 * /email-marketing/ on the redesign system (Dec 2026), from the page matrix ("Change the copy, pick
	 * a segment, send. No ticket needed", honest scope) and the growth review of 2 Dec: pricing high,
	 * because "See pricing" is the most clicked button and /pricing/ the most common next page; the
	 * questions people search for (multilingual campaigns, campaigns from Claude or ChatGPT, both email
	 * types on one account) as sections and FAQ; automations, forms and A/B tests named as not there yet.
	 * Facts: $lib/data/emailMarketing. Both hero buttons keep the campaigns_hero placement.
	 * Owner review (2 Dec): green throughout, the hero on forest with the larger campaign editor peeking
 * from its bottom edge, and the facts as a horizontal card under it.
 * SEO data: the description is growth's wording, approved by the owner on 2 Dec 2026 (drops the
 * unbuilt "automations"); the title swaps its long dash for "|" (owner OK, same day); the JSON-LD name is unchanged.
	 */
	const metaDescription =
		'Run marketing campaigns from the same platform as your transactional email: drag-and-drop editor, contact lists, segments and multilingual sends.';

	// Campaigns are the green side of the brand (owner, 2 Dec 2026): sections set the primary tokens to
	// the campaign greens. The pricing calculator keeps crimson, since its first slider is transactional.
	const green =
		'--color-primary: var(--color-green); --color-primary-strong: var(--color-green); --color-primary-soft: var(--color-mint); --color-primary-outline: var(--color-mint-outline)';

	let registerHref = $state(registerUrl);

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);
	});

	function trackCta(placement: string, label: string, href: string, variant: 'primary' | 'secondary') {
		const external = /^https?:\/\//.test(href) && !href.startsWith('https://app.lettr.com');
		void capturePosthogEvent('cta_clicked', { placement, label, href, variant, destination_type: external ? 'external' : 'internal' });
		if (variant === 'primary') trackSignupClick(placement, href);
	}

	const features = [
		{ tone: 'forest' as const, art: 'card-megaphone', title: 'Campaigns', body: 'One-off or scheduled sends to all contacts, a list or a segment.' },
		{ tone: 'forest' as const, art: 'card-folder-green', title: 'Segments that update themselves', body: 'Rules on status, lists, topics and your own properties, checked again at send time.' },
		{ tone: 'forest' as const, art: 'card-document-green', title: 'One editor for every email', body: 'The same drag-and-drop editor as your app email, with synced headers and footers.' },
		{ tone: 'forest' as const, art: 'card-bell-green', title: 'Topics and preferences', body: 'People choose what they get, pause for 30 days or leave, on a page in 18 languages.' },
		{ tone: 'forest' as const, art: 'card-chart-green', title: 'A report per campaign', body: 'Deliveries, opens, clicks, bounces and unsubscribes, and who did what.' },
		{ tone: 'forest' as const, art: 'card-shield-green', title: 'Unsubscribes handled', body: 'One-click unsubscribe headers and an unsubscribe link in every campaign.' }
	];

	const different = [
		{
			title: 'One campaign, every language',
			body: 'Each contact gets the version in their language, with its own subject line. No duplicate lists, no copy per language.',
			href: '/platform/multilingual-campaigns/',
			link: 'Multilingual campaigns'
		},
		{
			title: 'Run it from Claude or ChatGPT',
			body: 'Through Lettr’s MCP server an assistant can send, schedule and report on your campaigns, and manage contacts and segments.',
			href: '/platform/mcp/',
			link: 'Lettr MCP server'
		},
		{
			title: 'App email and campaigns, one account',
			body: 'Password resets and newsletters from one account and one invoice. Campaigns go through their own queue, so resets never wait.',
			href: '/email-api/',
			link: 'Email API'
		}
	];

	const related = [
		{ href: '/platform/templates/', title: 'Visual editor', body: 'The drag-and-drop editor your campaigns are built in.' },
		{ href: '/platform/multilingual-campaigns/', title: 'Multilingual campaigns', body: 'Send one campaign in every contact’s language.' },
		{ href: '/platform/analytics/', title: 'Analytics and logs', body: 'Delivery and engagement for every email you send.' },
		{ href: '/platform/mcp/', title: 'MCP server', body: 'Run Lettr from Claude, ChatGPT or Cursor.' },
		{ href: '/compare/mailerlite-alternatives/', title: 'MailerLite alternatives', body: 'Five tools compared for teams that also send from their app.' },
		{ href: '/pricing/', title: 'Pricing', body: 'Emails per send, campaigns per stored contact, one invoice.' }
	];
</script>

<Seo
	title="Email Marketing & Campaigns | Lettr"
	description={metaDescription}
	ogDescription="Run marketing campaigns from the same platform that sends your transactional email."
/>

<svelte:head>
	{@html jsonLdScript(
		productPageJsonLd({
			path: '/email-marketing/',
			name: 'Email Marketing & Campaigns',
			description: metaDescription
		})
	)}
</svelte:head>

<!-- The hero as a full-width forest band (owner, 2 Dec 2026: dark ground, the homepage's bright
     marketing green for the accents), from right under the navigation, with the campaign editor rising
     from its bottom edge, cropped by it. The green button keeps white text (owner: it reads more
     naturally than dark text, despite the lower measured contrast). -->
<section aria-labelledby="marketing-title" class="relative overflow-hidden bleed bg-forest pt-page" style={green}>
	<!-- The marketing mark from the homepage's Marketing card, huge and faint in the empty right half,
	     behind the editor (owner, 2 Dec 2026). Hidden on phones, where it would sit behind the copy. -->
	<svg
		viewBox="-67 -67 150 150"
		class="pointer-events-none absolute top-24 left-1/2 hidden size-[640px] translate-x-[8%] opacity-[0.14] md:block lg:size-[760px]"
		aria-hidden="true"
	>
		<path
			d="M8 45.5L-29.5 83-67 45.5-29.5 8 8 45.5ZM83 45.5L45.5 83 8 45.5 45.5 8 83 45.5ZM8-29.5L-29.5 8-67-29.5-29.5-67 8-29.5ZM83-29.5L45.5 8 8-29.5 45.5-67 83-29.5Z"
			fill="var(--color-green)"
		/>
	</svg>
	<div class="relative mx-auto flex max-w-page flex-col px-6">
		<div class="flex flex-col items-start gap-6">
			<h1 id="marketing-title" class="m-0 flex flex-col items-start type-display text-white">
				Email marketing for SaaS,
				<span class="type-accent text-green">sent by your team.</span>
			</h1>
			<p class="-mt-2 max-w-[600px] type-lead text-white/80">
				Lettr sends your product’s transactional email and your team’s campaigns from one account. Change the copy,
				pick a segment, send. No ticket for a developer.
			</p>
			<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
				<Button size="lg" href={registerHref} onclick={() => trackCta('campaigns_hero', 'Start free', registerHref, 'primary')}>
					Start free
				</Button>
				<Button size="lg" variant="ghost" href="#pricing" onclick={() => trackCta('campaigns_hero', 'See pricing', '#pricing', 'secondary')}>
					See pricing
				</Button>
			</div>
			<p class="m-0 text-sm text-white/60">500 contacts free, no card. Unlimited campaigns.</p>
		</div>
		<!-- Cropped through the product screenshot at every width, never through a line of text (owner). -->
		<div class="mt-12 h-[290px] overflow-hidden sm:h-[340px] md:mt-16 lg:h-[350px]">
			<div class="w-full select-none" role="img" aria-label="Preview of the Lettr campaign editor: a product update for a segment, in three languages">
				<CampaignEditorPreview />
			</div>
		</div>
	</div>
</section>

<!-- The facts as one horizontal card under the hero. -->
<section aria-labelledby="facts-heading" class="mt-2 flex flex-col gap-6 bg-white p-6 md:p-8" style={green}>
	<h2 id="facts-heading" class="type-h4 m-0 text-surface">At a glance.</h2>
	<dl class="m-0 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
		{#each marketingFacts as fact (fact.term)}
			<div class="flex flex-col gap-1 border-t border-hairline pt-4">
				<dt class="text-sm text-subtle">{fact.term}</dt>
				<dd class="m-0 text-base leading-[1.5] text-surface">{fact.value}</dd>
			</div>
		{/each}
	</dl>
</section>

<InvoiceSection heading="What does it cost?" />

<section aria-labelledby="how-heading" class="section-y flex flex-col gap-10" style={green}>
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="how-heading" class="type-h2 m-0 text-surface">How does a campaign go out?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Three steps in the dashboard, and nobody writes code.</p>
	</div>
	<ol class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each campaignSteps as step, i (step.title)}
			<li class="flex flex-col gap-6 bg-white p-6 md:p-8">
				<span class="type-h3 text-primary" aria-hidden="true">{i + 1}</span>
				<div class="flex flex-col gap-2">
					<h3 class="type-h5 m-0 text-surface">{step.title}</h3>
					<p class="m-0 text-base leading-[1.6] text-subtle">{step.body}</p>
				</div>
			</li>
		{/each}
	</ol>
</section>

<section aria-labelledby="features-heading" class="section-y flex flex-col gap-10" style={green}>
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="features-heading" class="type-h2 m-0 text-surface">What do you get?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">What a SaaS team needs to send product news and newsletters.</p>
	</div>
	<PointCards cards={features} columns={3} label="Email marketing features" padded={false} />
</section>

<section aria-labelledby="different-heading" class="section-y flex flex-col gap-10" style={green}>
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="different-heading" class="type-h2 m-0 text-surface">What can it do that a newsletter tool can’t?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Three things teams ask about most.</p>
	</div>
	<ul class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each different as item (item.title)}
			<li class="flex flex-col gap-4 bg-white p-6 md:p-8">
				<h3 class="type-h5 m-0 text-surface">{item.title}</h3>
				<p class="m-0 flex-1 text-base leading-[1.6] text-subtle">{item.body}</p>
				<a href={item.href} class="self-start text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface">{item.link}</a>
			</li>
		{/each}
	</ul>
</section>

<section aria-labelledby="contacts-heading" class="section-y flex flex-col gap-10" style={green}>
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="contacts-heading" class="type-h2 m-0 text-surface">How do contacts get in?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">From your old tool, from your app, and from people choosing for themselves.</p>
	</div>
	<ul class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each contactPaths as path (path.title)}
			<li class="flex flex-col gap-4 bg-white p-6 md:p-8">
				<h3 class="type-h5 m-0 text-surface">{path.title}</h3>
				<p class="m-0 flex-1 text-base leading-[1.6] text-subtle">{path.body}</p>
				<a
					href={path.href}
					target="_blank"
					rel="noopener noreferrer"
					class="self-start text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface"
				>
					{path.link}
				</a>
			</li>
		{/each}
	</ul>
</section>

<section aria-labelledby="notyet-heading" class="section-y">
	<div class="flex flex-col gap-8 bg-forest p-6 md:p-10">
		<div class="flex flex-col gap-3 md:gap-4">
			<h2 id="notyet-heading" class="type-h2 m-0 max-w-[640px] text-white">What isn’t there yet?</h2>
			<p class="type-lead m-0 max-w-measure text-white/75">If you need these today, a dedicated marketing tool fits better for now.</p>
		</div>
		<ul class="m-0 flex list-none flex-col gap-3 p-0">
			{#each notYet as item (item)}
				<li class="flex items-baseline gap-3 text-base leading-[1.6] text-white/85">
					<span class="size-2 shrink-0 translate-y-[-1px] bg-white/40" aria-hidden="true"></span>
					{item}
				</li>
			{/each}
		</ul>
	</div>
</section>

<section aria-labelledby="related-heading" class="section-y flex flex-col gap-10" style={green}>
	<h2 id="related-heading" class="type-h2 m-0 text-surface">Keep exploring.</h2>
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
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

<div style={green}>
	<FaqSection items={marketingFaqs} heading="Email marketing questions." placement="email_marketing" />
</div>
