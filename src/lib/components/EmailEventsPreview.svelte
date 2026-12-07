<script lang="ts">
	import MagnifyingGlassIcon from 'phosphor-svelte/lib/MagnifyingGlassIcon';

	/*
	 * The analytics page's events picture: one email found by address, and what happened to it, in order.
	 * A simplified Message Details view (owner, 7 Dec 2026: keep only what the picture is about). The product
	 * lists newest first and shows more fields; here it reads top to bottom. Names and values are made up.
	 */
	type Tone = 'neutral' | 'good' | 'info';

	const timeline: { type: string; time: string; tone: Tone; note: string }[] = [
		{ type: 'Injected', time: '09:41', tone: 'neutral', note: 'Your app sent it' },
		{ type: 'Delivered', time: '09:41', tone: 'good', note: 'Gmail accepted it' },
		{ type: 'Opened', time: '09:52', tone: 'info', note: 'Clara opened it' },
		{ type: 'Clicked', time: '09:52', tone: 'info', note: 'Clara clicked Download invoice' }
	];

	const badge: Record<Tone, string> = {
		neutral: 'border-border/50 bg-gray-50 text-muted',
		good: 'border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]',
		info: 'border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8]'
	};

	const dot: Record<Tone, string> = {
		neutral: 'bg-[#9ca3af]',
		good: 'bg-[#16a34a]',
		info: 'bg-[#3b82f6]'
	};
</script>

<div data-markdown="skip" class="w-full overflow-hidden border border-border/40 bg-white">
	<div class="border-b border-border/30 px-4 py-3 sm:px-6">
		<div class="flex items-center gap-2 border border-primary/40 bg-white px-3 py-2 text-sm text-surface">
			<MagnifyingGlassIcon size={14} class="shrink-0 text-muted" />
			<span class="truncate">clara@example.com</span>
		</div>
	</div>

	<div class="flex flex-col gap-5 px-4 py-5 sm:px-6 sm:py-6">
		<div class="flex flex-col gap-1">
			<span class="text-base font-semibold text-surface">Your receipt for March</span>
			<span class="text-sm text-muted">To clara@example.com</span>
		</div>

		<ol class="relative m-0 flex list-none flex-col gap-4 p-0">
			<span class="absolute top-2 bottom-2 left-[3.5px] w-px bg-border/60" aria-hidden="true"></span>
			{#each timeline as event (event.type)}
				<li class="relative flex items-center gap-3">
					<span class="size-2 shrink-0 {dot[event.tone]}" aria-hidden="true"></span>
					<span class="w-[76px] shrink-0 border px-1.5 py-0.5 text-center text-xs font-medium {badge[event.tone]}">{event.type}</span>
					<span class="min-w-0 flex-1 truncate text-sm text-surface">{event.note}</span>
					<span class="shrink-0 font-code text-xs text-muted">{event.time}</span>
				</li>
			{/each}
		</ol>
	</div>
</div>
