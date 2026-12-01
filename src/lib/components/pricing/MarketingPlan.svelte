<script lang="ts">
	import { marketingFeatures, marketingSteps } from '$lib/data/pricing';

	// What marketing includes, beside the transactional comparison on /pricing/ (redesign, Dec 2026).
	// One plan priced by stored contacts, so a card instead of a table; numbers from $lib/data/pricing.
	const [free, first] = marketingSteps;
</script>

<section aria-labelledby="marketing-plan-heading" class="flex flex-col gap-6 bg-white p-6 md:p-8 lg:flex-row lg:justify-between lg:gap-12">
	<div class="flex flex-col gap-4 lg:max-w-[440px]">
		<h3 id="marketing-plan-heading" class="type-h3 m-0 text-surface">Marketing</h3>
		<p class="m-0 text-base leading-[1.6] text-subtle">
			Priced by stored contacts: free up to {free.volume}, then from {first.price} a month for {first.volume}. Every tier
			includes unlimited campaigns.
		</p>
	</div>
	<ul class="m-0 flex list-none flex-col gap-3 border-t border-hairline p-0 pt-6 lg:min-w-[280px] lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
		{#each marketingFeatures as feature (feature)}
			<li class="flex items-center gap-3 text-sm text-surface">
				<span class="size-2 shrink-0 bg-green" aria-hidden="true"></span>
				{feature}
			</li>
		{/each}
	</ul>
</section>
