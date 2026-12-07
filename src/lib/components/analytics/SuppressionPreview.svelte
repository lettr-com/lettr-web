<script lang="ts">
	/* The Suppressions page as learn/suppressions/suppressions-page lists its columns. Values are made up. */
	const rows = [
		{ address: 'old.inbox@example.com', reason: 'Hard bounce', blocks: 'Both', since: 'Mar 12' },
		{ address: 'sam@example.org', reason: 'Spam complaint', blocks: 'Both', since: 'Mar 9' },
		{ address: 'lee@example.net', reason: 'Unsubscribe', blocks: 'Marketing', since: 'Mar 4' },
		{ address: 'test@yourapp.com', reason: 'Added manually', blocks: 'Transactional', since: 'Feb 27' }
	];
</script>

<div data-markdown="skip" class="w-full overflow-hidden border border-border/40 bg-white">
	<table class="w-full border-collapse text-left text-xs">
		<thead>
			<tr class="bg-gray-50 text-muted">
				<th class="px-4 py-2.5 font-normal">Address</th>
				<th class="py-2.5 pr-3 font-normal">Reason</th>
				<th class="hidden py-2.5 pr-3 font-normal sm:table-cell">Blocks</th>
				<th class="py-2.5 pr-4 font-normal">Since</th>
			</tr>
		</thead>
		<tbody>
			{#each rows as row (row.address)}
				<tr class="border-t border-border/20">
					<td class="max-w-[150px] truncate px-4 py-2.5 text-surface">{row.address}</td>
					<td class="py-2.5 pr-3 whitespace-nowrap text-muted">{row.reason}</td>
					<td class="hidden py-2.5 pr-3 sm:table-cell"><span class="border border-border/40 bg-gray-50 px-1.5 py-0.5 text-[11px] text-surface">{row.blocks}</span></td>
					<td class="py-2.5 pr-4 whitespace-nowrap text-muted">{row.since}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
