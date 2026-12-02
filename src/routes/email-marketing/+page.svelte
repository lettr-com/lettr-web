<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import EditorPreview from '$lib/components/EditorPreview.svelte';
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
	 * SEO data (title, description, JSON-LD) is unchanged: it changes only with the owner's OK.
	 */
	const metaDescription =
		'Run marketing campaigns from the same platform as your transactional email: drag-and-drop editor, contact lists, segmentation, and automations.';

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
		{ art: 'card-megaphone', title: 'Campaigns', body: 'One-off or scheduled sends to all contacts, a list or a segment.' },
		{ art: 'card-folder', title: 'Segments that update themselves', body: 'Rules on status, lists, topics and your own properties, checked again at send time.' },
		{ art: 'card-document', title: 'One editor for every email', body: 'The same drag-and-drop editor as your app email, with synced headers and footers.' },
		{ art: 'card-bell', title: 'Topics and preferences', body: 'People choose what they get, pause for 30 days or leave, on a page in 18 languages.' },
		{ art: 'card-chart', title: 'A report per campaign', body: 'Deliveries, opens, clicks, bounces and unsubscribes, and who did what.' },
		{ art: 'card-shield', title: 'Unsubscribes handled', body: 'One-click unsubscribe headers and an unsubscribe link in every campaign.' }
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
	title="Email Marketing & Campaigns — Lettr"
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

<section aria-labelledby="marketing-title" class="pt-page pb-10">
	<div class="flex flex-col items-start gap-6">
		<h1 id="marketing-title" class="m-0 flex flex-col items-start type-display text-surface">
			Email marketing for SaaS,
			<span class="type-accent text-primary">sent by your team.</span>
		</h1>
		<p class="-mt-2 max-w-[600px] type-lead text-surface">
			Lettr sends your product’s transactional email and your team’s campaigns from one account. Change the copy,
			pick a segment, send. No ticket for a developer.
		</p>
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('campaigns_hero', 'Start free', registerHref, 'primary')}>Start free</Button>
			<Button size="lg" variant="secondary" href="#pricing" onclick={() => trackCta('campaigns_hero', 'See pricing', '#pricing', 'secondary')}>
				See pricing
			</Button>
		</div>
		<p class="m-0 text-sm text-muted">500 contacts free, no card. Unlimited campaigns.</p>
	</div>
</section>

<!-- The editor and the facts side by side, on 8px gutters like the other product pages. -->
<div class="grid grid-cols-1 gap-2 md:grid-cols-12">
	<section aria-labelledby="editor-heading" class="flex min-w-0 flex-col gap-8 bg-surface p-6 md:col-span-7 md:p-8">
		<h2 id="editor-heading" class="type-h3 m-0 text-white">Write it in the editor.</h2>
		<div class="flex flex-1 items-center justify-center">
			<div class="w-full max-w-[560px] select-none" role="img" aria-label="Preview of the Lettr drag-and-drop email editor">
				<EditorPreview simple />
			</div>
		</div>
	</section>
	<section aria-labelledby="facts-heading" class="flex flex-col gap-6 bg-white p-6 md:col-span-5 md:p-8">
		<h2 id="facts-heading" class="type-h3 m-0 text-surface">At a glance.</h2>
		<table class="w-full border-collapse text-left text-sm">
			<tbody>
				{#each marketingFacts as fact (fact.term)}
					<tr class="border-t border-hairline first:border-t-0">
						<th scope="row" class="w-[112px] py-3 pr-4 align-top font-normal text-subtle">{fact.term}</th>
						<td class="py-3 align-top text-surface">{fact.value}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</section>
</div>

<InvoiceSection heading="What does it cost?" />

<section aria-labelledby="how-heading" class="section-y flex flex-col gap-10">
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

<section aria-labelledby="features-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="features-heading" class="type-h2 m-0 text-surface">What do you get?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">What a SaaS team needs to send product news and newsletters.</p>
	</div>
	<PointCards cards={features} columns={3} label="Email marketing features" padded={false} />
</section>

<section aria-labelledby="different-heading" class="section-y flex flex-col gap-10">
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

<section aria-labelledby="contacts-heading" class="section-y flex flex-col gap-10">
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
	<div class="flex flex-col gap-8 bg-plum p-6 md:p-10">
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

<section aria-labelledby="related-heading" class="section-y flex flex-col gap-10">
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

<FaqSection items={marketingFaqs} heading="Email marketing questions." placement="email_marketing" />
