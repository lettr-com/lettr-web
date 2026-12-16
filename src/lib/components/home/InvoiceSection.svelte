<script lang="ts">
	import PriceCalculator from '$lib/components/pricing/PriceCalculator.svelte';

	// The homepage pricing section (redesign, Dec 2026): the combined calculator, which no competitor
	// shows, under its heading. The same calculator heads /pricing/.
	interface Props {
		/** Replaces the heading. */
		heading?: string;
		/** Where the calculator is tracked from. */
		placement?: string;
	}

	let { heading = 'One invoice.', placement = 'home_pricing' }: Props = $props();
</script>

<section id="pricing" aria-labelledby="pricing-heading" class="section-y flex flex-col gap-10">
	<div class="flex flex-col gap-3 md:gap-4">
		<h2 id="pricing-heading" class="type-h2 m-0 text-balance text-surface">{heading}</h2>
		<p class="type-lead m-0 max-w-measure text-pretty text-muted-light">
			Emails are priced per send, campaigns per stored contact. Unlimited campaigns.
		</p>
	</div>

	<PriceCalculator {placement} link={{ label: 'Compare plans', href: '/pricing/' }} />
</section>
