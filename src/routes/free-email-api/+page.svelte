<script lang="ts">
	import { onMount } from 'svelte';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import CodeSwitcher from '$lib/components/home/CodeSwitcher.svelte';
	import PointCards from '$lib/components/home/PointCards.svelte';
	import InvoiceSection from '$lib/components/home/InvoiceSection.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import { freeFacts, freeFaqs, freeIncluded, freeSteps, limitCompare, sesCompare } from '$lib/data/freeEmailApi';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { productPageJsonLd } from '$lib/utils/pageJsonLd';
	import type { PageProps } from './$types';

	/*
	 * /free-email-api/ on the redesign system (Dec 2026), built like the other product pages. Owns the
	 * "free" modifier (free email API, email API free tier, no credit card), which /email-api/ leaves
	 * to it, and answers what people and AI agents ask first: is it really free, what's included,
	 * what happens at the limit, is there an approval step, and how it compares with the SES free
	 * tier. Facts: $lib/data/freeEmailApi. Signup clicks keep the free_api_hero placement.
	 */
	let { data }: PageProps = $props();

	const metaDescription =
		'A free email API with no credit card: 3,000 emails a month by REST API, SDK or SMTP, with SPF, DKIM and DMARC included. A plan, not a trial.';

	const docsHref = 'https://docs.lettr.com/introduction';
	let registerHref = $state(registerUrl);

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);
	});

	function trackCta(placement: string, label: string, href: string, variant: 'primary' | 'secondary') {
		const external = /^https?:\/\//.test(href) && !href.startsWith('https://app.lettr.com');
		void capturePosthogEvent('cta_clicked', { placement, label, href, variant, destination_type: external ? 'external' : 'internal' });
		if (variant === 'primary') trackSignupClick(placement, href);
	}

	const related = [
		{ href: '/email-api/', title: 'Email API', body: 'Everything the API does, from SDKs to webhooks.' },
		{ href: '/smtp-relay/', title: 'SMTP relay', body: 'Send from any app or framework with four settings.' },
		{ href: '/pricing/', title: 'Pricing', body: 'Every plan, and what changes when you upgrade.' },
		{ href: '/blog/free-smtp-servers/', title: 'Free SMTP servers', body: 'Free SMTP options compared, Lettr included.' },
		{ href: '/blog/best-transactional-email-services/', title: 'Best transactional email services', body: 'How the main providers compare.' },
		{ href: '/compare/aws-ses-alternatives/', title: 'Amazon SES alternatives', body: 'Options for teams moving off SES.' }
	];
</script>

<Seo title="Free Email API: 3,000 Emails a Month, No Credit Card | Lettr" description={metaDescription} ogDescription={metaDescription} />

<svelte:head>
	{@html jsonLdScript(
		productPageJsonLd({
			path: '/free-email-api/',
			name: 'Free Email API',
			description: metaDescription
		})
	)}
</svelte:head>

<section aria-labelledby="free-title" class="pt-page pb-10">
	<div class="flex flex-col items-start gap-6">
		<h1 id="free-title" class="m-0 flex flex-col items-start type-display text-surface">
			Free email API
			<span class="type-accent text-primary">for your first 3,000 emails a month.</span>
		</h1>
		<p class="-mt-2 max-w-[560px] type-lead text-surface">
			Send up to 3,000 emails a month by REST API, SDK or SMTP, with no credit card and no end date. It's a
			plan, not a trial.
		</p>
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('free_api_hero', 'Get a free API key', registerHref, 'primary')}>
				Get a free API key
			</Button>
			<Button
				size="lg"
				variant="secondary"
				href={docsHref}
				target="_blank"
				rel="noopener noreferrer"
				onclick={() => trackCta('free_api_hero', 'See docs', docsHref, 'secondary')}
			>
				See docs
			</Button>
		</div>
		<p class="m-0 text-sm text-muted">Send to your own inbox with a sandbox key before you touch DNS.</p>
	</div>
</section>

<div class="grid grid-cols-1 gap-2 md:grid-cols-12">
	<section aria-labelledby="request-heading" class="flex min-w-0 flex-col gap-8 bg-surface py-6 pl-6 md:col-span-7 md:py-8 md:pl-8">
		<h2 id="request-heading" class="type-h3 m-0 text-white">Your first email.</h2>
		<!-- Centred in the space under the heading, like the other product pages. -->
		<div class="flex min-w-0 flex-1 items-center">
			<div class="w-full min-w-0">
				<CodeSwitcher tabs={data.sendTabs} label="Send an email" />
			</div>
		</div>
	</section>
	<section aria-labelledby="facts-heading" class="flex flex-col gap-6 bg-white p-6 md:col-span-5 md:p-8">
		<h2 id="facts-heading" class="type-h3 m-0 text-surface">The free plan.</h2>
		<table class="w-full border-collapse text-left text-sm">
			<tbody>
				{#each freeFacts as fact (fact.term)}
					<tr class="border-t border-hairline first:border-t-0">
						<th scope="row" class="w-[104px] py-3 pr-4 align-top font-normal text-subtle">{fact.term}</th>
						<td class="py-3 align-top text-surface [overflow-wrap:anywhere]">{fact.value}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</section>
</div>

<section aria-labelledby="included-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-4">
		<h2 id="included-heading" class="type-h2 m-0 text-surface">What do you get for free?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">The same product as the paid plans, with a lower limit.</p>
	</div>
	<PointCards cards={freeIncluded} columns={3} label="Included on the free plan" padded={false} />
</section>

<section aria-labelledby="key-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-4">
		<h2 id="key-heading" class="type-h2 m-0 text-surface">How do you get a free API key?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Three steps, and you can send a test email after the second.</p>
	</div>
	<ol class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each freeSteps as step, i (step.title)}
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

<section aria-labelledby="limit-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-4">
		<h2 id="limit-heading" class="type-h2 m-0 text-surface">What happens when you hit the limit?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">On the free plan sending stops, so there's never a surprise bill. On paid plans it never stops.</p>
	</div>
	<div class="grid gap-2 md:grid-cols-2">
		{#each limitCompare as side (side.plan)}
			<div class="flex flex-col gap-6 bg-white p-6 md:p-8">
				<h3 class="type-h5 m-0 text-surface">{side.plan}</h3>
				<ul class="m-0 flex list-none flex-col gap-3 p-0">
					{#each side.points as point (point)}
						<li class="flex items-start gap-3 text-base text-surface">
							<span class="mt-2.5 size-2 shrink-0 {side.tone}" aria-hidden="true"></span>
							{point}
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>

<section aria-labelledby="ses-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-4">
		<h2 id="ses-heading" class="type-h2 m-0 text-surface">How does it compare to the AWS SES free tier?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Both start at 3,000 emails a month. What happens around that number is different.</p>
	</div>
	<div class="bg-white p-6 md:p-8">
		<p class="m-0 mb-4 text-xs text-subtle lg:hidden" data-markdown="skip">Swipe to compare</p>
		<div class="-mx-6 overflow-x-auto px-6 md:-mx-8 md:px-8">
			<table class="w-full min-w-[560px] border-collapse text-left">
				<thead>
					<tr>
						<th scope="col" class="w-[28%] pb-3.5 text-sm font-normal text-subtle"><span class="sr-only">Feature</span></th>
						<th scope="col" class="pb-3.5 text-sm font-bold text-primary">Lettr free</th>
						<th scope="col" class="pb-3.5 text-sm font-normal text-subtle">AWS SES free tier</th>
					</tr>
				</thead>
				<tbody>
					{#each sesCompare as row (row.feature)}
						<tr class="border-t border-hairline">
							<th scope="row" class="py-3.5 pr-4 align-top text-sm font-semibold text-surface">{row.feature}</th>
							<td class="py-3.5 pr-4 align-top text-sm text-surface">{row.lettr}</td>
							<td class="py-3.5 align-top text-sm text-subtle">{row.ses}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<p class="m-0 mt-6 text-xs text-subtle">From each provider's public documentation, December 2026. AWS and Amazon SES are trademarks of Amazon.com, Inc.</p>
	</div>
</section>

<InvoiceSection heading="What does it cost after the free plan?" />

<section aria-labelledby="related-heading" class="section-y flex flex-col gap-10">
	<h2 id="related-heading" class="type-h2 m-0 text-surface">Keep reading.</h2>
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

<FaqSection items={freeFaqs} heading="Free email API questions." placement="free_api" />
