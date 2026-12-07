<script lang="ts">
	import { onMount } from 'svelte';
	import { error } from '@sveltejs/kit';
	import ArrowLeftIcon from 'phosphor-svelte/lib/ArrowLeftIcon';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRightIcon';
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import { checkedLabel, fillSavings, lettrPrice, maxSavings, priceDifference, providerFaqs, providerList, providerMeta, providers } from '$lib/data/providers';
	import { buildRegisterUrl, registerUrl } from '$lib/utils/utm';
	import { capturePosthogEvent, trackSignupClick } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { productPageJsonLd } from '$lib/utils/pageJsonLd';

	/*
	 * /compare/<provider>/ on the redesign system (Dec 2026). Built from the page matrix row
	 * "honest head-to-head comparisons" and audit 04: who should switch and who should stay comes
	 * first, every fact and price is dated with its source, and the savings line is computed from
	 * the price table on the page, so the two can't disagree. Data: $lib/data/providers.
	 * The bottom CTA keeps the compare_provider_bottom placement growth reports on.
	 */
	let { data } = $props();

	const provider = $derived.by(() => {
		const p = providers[data.provider];
		if (!p) error(404, { message: 'Provider not found' });
		return p;
	});

	const savings = $derived(maxSavings(provider));
	const checked = $derived(checkedLabel(provider.checked));
	const others = $derived(providerList.filter((p) => p.slug !== provider.slug));
	const fill = (text: string) => fillSavings(text, provider);
	const meta = $derived(providerMeta(provider));
	const faqs = $derived(providerFaqs(provider));

	const switching = $derived([
		{ title: 'Create an API key', body: 'A sandbox key sends only to your own inbox, so you can test before any DNS change.' },
		{ title: 'Verify your domain', body: `Add Lettr's DNS records next to ${provider.name}'s. The domain stays yours, and both can send while you test.` },
		{ title: 'Point your app at Lettr', body: 'Swap the API client or the SMTP settings. Rebuild templates in the editor, or keep sending your own HTML.' }
	]);

	const switchLinks = [
		{ label: 'SMTP setup in the docs', href: 'https://docs.lettr.com/quickstart/smtp/introduction' },
		{ label: 'Lettr docs', href: 'https://docs.lettr.com/introduction' },
		{ label: 'Lettr pricing', href: '/pricing/' }
	];

	let registerHref = $state(registerUrl);

	onMount(() => {
		registerHref = buildRegisterUrl(new URL(window.location.href), document.cookie);
	});

	function trackCta(placement: string, label: string, href: string, variant: 'primary' | 'secondary') {
		const external = /^https?:\/\//.test(href) && !href.startsWith('https://app.lettr.com');
		void capturePosthogEvent('cta_clicked', {
			placement,
			label,
			href,
			variant,
			provider_slug: provider.slug,
			destination_type: external ? 'external' : 'internal'
		});
		if (variant === 'primary') trackSignupClick(placement, href, { provider_slug: provider.slug });
	}

	const money = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;
	const volumeLabel = (n: number) => n.toLocaleString('en-US');
</script>

<Seo title={meta.title} description={meta.description} ogTitle="Lettr vs {provider.name}" ogDescription={meta.ogDescription} />

<svelte:head>
	{@html jsonLdScript(
		productPageJsonLd({
			path: `/compare/${provider.slug}/`,
			name: `Lettr vs ${provider.name}`,
			description: meta.description,
			parent: { name: 'Compare', path: '/compare/' }
		})
	)}
</svelte:head>

<section aria-labelledby="compare-title" class="pt-page pb-10">
	<div class="flex flex-col items-start gap-6">
		<a href="/compare/" class="inline-flex items-center gap-1.5 text-sm text-subtle transition-colors hover:text-surface">
			<ArrowLeftIcon size={14} aria-hidden="true" />
			All comparisons
		</a>
		<h1 id="compare-title" class="m-0 flex flex-col items-start type-display text-surface">
			Lettr vs {provider.name}
			<span class="type-accent text-primary">side by side.</span>
		</h1>
		<p class="-mt-2 max-w-[600px] type-lead text-surface">{fill(provider.verdict)}</p>
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('compare_provider_hero', 'Start free', registerHref, 'primary')}>
				Start free
			</Button>
			<Button size="lg" variant="secondary" href="#cost" onclick={() => trackCta('compare_provider_hero', 'Compare prices', '#cost', 'secondary')}>
				Compare prices
			</Button>
		</div>
		<p class="m-0 text-sm text-muted">Facts and prices from both providers' public pages, checked {checked}.</p>
	</div>
</section>

<section aria-labelledby="fit-heading" class="section-y-sm flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="fit-heading" class="type-h2 m-0 text-surface">Should you switch from {provider.name}?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Not always. Here is who each one suits.</p>
	</div>
	<div class="grid gap-2 md:grid-cols-2">
		{#each [{ title: 'Pick Lettr if', items: provider.pickLettr, tone: 'bg-primary' }, { title: `Stay with ${provider.name} if`, items: provider.pickCompetitor, tone: 'bg-surface' }] as side (side.title)}
			<div class="flex flex-col gap-6 bg-white p-6 md:p-8">
				<h3 class="type-h5 m-0 text-surface">{side.title}</h3>
				<ul class="m-0 flex list-none flex-col gap-3 p-0">
					{#each side.items as item (item)}
						<li class="flex items-baseline gap-3 text-base leading-[1.6] text-surface">
							<span class="size-2 shrink-0 translate-y-[-1px] {side.tone}" aria-hidden="true"></span>
							{fill(item)}
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>

<section aria-labelledby="table-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="table-heading" class="type-h2 m-0 text-surface">How do Lettr and {provider.name} compare?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Sending, campaigns and the account around them.</p>
	</div>
	<div class="bg-white p-6 md:p-8">
		<p class="m-0 mb-4 text-xs text-subtle lg:hidden" data-markdown="skip">Swipe to compare</p>
		<div class="-mx-6 overflow-x-auto px-6 md:-mx-8 md:px-8">
			<table class="w-full min-w-[600px] border-collapse text-left">
				<thead>
					<tr>
						<th scope="col" class="w-[24%] pb-3.5 text-sm font-normal text-subtle"><span class="sr-only">Feature</span></th>
						<th scope="col" class="w-[38%] bg-primary/[0.04] px-4 pt-3.5 shadow-[inset_0_2px_0_var(--color-primary)] pb-3.5 text-sm font-bold text-primary">Lettr</th>
						<th scope="col" class="pb-3.5 pl-5 text-sm font-normal text-subtle">{provider.name}</th>
					</tr>
				</thead>
				<tbody>
					{#each provider.rows as row (row.feature)}
						<tr class="border-t border-hairline">
							<th scope="row" class="py-3.5 pr-4 align-top text-sm font-semibold text-surface">{row.feature}</th>
							<td class="bg-primary/[0.04] px-4 py-3.5 align-top text-sm text-surface">{row.lettr}</td>
							<td class="py-3.5 pl-5 align-top text-sm text-subtle">{row.competitor}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<p class="m-0 mt-6 text-xs text-subtle">
			Checked {checked} on
			{#each provider.sources as source, i (source.url)}
				<a href={source.url} target="_blank" rel="noopener noreferrer" class="underline decoration-border underline-offset-2 hover:decoration-surface">{source.label}</a>{i < provider.sources.length - 1 ? ', ' : ''}
			{/each}
			and docs.lettr.com. {provider.name} is a trademark of its owner.
		</p>
	</div>
</section>

<section id="cost" aria-labelledby="cost-heading" class="section-y flex scroll-mt-24 flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="cost-heading" class="type-h2 m-0 text-surface">What does each cost at your volume?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">
			{#if savings > 0}
				Monthly prices for transactional email, billed monthly. Lettr is up to {savings}% cheaper at the volumes below.
			{:else}
				Monthly prices for transactional email, billed monthly.
			{/if}
		</p>
	</div>
	<div class="bg-white p-6 md:p-8">
		<p class="m-0 mb-4 text-xs text-subtle lg:hidden" data-markdown="skip">Swipe to compare</p>
		<div class="-mx-6 overflow-x-auto px-6 md:-mx-8 md:px-8">
			<table class="w-full min-w-[600px] border-collapse text-left">
				<thead>
					<tr>
						<th scope="col" class="w-[24%] pb-3.5 text-sm font-normal text-subtle">Emails a month</th>
						<th scope="col" class="w-[22%] bg-primary/[0.04] px-4 pt-3.5 shadow-[inset_0_2px_0_var(--color-primary)] pb-3.5 text-sm font-bold text-primary">Lettr</th>
						<th scope="col" class="w-[32%] pb-3.5 pl-5 text-sm font-normal text-subtle">{provider.name}</th>
						<th scope="col" class="pb-3.5 text-sm font-normal text-subtle">Difference</th>
					</tr>
				</thead>
				<tbody>
					{#each provider.prices as row (row.volume)}
						{@const diff = priceDifference(row)}
						<tr class="border-t border-hairline">
							<th scope="row" class="py-3.5 pr-4 align-top text-sm font-semibold text-surface">{volumeLabel(row.volume)}</th>
							<td class="bg-primary/[0.04] px-4 py-3.5 align-top text-sm text-surface">{money(lettrPrice(row.volume))}</td>
							<td class="py-3.5 pr-4 pl-5 align-top text-sm text-subtle">
								{row.competitor === null ? 'Custom quote' : money(row.competitor)}
								<span class="block text-xs">{row.plan}</span>
							</td>
							<td class="py-3.5 align-top text-sm {diff !== null && diff > 0 ? 'text-primary' : 'text-subtle'}">
								{#if diff === null}
									Not comparable
								{:else if diff > 0}
									{diff}% less with Lettr
								{:else if diff < 0}
									{Math.abs(diff)}% more with Lettr
								{:else}
									Same price
								{/if}
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<p class="m-0 mt-6 text-xs text-subtle">
			Lettr: Pro and Business plans, extra emails $0.80 per 1,000. {provider.priceNote} Checked {checked}.
			<a href="/pricing/" class="underline decoration-border underline-offset-2 hover:decoration-surface">Lettr pricing</a>
		</p>
	</div>
</section>

<section aria-labelledby="switch-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="switch-heading" class="type-h2 m-0 text-surface">What does switching involve?</h2>
		<p class="type-lead m-0 max-w-measure text-muted-light">Credentials take minutes. Plan a day if you have many templates to move.</p>
	</div>
	<ol class="m-0 grid list-none gap-2 p-0 md:grid-cols-3">
		{#each switching as step, i (step.title)}
			<li class="flex flex-col gap-6 bg-white p-6 md:p-8">
				<span class="type-h3 text-primary" aria-hidden="true">{i + 1}</span>
				<div class="flex flex-col gap-2">
					<h3 class="type-h5 m-0 text-surface">{step.title}</h3>
					<p class="m-0 text-base leading-[1.6] text-subtle">{step.body}</p>
				</div>
			</li>
		{/each}
	</ol>
	<div class="flex flex-wrap gap-x-6 gap-y-2">
		{#each switchLinks as link (link.href)}
			<a
				href={link.href}
				target={link.href.startsWith('http') ? '_blank' : undefined}
				rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
				class="text-sm text-surface underline decoration-border underline-offset-4 hover:decoration-surface"
			>
				{link.label}
			</a>
		{/each}
	</div>
</section>

<section aria-labelledby="others-heading" class="section-y flex flex-col gap-10">
	<h2 id="others-heading" class="type-h2 m-0 text-surface">Other comparisons.</h2>
	<ul class="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
		{#each others as other (other.slug)}
			<li class="flex">
				<a href="/compare/{other.slug}/" class="group flex w-full flex-col gap-2 bg-white p-6 transition-colors hover:bg-white/70 md:p-8">
					<span class="type-h6 flex items-center justify-between gap-4 text-surface">
						Lettr vs {other.name}
						<ArrowRightIcon size={18} class="shrink-0 text-primary transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
					</span>
					<span class="text-base leading-[1.6] text-subtle">{other.tagline}</span>
				</a>
			</li>
		{/each}
		<li class="flex">
			<a href="/compare/aws-ses-alternatives/" class="group flex w-full flex-col gap-2 bg-white p-6 transition-colors hover:bg-white/70 md:p-8">
				<span class="type-h6 flex items-center justify-between gap-4 text-surface">
					Amazon SES alternatives
					<ArrowRightIcon size={18} class="shrink-0 text-primary transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
				</span>
				<span class="text-base leading-[1.6] text-subtle">When SES's setup and tooling cost more than its price saves.</span>
			</a>
		</li>
	</ul>
</section>

<FaqSection items={faqs} heading="Lettr vs {provider.name}: questions." placement="compare_{provider.slug}" />

<section aria-labelledby="try-heading" class="section-y">
	<div class="flex flex-col items-start gap-6 bg-plum p-6 md:p-10">
		<h2 id="try-heading" class="type-h2 m-0 max-w-[560px] text-balance text-white">Try Lettr next to {provider.name}.</h2>
		<p class="type-lead m-0 max-w-[520px] text-pretty text-white/75">
			Free for 3,000 emails a month, no card. Send from a sandbox key first, and keep {provider.name} running until you're sure.
		</p>
		<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
			<Button size="lg" href={registerHref} onclick={() => trackCta('compare_provider_bottom', 'Try Lettr free', registerHref, 'primary')}>
				Try Lettr free
			</Button>
			<Button size="lg" variant="ghost" href="/compare/" onclick={() => trackCta('compare_provider_bottom', 'View all comparisons', '/compare/', 'secondary')}>
				View all comparisons
			</Button>
		</div>
	</div>
</section>
