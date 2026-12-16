<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import PriceCalculator from '$lib/components/pricing/PriceCalculator.svelte';
	import CompareTable from '$lib/components/pricing/CompareTable.svelte';
	import PointCards from '$lib/components/home/PointCards.svelte';
	import PricingTables from '$lib/components/pricing/PricingTables.svelte';
	import TopolBundle from '$lib/components/pricing/TopolBundle.svelte';
	import FaqSection from '$lib/components/home/FaqSection.svelte';
	import { faqs } from '$lib/data/faqs';
	import { marketingSteps, type PlanKey } from '$lib/data/pricing';
	import { jsonLdScript } from '$lib/utils/jsonLd';
	import { productPageJsonLd } from '$lib/utils/pageJsonLd';

	// Marketing and data as the homepage's illustrated cards: marketing on forest, the EU on plum.
	const [freeContacts, firstContacts] = marketingSteps;
	const cards = [
		{
			art: 'card-megaphone',
			tone: 'forest' as const,
			title: 'Marketing',
			body: `${freeContacts.volume} contacts free, then from ${firstContacts.price}. Unlimited campaigns.`
		},
		{ art: 'card-eu', tone: 'plum' as const, title: 'Data in the EU', body: 'Hosted in the EU and sent from the EU on every plan, processed under the GDPR.', href: '/security/' }
	];

	// The plan the calculator's emails slider is on, highlighted in the table below.
	let plan = $state<PlanKey>('pro');

	const metaDescription =
		'Transparent Lettr pricing: transactional bills per email, marketing per contact, with a free tier of 3,000 transactional emails a month.';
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

<!-- One calculator for both kinds of email (redesign, Dec 2026): two sliders add up to one monthly
     total with one call to action, then what each plan includes, on the homepage's rules. -->
<!-- 40px from the head to the calculator, the system's heading-block-to-content gap. -->
<section aria-labelledby="pricing-title" class="pt-page pb-10">
	<div class="flex flex-col items-start gap-4">
		<h1 id="pricing-title" class="m-0 flex flex-col items-start type-display text-surface">
			Email API pricing
			<span class="type-accent text-primary">that grows with you.</span>
		</h1>
		<p class="m-0 max-w-[534px] type-lead text-surface">
			Pay per email for transactional and per contact<br class="hidden sm:inline" />
			for marketing, on one invoice.
		</p>
	</div>
</section>

<PriceCalculator placement="pricing" link={{ label: 'What each plan includes', href: '#plans' }} bind:plan />

<section id="plans" aria-labelledby="plans-heading" class="section-y flex scroll-mt-28 flex-col gap-10">
	<h2 id="plans-heading" class="type-h2 m-0 text-surface">What each plan includes.</h2>
	<div class="flex flex-col gap-2">
		<CompareTable activePlan={plan} />
		<div class="py-8">
			<PointCards {cards} columns={2} label="Marketing and data" padded={false} />
		</div>
		<TopolBundle />
	</div>
</section>

<PricingTables />

<FaqSection items={faqs} heading="Frequently asked questions." placement="pricing" />
