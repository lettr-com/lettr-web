<script lang="ts">
	import LangBadge from './LangBadge.svelte';

	/*
	 * The Multi-language send panel on Review & Send (docs: campaign-setup, "The review panel"): recipients
	 * per language, the subject and sender each uses, and who falls back to the primary language and why.
	 */
	const rows = [
		{ code: 'en', name: 'English', recipients: 2418, subject: "What's new in Lettr: multilingual campaigns", sender: 'news@lettr.com', customSubject: false, customSender: false },
		{ code: 'de', name: 'German', recipients: 1906, subject: 'Neu in Lettr: mehrsprachige Kampagnen', sender: 'hallo@lettr.com', customSubject: true, customSender: true },
		{ code: 'fr', name: 'French', recipients: 731, subject: 'Nouveautés Lettr : campagnes multilingues', sender: 'news@lettr.com', customSubject: true, customSender: false }
	];
	const noValue = 289;
	const unmatched = [
		{ value: 'it', count: 20 },
		{ value: 'germn', count: 3 }
	];
	const fallbackTotal = noValue + unmatched.reduce((sum, u) => sum + u.count, 0);
	const total = rows.reduce((sum, r) => sum + r.recipients, 0);
	const format = (n: number) => n.toLocaleString('en-US');
	const share = (n: number) => `${((n / total) * 100).toFixed(1)}%`;
	const colors = ['bg-surface', 'bg-primary', 'bg-primary/40'];
</script>

{#snippet custom()}<span class="ml-2 text-[11px] text-primary">Custom</span>{/snippet}

<div class="min-w-0 bg-white text-left">
	<div class="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-5 py-3">
		<span class="text-sm text-surface">Multi-language send</span>
		<span class="text-xs text-subtle">Language from <span class="font-code text-surface">communication_language</span></span>
	</div>

	<div class="px-5 py-4">
		<div class="flex h-1.5 w-full gap-px overflow-hidden">
			{#each rows as row, i (row.code)}
				<div class="h-full {colors[i]}" style="width:{share(row.recipients)}"></div>
			{/each}
		</div>
		<div class="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-subtle">
			{#each rows as row, i (row.code)}
				<span class="flex items-center gap-1.5">
					<span class="inline-block size-2 {colors[i]}"></span>
					{row.name} <span class="text-surface tabular-nums">{share(row.recipients)}</span>
				</span>
			{/each}
		</div>
	</div>

	<!-- A grid, not a table: table cells paint one by one and left a hairline seam through the header band. -->
	<div class="hidden grid-cols-[auto_auto_minmax(0,1fr)_auto] text-sm lg:grid">
		<div class="col-span-4 grid grid-cols-subgrid border-y border-hairline bg-background text-xs text-subtle">
			<span class="py-2.5 pr-3 pl-5">Language</span>
			<span class="px-3 py-2.5 text-right">Contacts</span>
			<span class="px-3 py-2.5">Subject</span>
			<span class="py-2.5 pr-5 pl-3">From</span>
		</div>
		{#each rows as row (row.code)}
			<div class="col-span-4 grid grid-cols-subgrid items-center border-b border-hairline last:border-b-0">
				<span class="flex items-center gap-2 py-3 pr-3 pl-5 whitespace-nowrap"><LangBadge code={row.code} /><span class="text-surface">{row.name}</span></span>
				<span class="px-3 py-3 text-right text-xs text-surface tabular-nums">{format(row.recipients)}</span>
				<span class="truncate px-3 py-3 text-surface">{row.subject}{#if row.customSubject}{@render custom()}{/if}</span>
				<span class="py-3 pr-5 pl-3 whitespace-nowrap text-subtle">{row.sender}{#if row.customSender}{@render custom()}{/if}</span>
			</div>
		{/each}
	</div>

	<ul class="m-0 list-none border-t border-hairline p-0 lg:hidden">
		{#each rows as row (row.code)}
			<li class="border-t border-hairline px-5 py-4 first:border-t-0">
				<div class="flex items-center justify-between gap-3">
					<span class="flex items-center gap-2"><LangBadge code={row.code} /><span class="text-sm text-surface">{row.name}</span></span>
					<span class="text-xs text-surface tabular-nums">{format(row.recipients)}</span>
				</div>
				<p class="m-0 mt-2 text-sm text-surface">{row.subject}{#if row.customSubject}{@render custom()}{/if}</p>
				<p class="m-0 mt-0.5 text-sm break-all text-subtle">{row.sender}{#if row.customSender}{@render custom()}{/if}</p>
			</li>
		{/each}
	</ul>

	<div class="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-hairline bg-background px-5 py-3 text-xs text-subtle">
		<span class="text-surface"><span class="tabular-nums">{format(fallbackTotal)}</span> of {format(total)} get English, the primary language</span>
		<span class="flex flex-wrap gap-x-4 gap-y-1">
			<span>No value <span class="text-surface tabular-nums">×{noValue}</span></span>
			{#each unmatched as u (u.value)}
				<span>"{u.value}" <span class="text-surface tabular-nums">×{u.count}</span></span>
			{/each}
		</span>
	</div>
</div>
