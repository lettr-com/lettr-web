<script lang="ts">
	import { onDestroy } from 'svelte';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import CopyIcon from 'phosphor-svelte/lib/CopyIcon';
	import Button from '$lib/components/Button.svelte';
	import { capturePosthogEvent } from '$lib/analytics/posthog';
	import { setupPrompt, setupPromptPath } from '$lib/data/setupPrompt';

	/*
	 * Copies the agent setup prompt (lettr.com/setup-prompt.md), like the homepage hero's button.
	 * It is a link to the plain-text prompt: a modified click opens it, and if the clipboard is
	 * refused the page opens instead, so the prompt is never out of reach.
	 */
	interface Props {
		/** Sent with `setup_prompt_copied`. */
		placement: string;
		variant?: 'secondary' | 'outline' | 'ghost' | 'ink';
		size?: 'lg' | 'md' | 'sm';
		class?: string;
	}

	let { placement, variant = 'secondary', size = 'lg', class: className = '' }: Props = $props();

	let isCopied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy(event: MouseEvent) {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
		event.preventDefault();
		try {
			await navigator.clipboard.writeText(setupPrompt);
		} catch {
			window.location.href = setupPromptPath;
			return;
		}
		isCopied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (isCopied = false), 2000);
		void capturePosthogEvent('setup_prompt_copied', { placement });
	}

	onDestroy(() => clearTimeout(timer));
</script>

<!-- Both labels share one grid cell, so the button keeps its width when it says Copied. -->
<Button
	{variant}
	{size}
	href={setupPromptPath}
	onclick={copy}
	aria-label="Copy setup prompt for an AI coding tool"
	title="Copy a prompt for Claude Code, Cursor or ChatGPT that sets Lettr up in your app"
	class={className}
	data-markdown="skip"
>
	<span class="grid">
		<span class="col-start-1 row-start-1 inline-flex items-center justify-center gap-2 {isCopied ? 'invisible' : ''}">
			<CopyIcon aria-hidden="true" />Copy setup prompt
		</span>
		<span class="col-start-1 row-start-1 inline-flex items-center justify-center gap-2 {isCopied ? '' : 'invisible'}" aria-hidden="true">
			<CheckIcon weight="bold" />Copied
		</span>
	</span>
</Button>
<span class="sr-only" aria-live="polite">{isCopied ? 'Setup prompt copied' : ''}</span>
