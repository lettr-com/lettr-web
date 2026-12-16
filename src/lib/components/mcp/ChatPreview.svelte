<script lang="ts" module>
	export type Turn =
		| { kind: 'user'; text: string }
		| { kind: 'tool'; name: string }
		| { kind: 'assistant'; text: string; items?: string[] }
		| { kind: 'approval'; name: string; summary: string };
</script>

<script lang="ts">
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
	import WrenchIcon from 'phosphor-svelte/lib/WrenchIcon';

	/*
	 * A generic AI chat with Lettr connected over MCP, for /platform/mcp/: what the person types, the Lettr
	 * tool the assistant called, its answer, and the approval a client shows before a tool that sends,
	 * overwrites or deletes. Deliberately no particular product's interface. Tool names are real
	 * (learn/mcp/tools-reference); addresses, times and numbers are made up.
	 */
	interface Props {
		turns: Turn[];
		/** Hides the window bar, for the small examples inside a card. */
		bare?: boolean;
	}

	let { turns, bare = false }: Props = $props();
</script>

<div data-markdown="skip" class="w-full overflow-hidden border border-border/40 bg-white text-left">
	{#if !bare}
		<div class="flex items-center justify-between gap-4 border-b border-border/30 px-4 py-3 sm:px-6">
			<span class="text-sm text-muted">New chat</span>
			<span class="inline-flex items-center gap-2 border border-border/50 px-2 py-1 text-xs text-surface">
				<span class="size-1.5 bg-live" aria-hidden="true"></span>
				lettr connected
			</span>
		</div>
	{/if}

	<div class="flex flex-col gap-4 px-4 py-5 sm:px-6 sm:py-6">
		{#each turns as turn, i (i)}
			{#if turn.kind === 'user'}
				<p class="m-0 max-w-[88%] self-end bg-background px-4 py-3 text-sm leading-[1.5] text-surface">{turn.text}</p>
			{:else if turn.kind === 'tool'}
				<p class="m-0 inline-flex items-center gap-2 text-xs text-muted">
					<WrenchIcon size={14} class="shrink-0" />
					<span>Used <span class="font-code text-surface">{turn.name}</span></span>
					<CheckIcon size={12} weight="bold" class="shrink-0 text-live" />
				</p>
			{:else if turn.kind === 'assistant'}
				<div class="flex flex-col gap-2 text-sm leading-[1.6] text-surface">
					<p class="m-0">{turn.text}</p>
					{#if turn.items}
						<ul class="m-0 flex list-none flex-col gap-1 p-0">
							{#each turn.items as item (item)}
								<li class="flex gap-2"><span class="mt-2 size-1 shrink-0 bg-primary" aria-hidden="true"></span>{item}</li>
							{/each}
						</ul>
					{/if}
				</div>
			{:else}
				<div class="flex flex-col gap-3 border border-primary/30 bg-primary/5 p-4">
					<div class="flex flex-col gap-1">
						<span class="text-sm text-surface">Allow lettr to run <span class="font-code">{turn.name}</span>?</span>
						<span class="text-xs text-muted">{turn.summary}</span>
					</div>
					<div class="flex gap-2">
						<span class="border border-border/60 bg-white px-3 py-1.5 text-xs text-surface">Deny</span>
						<span class="bg-primary px-3 py-1.5 text-xs text-white">Allow</span>
					</div>
				</div>
			{/if}
		{/each}
	</div>
</div>
