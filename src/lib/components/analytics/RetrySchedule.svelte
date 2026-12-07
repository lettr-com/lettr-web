<script lang="ts">
	import XIcon from 'phosphor-svelte/lib/XIcon';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';

	/*
	 * One webhook event and its delivery attempts, on the schedule learn/webhooks/retries documents:
	 * immediately, then 1 min, 5 min, 30 min, 2 h, 8 h and 24 h. This example succeeds on the fourth try;
	 * the rest stay unused.
	 */
	const attempts = [
		{ at: 'Now', state: 'fail', note: '503' },
		{ at: '1 min', state: 'fail', note: 'Timeout' },
		{ at: '5 min', state: 'fail', note: '502' },
		{ at: '30 min', state: 'ok', note: '200' },
		{ at: '2 h', state: 'unused', note: '' },
		{ at: '8 h', state: 'unused', note: '' },
		{ at: '24 h', state: 'unused', note: '' }
	] as const;
</script>

<div data-markdown="skip" class="flex w-full flex-col gap-6 border border-border/40 bg-white p-5 sm:p-6">
	<div class="flex flex-wrap items-center justify-between gap-2 text-xs">
		<span class="flex items-center gap-2">
			<span class="border border-border/40 bg-gray-50 px-1.5 py-0.5 font-code text-[11px] text-surface">message.bounce</span>
			<span class="hidden text-muted sm:inline">to https://api.yourapp.com/hooks/lettr</span>
		</span>
		<span class="border border-live/30 bg-live-soft px-1.5 py-0.5 text-[11px] font-medium text-live">Delivered on attempt 4</span>
	</div>
	<div class="relative">
		<span class="absolute top-[11px] sm:top-[13px] right-[7%] left-[7%] h-px bg-border/60" aria-hidden="true"></span>
		<span class="absolute top-[11px] sm:top-[13px] left-[7%] h-[2px] w-[43%] bg-primary/40" aria-hidden="true"></span>
		<ol class="relative m-0 grid list-none grid-cols-7 p-0">
		{#each attempts as attempt (attempt.at)}
			<li class="relative flex flex-col items-center gap-2 text-center">
				{#if attempt.state === 'fail'}
					<span class="grid size-6 place-items-center sm:size-7 border border-primary/40 bg-[#fdf2f5] text-primary"><XIcon size={12} weight="bold" /></span>
				{:else if attempt.state === 'ok'}
					<span class="grid size-6 place-items-center sm:size-7 bg-live text-white"><CheckIcon size={13} weight="bold" /></span>
				{:else}
					<span class="grid size-6 place-items-center sm:size-7 border border-dashed border-border/70 bg-white"></span>
				{/if}
				<span class="text-[10px] font-medium whitespace-nowrap text-surface sm:text-xs">{attempt.at}</span>
				<span class="hidden h-4 font-code text-[11px] text-muted sm:block">{attempt.note}</span>
			</li>
		{/each}
		</ol>
	</div>
</div>
