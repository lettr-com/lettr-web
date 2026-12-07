<script lang="ts">
	/* The Logs page as learn/logs/introduction lists its columns. Values are made up. */
	const rows = [
		{ time: '09:41:02', method: 'POST', path: '/api/emails', status: 200, key: 'Production' },
		{ time: '09:40:51', method: 'POST', path: '/api/emails', status: 422, key: 'Production' },
		{ time: '09:38:17', method: 'GET', path: '/api/emails/events', status: 200, key: 'Support tool' },
		{ time: '09:31:44', method: 'PUT', path: '/api/templates/welcome', status: 200, key: 'CI' },
		{ time: '09:30:09', method: 'POST', path: '/api/emails', status: 401, key: 'Old key' }
	];

	const status = (code: number) =>
		code < 300 ? 'border-live/30 bg-live-soft text-live' : 'border-primary/30 bg-[#fdf2f5] text-primary';
</script>

<div data-markdown="skip" class="w-full overflow-hidden border border-border/40 bg-white">
	<table class="w-full border-collapse text-left text-xs">
		<thead>
			<tr class="bg-gray-50 text-muted">
				<th class="px-4 py-2.5 font-normal">Time</th>
				<th class="py-2.5 pr-3 font-normal">Request</th>
				<th class="py-2.5 pr-3 font-normal">Status</th>
				<th class="hidden py-2.5 pr-4 font-normal sm:table-cell">API key</th>
			</tr>
		</thead>
		<tbody>
			{#each rows as row (row.time)}
				<tr class="border-t border-border/20">
					<td class="px-4 py-2.5 font-code text-[11px] text-muted">{row.time}</td>
					<td class="py-2.5 pr-3">
						<span class="font-code text-[11px] text-surface"><span class="text-muted">{row.method}</span> {row.path}</span>
					</td>
					<td class="py-2.5 pr-3"><span class="border px-1.5 py-0.5 font-code text-[11px] {status(row.status)}">{row.status}</span></td>
					<td class="hidden py-2.5 pr-4 text-surface sm:table-cell">{row.key}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
