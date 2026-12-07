<script lang="ts">
	/*
	 * Product UI for /platform/deliverability/: the records a sending domain publishes, as the domain page
	 * in Lettr lists them (docs.lettr.com, learn/domains/sending-domains). A root domain needs SPF, DKIM
	 * and DMARC; a subdomain swaps SPF for a bounce CNAME. Hosts only: values carry per-domain keys.
	 */
	type Kind = 'root' | 'subdomain';

	const domains: Record<Kind, { name: string; records: { type: string; host: string }[] }> = {
		root: {
			name: 'yourapp.com',
			records: [
				{ type: 'TXT · SPF', host: 'yourapp.com' },
				{ type: 'TXT · DKIM', host: '…._domainkey.yourapp.com' },
				{ type: 'TXT · DMARC', host: '_dmarc.yourapp.com' }
			]
		},
		subdomain: {
			name: 'mail.yourapp.com',
			records: [
				{ type: 'TXT · DKIM', host: '…._domainkey.mail.yourapp.com' },
				{ type: 'TXT · DMARC', host: '_dmarc.mail.yourapp.com' },
				{ type: 'CNAME · Bounce', host: 'mail.yourapp.com' }
			]
		}
	};

	let kind: Kind = $state('root');
	const domain = $derived(domains[kind]);
</script>

<div class="flex flex-col gap-4">
	<div class="flex gap-1 self-start bg-white/10 p-1" role="group" aria-label="Domain type">
		{#each [['root', 'Root domain'], ['subdomain', 'Subdomain']] as [value, label] (value)}
			<button
				type="button"
				class="px-3 py-1.5 text-sm transition-colors {kind === value ? 'bg-white text-surface' : 'text-white/75 hover:text-white'}"
				aria-pressed={kind === value}
				onclick={() => (kind = value as Kind)}
			>
				{label}
			</button>
		{/each}
	</div>
	<div class="bg-white shadow-[0_0_0_1px_var(--color-hairline)]">
		<div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-hairline px-5 py-5 sm:px-8">
			<p class="type-h5 m-0 text-surface">{domain.name}</p>
			<p class="m-0 flex items-center gap-2 bg-live-soft px-3 py-1.5 text-sm font-semibold text-live">
				<span class="size-2 shrink-0 bg-live" aria-hidden="true"></span>
				Ready to send
			</p>
		</div>
		{#each domain.records as record (record.type)}
			<div
				class="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-b border-hairline px-5 py-4 last:border-b-0 sm:grid-cols-[132px_1fr_auto] sm:gap-y-0 sm:px-8"
			>
				<span class="text-sm text-surface">{record.type}</span>
				<span class="order-last col-span-2 min-w-0 truncate font-code text-sm text-subtle sm:order-none sm:col-span-1">{record.host}</span>
				<span class="text-sm text-live">Valid</span>
			</div>
		{/each}
	</div>
</div>
