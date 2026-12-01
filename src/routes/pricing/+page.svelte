<script lang="ts">
	import { onMount } from 'svelte';
	import Seo from '$lib/components/Seo.svelte';
	import ModeTabs from '$lib/components/pricing/ModeTabs.svelte';
	import TransactionalPricing from '$lib/components/pricing/TransactionalPricing.svelte';
	import MarketingPricing from '$lib/components/pricing/MarketingPricing.svelte';
	import CompareTable from '$lib/components/pricing/CompareTable.svelte';
	import PricingTables from '$lib/components/pricing/PricingTables.svelte';
	import EuNote from '$lib/components/pricing/EuNote.svelte';
	import TopolBundle from '$lib/components/pricing/TopolBundle.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import { faqs } from '$lib/data/faqs';
	import type { Mode } from '$lib/data/pricing';
	import { capturePosthogEvent } from '$lib/analytics/posthog';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { productPageJsonLd } from '$lib/utils/pageJsonLd';

	const metaDescription =
		'Transparent Lettr pricing: transactional bills per email, marketing per contact, with a free tier of 3,000 transactional emails a month.';

	let mode: Mode = $state('transactional');

	function handleModeChange(next: Mode) {
		void capturePosthogEvent('pricing_mode_changed', { mode: next });
	}

	onMount(() => {
		// Prerendered page, so the tab is read client-side: /pricing/?plan=marketing opens Marketing
		const plan = new URLSearchParams(window.location.search).get('plan');
		if (plan === 'marketing' || plan === 'transactional') mode = plan;
	});
</script>

<Seo
	title="Email API Pricing – Free to 3,000/mo, Pro from $15 | Lettr"
	description={metaDescription}
	ogDescription="Transactional per email, Marketing per contact. Free tier of 3,000 emails a month."
/>

<svelte:head>
	{@html jsonLdScript(
		productPageJsonLd({
			path: '/pricing/',
			name: 'Pricing',
			description: metaDescription
		})
	)}
</svelte:head>

<!-- The homepage's rules (redesign, Dec 2026): a left-aligned hero with its lead 16px below, then
     one stack of cards on the 8px gutter, 64px section rhythm, and the homepage's FAQ rows. -->
<section class="pt-page pb-10 md:pb-16">
	<div class="flex flex-col items-start gap-4">
		<h1 class="m-0 flex flex-col items-start type-display text-surface">
			Email API pricing
			<span class="type-accent text-primary">that grows with you.</span>
		</h1>
		<p class="m-0 max-w-[534px] type-lead text-surface">Pay per email for transactional. Pay per contact for marketing.</p>
	</div>
</section>

<div class="flex flex-col gap-2">
	<ModeTabs bind:value={mode} onChange={handleModeChange} />

	{#if mode === 'transactional'}
		<TransactionalPricing />
		<CompareTable />
	{:else}
		<MarketingPricing />
	{/if}

	<EuNote />
	<TopolBundle />
</div>

<PricingTables />

<FaqSection items={faqs} heading="Frequently asked questions." placement="pricing" />
