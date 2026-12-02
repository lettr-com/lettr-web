<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		ordered?: boolean;
		/** Provide string items, or pass <li> elements via the children snippet. */
		items?: string[];
		children?: Snippet;
	}

	let { ordered = false, items, children }: Props = $props();

	const listClass = $derived(
		'space-y-3 text-prose text-muted ' +
			(ordered ? 'list-decimal' : 'list-[square]') +
			' pl-5 marker:text-primary'
	);
</script>

{#if ordered}
	<ol class={listClass}>
		{#if items}
			{#each items as item}
				<li>{item}</li>
			{/each}
		{:else if children}
			{@render children()}
		{/if}
	</ol>
{:else}
	<ul class={listClass}>
		{#if items}
			{#each items as item}
				<li>{item}</li>
			{/each}
		{:else if children}
			{@render children()}
		{/if}
	</ul>
{/if}
