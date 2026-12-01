<script lang="ts">
	// The record band's product object, focused on error tracking (owner request, 1 Dec): a message
	// log with report filters, and the bounced send opened to show what happened and what Lettr did.
	// Simplified from the app's Events views; illustrative data. Suppressing an address after a hard
	// bounce is in the strategy session's approved copy ("bounces and complaints suppressed automatically").
	const filters = [
		{ label: 'All', count: 4 },
		{ label: 'Delivered', count: 2 },
		{ label: 'Opened', count: 1 },
		{ label: 'Bounced', count: 1, active: true }
	];

	const rows = [
		{ to: 'ana@example.com', subject: 'Reset your password', status: 'Opened', time: '10:47' },
		{ to: 'tom@example.com', subject: 'Your receipt', status: 'Delivered', time: '10:44' },
		{ to: 'old@example.com', subject: 'Welcome to Acme', status: 'Bounced', time: '10:41' },
		{ to: 'mia@example.com', subject: "You're invited", status: 'Delivered', time: '10:39' }
	];

	const bounce = [
		{ key: 'Type', value: 'Hard bounce' },
		{ key: 'Reason', value: '550 5.1.1 Mailbox does not exist', code: true },
		{ key: 'Action', value: 'Address suppressed. Future sends to it are skipped.' }
	];
</script>

<div class="flex h-full flex-col bg-white" data-markdown="skip" aria-hidden="true">
	<div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-hairline px-6 py-4">
		<span class="font-heading text-base text-surface">Messages</span>
		<div class="flex flex-wrap gap-1">
			{#each filters as f (f.label)}
				<span
					class="flex items-center gap-1.5 px-2.5 py-1 text-xs {f.active
						? 'bg-primary-strong font-semibold text-white'
						: 'bg-inset text-subtle'}"
				>
					{f.label}<span class="tabular-nums {f.active ? 'text-white/80' : 'text-subtle/70'}">{f.count}</span>
				</span>
			{/each}
		</div>
	</div>

	{#each rows as row (row.to)}
		{@const bounced = row.status === 'Bounced'}
		<div class="border-b border-l-[3px] border-hairline pr-6 pl-[21px] last:border-b-0 {bounced ? 'border-l-primary bg-primary-soft py-5' : 'border-l-transparent py-4'}">
			<div class="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_104px_44px]">
				<span class="truncate text-sm {bounced ? 'font-semibold text-surface' : 'text-surface'}">{row.to}</span>
				<span class="truncate text-sm text-subtle max-sm:hidden">{row.subject}</span>
				{#if bounced}
					<span class="flex w-fit items-center gap-1.5 bg-primary-strong px-2 py-0.5 text-xs font-semibold text-white">
						<span class="size-1.5 bg-white"></span>Bounced
					</span>
				{:else}
					<span class="flex items-center gap-2 text-sm text-live"><span class="size-2 shrink-0 bg-live"></span>{row.status}</span>
				{/if}
				<span class="text-right text-sm text-subtle tabular-nums max-sm:hidden">{row.time}</span>
			</div>
			{#if bounced}
				<dl class="m-0 mt-4 grid gap-2 border-t border-primary/20 pt-4">
					{#each bounce as b (b.key)}
						<div class="grid grid-cols-[64px_1fr] gap-4 text-sm">
							<dt class="text-subtle">{b.key}</dt>
							<dd class="m-0 {b.code ? 'font-code text-primary-strong' : 'text-surface'}">{b.value}</dd>
						</div>
					{/each}
				</dl>
			{/if}
		</div>
	{/each}
</div>
