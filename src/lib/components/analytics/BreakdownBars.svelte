<script lang="ts">
	/* A breakdown by mailbox provider, the way the Analytics breakdown table splits one metric. Made-up shares. */
	const rows = [
		{ name: 'Gmail', share: 46 },
		{ name: 'Outlook', share: 21 },
		{ name: 'Yahoo', share: 9 },
		{ name: 'iCloud', share: 8 },
		{ name: 'Other', share: 16 }
	];
</script>

<div data-markdown="skip" class="flex w-full flex-col gap-4 border border-border/40 bg-white p-5 sm:p-6">
	<div class="flex items-center justify-between text-xs">
		<span class="font-medium text-surface">Accepted, by mailbox provider</span>
		<span class="text-muted">Last 30 Days</span>
	</div>
	<ul class="m-0 flex list-none flex-col gap-3 p-0">
		{#each rows as row, i (row.name)}
			<li class="grid grid-cols-[64px_1fr_36px] items-center gap-3 text-xs">
				<span class="text-surface">{row.name}</span>
				<span class="h-3 bg-gray-100">
					<span class="block h-full {i === 0 ? 'bg-primary' : 'bg-primary/45'}" style:width="{(row.share / 46) * 100}%"></span>
				</span>
				<span class="text-right font-code text-[11px] text-muted">{row.share}%</span>
			</li>
		{/each}
	</ul>
</div>
