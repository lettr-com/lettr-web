<script lang="ts">
	import CaretDownIcon from 'phosphor-svelte/lib/CaretDownIcon';
	import CaretRightIcon from 'phosphor-svelte/lib/CaretRightIcon';
	import LangBadge from './LangBadge.svelte';

	/* Compose's per-language subject and sender (docs: campaign-setup): German open, French folded. Empty fields inherit. */
	const fields = [
		{ label: 'Subject', value: 'Neu in Lettr: mehrsprachige Kampagnen', inherited: false },
		{ label: 'From email', value: 'hallo@lettr.com', inherited: false },
		{ label: 'From name', value: 'Lettr', inherited: true },
		{ label: 'Reply-to', value: 'news@lettr.com', inherited: true }
	];
	const customCount = fields.filter((f) => !f.inherited).length;
</script>

{#snippet header(open: boolean, code: string, name: string, count: number)}
	<div class="flex items-center gap-2 px-5 py-3 text-sm text-surface">
		{#if open}<CaretDownIcon size={12} class="text-subtle" />{:else}<CaretRightIcon size={12} class="text-subtle" />{/if}
		<LangBadge {code} />
		{name}
		<span class="ml-auto text-xs text-subtle">{count} custom {count === 1 ? 'field' : 'fields'}</span>
	</div>
{/snippet}

<div class="bg-white text-left">
	<div class="border-b border-hairline px-5 py-3 text-sm text-surface">Subject and sender per language</div>
	{@render header(true, 'de', 'German', customCount)}
	<div class="border-t border-hairline">
		{#each fields as field (field.label)}
			<div class="grid grid-cols-[5rem_minmax(0,1fr)_auto] items-baseline gap-x-3 border-t border-hairline px-5 py-3 first:border-t-0 sm:grid-cols-[6rem_minmax(0,1fr)_auto]">
				<span class="text-xs text-subtle">{field.label}</span>
				<span class="min-w-0 text-sm break-words sm:truncate {field.inherited ? 'text-subtle' : 'text-surface'}">{field.value}</span>
				<span class="text-[11px] {field.inherited ? 'text-subtle' : 'text-primary'}">{field.inherited ? 'Inherited' : 'Custom'}</span>
			</div>
		{/each}
	</div>
	<div class="border-t border-hairline">{@render header(false, 'fr', 'French', 1)}</div>
</div>
