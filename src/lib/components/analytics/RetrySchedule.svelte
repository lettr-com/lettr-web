<script lang="ts">
	import XIcon from 'phosphor-svelte/lib/XIcon';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';

	/*
	 * One message only (owner, 7 Dec 2026: the first version took too long to read): your server was down,
	 * Lettr kept trying, the event arrived. The waits between tries are the ones learn/webhooks/retries
	 * documents: right away, then 1 min, 5 min, 30 min, 2 h, 8 h and 24 h. Each is the wait after the try
	 * before it, not a time from the start, so the labels say "later" (growth, 7 Dec 2026).
	 */
	const tries = [
		{ wait: 'Now', short: 'Now', state: 'down' },
		{ wait: '1 min', short: '1m', state: 'down' },
		{ wait: '5 min', short: '5m', state: 'down' },
		{ wait: '30 min', short: '30m', state: 'ok' },
		{ wait: '2 h', short: '2h', state: 'spare' },
		{ wait: '8 h', short: '8h', state: 'spare' },
		{ wait: '24 h', short: '24h', state: 'spare' }
	] as const;
</script>

<div data-markdown="skip" class="flex w-full flex-col gap-8 border border-border/40 bg-white p-5 sm:p-8">
	<p class="m-0 text-base font-medium text-surface sm:text-lg">Your server was down. The event still arrived.</p>

	<p class="m-0 -mb-5 text-xs text-muted sm:hidden">Wait before each try</p>

	<div class="relative">
		<span class="absolute top-3.5 right-[7%] left-[7%] h-px bg-border/70 sm:top-5" aria-hidden="true"></span>
		<ol class="relative m-0 grid list-none grid-cols-7 p-0">
			{#each tries as attempt (attempt.wait)}
				<li class="flex flex-col items-center gap-2.5 text-center">
					{#if attempt.state === 'down'}
						<span class="grid size-7 place-items-center border border-primary/50 bg-[#fdf2f5] text-primary sm:size-10"><XIcon size={14} weight="bold" /></span>
					{:else if attempt.state === 'ok'}
						<span class="grid size-7 place-items-center bg-live text-white sm:size-10"><CheckIcon size={16} weight="bold" /></span>
					{:else}
						<span class="grid size-7 place-items-center border border-dashed border-border bg-white sm:size-10"></span>
					{/if}
					<span class="text-[10px] whitespace-nowrap sm:text-xs {attempt.state === 'spare' ? 'text-muted/60' : 'text-surface'}"><span class="sm:hidden">{attempt.short}</span><span class="hidden sm:inline">{attempt.wait}</span></span>
					{#if attempt.wait !== 'Now'}<span class="-mt-2 hidden text-xs sm:block {attempt.state === 'spare' ? 'text-muted/60' : 'text-muted'}">later</span>{/if}
				</li>
			{/each}
		</ol>
	</div>

	<ul class="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 border-t border-border/30 p-0 pt-5 text-xs text-muted sm:text-sm">
		<li class="flex items-center gap-2"><span class="grid size-4 place-items-center border border-primary/50 bg-[#fdf2f5] text-primary"><XIcon size={9} weight="bold" /></span>Server down</li>
		<li class="flex items-center gap-2"><span class="grid size-4 place-items-center bg-live text-white"><CheckIcon size={10} weight="bold" /></span>Delivered</li>
		<li class="flex items-center gap-2"><span class="size-4 border border-dashed border-border"></span>Not needed</li>
	</ul>
</div>
