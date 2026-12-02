<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		/** The <li> items, passed via the children snippet. */
		children: Snippet;
	}

	let { children }: Props = $props();
</script>

<!--
	Bullet list for TL;DR callouts. Sets no font size, so it inherits the Callout's text. Square
	crimson markers like the site's other lists, and 12px between points so each one reads on its own.
-->
<ul class="m-0 list-[square] space-y-3 pl-5 marker:text-primary">
	{@render children()}
</ul>
