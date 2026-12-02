<script lang="ts">
	import type { Snippet } from 'svelte';
	import InfoIcon from 'phosphor-svelte/lib/InfoIcon';
	import LightbulbIcon from 'phosphor-svelte/lib/LightbulbIcon';
	import WarningIcon from 'phosphor-svelte/lib/WarningIcon';

	interface Props {
		variant?: 'info' | 'tip' | 'warning';
		title?: string;
		children: Snippet;
	}

	let { variant = 'info', title, children }: Props = $props();

	const icons = { info: InfoIcon, tip: LightbulbIcon, warning: WarningIcon };
	const Icon = $derived(icons[variant]);
	const edges = { info: 'border-primary', tip: 'border-green', warning: 'border-warning' };
</script>

<!--
	A box that stands apart from the body copy (owner, 2 Dec 2026: the TL;DR should "actually look
	like a box"): white on the page ground, a coloured top edge for its kind, and its own padding.
	Text inside is the darker surface colour so a skimming reader lands here first.
-->
<aside class="border-t-[3px] bg-white p-6 text-base leading-[1.6] text-surface md:p-8 {edges[variant]} [&>*+*]:mt-3">
	{#if title}
		<!-- mb-3 as well as the sibling rule: some posts pass the body as bare text, not a <p>. -->
		<p class="m-0 mb-3 flex items-center gap-2 type-h6 text-surface">
			{#if variant !== 'info'}
				<Icon size={18} class="shrink-0 text-subtle" aria-hidden="true" />
			{/if}
			{title}
		</p>
	{/if}
	{@render children()}
</aside>
