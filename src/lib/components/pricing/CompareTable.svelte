<script lang="ts">
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import XIcon from 'phosphor-svelte/lib/XIcon';
	import { comparisonGroups } from '$lib/data/pricing';

	/*
	 * What each plan includes (redesign, Dec 2026). Every account sends transactional email and runs
	 * campaigns from the free tier up, so one table covers both, grouped like the calculator's lines:
	 * transactional in pink, marketing in green, then team and support.
	 */
	const heads = ['Free', 'Pro', 'Business', 'Enterprise'];
	const dot = { emails: 'bg-primary', campaigns: 'bg-green', team: '' };
	const check = { emails: 'text-primary', campaigns: 'text-green', team: 'text-primary' };
</script>

<section aria-label="Plan comparison" class="bg-white p-6 md:p-8">
	<p class="m-0 mb-4 text-xs text-subtle lg:hidden" data-markdown="skip">Swipe to compare</p>

	<div class="-mx-6 overflow-x-auto px-6 md:-mx-8 md:px-8">
		<table aria-label="Plan comparison" class="w-full min-w-[640px] border-collapse text-left">
			<thead>
				<tr>
					<th scope="col" class="w-[28%] pb-3.5 text-sm font-normal text-subtle">Feature</th>
					{#each heads as head (head)}
						<th scope="col" class="pb-3.5 text-center text-sm leading-5 {head === 'Pro' ? 'font-bold text-primary' : 'font-normal text-subtle'}">{head}</th>
					{/each}
				</tr>
			</thead>
			{#each comparisonGroups as group, g (group.id)}
				<tbody>
					<tr>
						<th scope="colgroup" colspan={heads.length + 1} class="pb-4 text-left font-normal {g === 0 ? 'pt-6' : 'pt-10'}">
							<span class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
								<span class="type-h5 flex items-center gap-3 text-surface">
									{#if dot[group.id]}<span class="size-2 shrink-0 {dot[group.id]}" aria-hidden="true"></span>{/if}
									{group.title}
								</span>
								{#if group.note}<span class="text-sm text-subtle">{group.note}</span>{/if}
							</span>
						</th>
					</tr>
					{#each group.rows as row (row.feature)}
						<tr class="border-t border-hairline">
							<th scope="row" class="py-3.5 pr-4 text-sm font-semibold text-surface">{row.feature}</th>
							{#each row.values as value, i (i)}
								<td class="py-3.5 text-center text-sm text-subtle">
									{#if value === true}
										<CheckIcon size={16} weight="bold" class="inline {check[group.id]}" aria-label="Included" />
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
			{/each}
		</table>
	</div>
</section>
