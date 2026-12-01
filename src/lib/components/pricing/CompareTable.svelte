<script lang="ts">
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import XIcon from 'phosphor-svelte/lib/XIcon';
	import { comparisonRows } from '$lib/data/pricing';

	const heads = ['Free', 'Pro', 'Business', 'Enterprise'];
</script>

<section aria-labelledby="compare-heading" class="bg-white p-6 md:p-8">
	<div class="mb-6 flex items-baseline justify-between gap-3">
		<h3 id="compare-heading" class="type-h3 m-0 text-surface">Transactional</h3>
		<span class="text-xs text-subtle lg:hidden" data-markdown="skip">Swipe to compare</span>
	</div>

	<div class="-mx-6 overflow-x-auto px-6 md:-mx-8 md:px-8">
		<table aria-label="Plan comparison" class="w-full min-w-[640px] border-collapse text-left">
			<thead>
				<tr>
					<th scope="col" class="w-[24%] pb-3.5 text-sm font-normal text-subtle">Feature</th>
					{#each heads as head}
						<th scope="col" class="pb-3.5 text-center text-sm leading-5 {head === 'Pro' ? 'font-bold text-primary' : 'font-normal text-subtle'}">{head}</th>
					{/each}
				</tr>
			</thead>
			<tbody>
				{#each comparisonRows as row}
					<tr class="border-t border-hairline">
						<th scope="row" class="py-3.5 pr-4 text-sm font-semibold text-surface">{row.feature}</th>
						{#each row.values as value}
							<td class="py-3.5 text-center text-sm text-subtle">
								{#if value === true}
									<CheckIcon size={16} weight="bold" class="inline text-primary" aria-label="Included" />
								{:else if value === false}
									<XIcon size={16} class="inline text-border" aria-label="Not included" />
								{:else}
									{value}
								{/if}
							</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</section>
