<script lang="ts">
	import { onMount } from 'svelte';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import CopyIcon from 'phosphor-svelte/lib/CopyIcon';
	import { capturePosthogEvent } from '$lib/analytics/posthog';

	/* A small copy button for one line of text: the MCP server URL or an example prompt. */
	interface Props {
		text: string;
		/** Accessible name, e.g. "Copy the server URL". */
		label: string;
		tone?: 'light' | 'dark';
		/** Show "Copy" / "Copied" next to the icon. */
		showText?: boolean;
		placement: string;
	}

	let { text, label, tone = 'light', showText = false, placement }: Props = $props();

	let didCopy = $state(false);
	let timer: number | undefined;

	async function copy() {
		try {
			await navigator.clipboard.writeText(text);
			didCopy = true;
			clearTimeout(timer);
			timer = window.setTimeout(() => (didCopy = false), 1600);
			void capturePosthogEvent('text_copied', { placement, label });
		} catch {
			didCopy = false;
		}
	}

	onMount(() => () => clearTimeout(timer));
</script>

<button
	type="button"
	onclick={copy}
	aria-label={label}
	data-markdown="skip"
	class="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 px-2 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary pointer-coarse:h-10 {tone === 'dark'
		? 'text-white/70 hover:bg-white/10 hover:text-white'
		: 'text-subtle hover:bg-surface/5 hover:text-surface'}"
>
	{#if didCopy}
		<CheckIcon size={14} weight="bold" class={tone === 'dark' ? 'text-green' : 'text-primary'} aria-hidden="true" />
	{:else}
		<CopyIcon size={14} aria-hidden="true" />
	{/if}
	{#if showText}
		<span class="min-w-[44px] text-left">{didCopy ? 'Copied' : 'Copy'}</span>
	{/if}
</button>
<span class="sr-only" aria-live="polite">{didCopy ? 'Copied to clipboard' : ''}</span>
