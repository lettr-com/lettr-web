<script lang="ts">
	import MagnifyingGlassIcon from 'phosphor-svelte/lib/MagnifyingGlassIcon';
	import CalendarBlankIcon from 'phosphor-svelte/lib/CalendarBlankIcon';
	import CaretDownIcon from 'phosphor-svelte/lib/CaretDownIcon';
	import ArrowClockwiseIcon from 'phosphor-svelte/lib/ArrowClockwiseIcon';

	/*
	 * The analytics page's hero: the Events dashboard with one email open in Message Details, laid out the
	 * way learn/events/message-details describes it (summary card, a timeline, the selected event's details).
	 * Same chrome as CampaignEditorPreview and TemplateEditorPreview. Names and values are made up.
	 */
	type Tone = 'neutral' | 'good' | 'info';

	const timeline: { type: string; time: string; tone: Tone; note: string }[] = [
		{ type: 'Clicked', time: '09:52:40', tone: 'info', note: 'Download invoice' },
		{ type: 'Opened', time: '09:52:17', tone: 'info', note: 'iPhone · Mail' },
		{ type: 'Delivered', time: '09:41:04', tone: 'good', note: 'Gmail accepted it' },
		{ type: 'Injected', time: '09:41:02', tone: 'neutral', note: 'From your API key' }
	];

	const selected = 'Delivered';

	const details = [
		{ term: 'Mailbox provider', value: 'Gmail' },
		{ term: 'Recipient domain', value: 'example.com' },
		{ term: 'Sending domain', value: 'mail.acme.com' },
		{ term: 'Sending IP', value: '192.0.2.14' },
		{ term: 'Metadata', value: 'order_id: 4821' }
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
	<!-- Top bar: the Events dashboard's filters -->
	<div class="flex items-center justify-between gap-3 border-b border-border/30 bg-white px-3 py-2">
		<div class="flex min-w-0 items-center gap-3">
			<span class="text-sm font-medium text-surface">Events</span>
			<div class="flex min-w-0 items-center gap-1.5 border border-primary/40 bg-white px-2 py-1 text-xs text-surface sm:w-[220px]">
				<MagnifyingGlassIcon size={11} class="shrink-0 text-muted" />
				<span class="truncate">clara@example.com</span>
			</div>
		</div>
		<div class="flex items-center gap-1.5 sm:gap-2">
			<div class="hidden items-center gap-1 border border-border/30 bg-gray-50 px-2 py-1 text-xs font-medium text-surface md:flex">
				<span>All event types</span>
				<CaretDownIcon size={10} />
			</div>
			<div class="hidden items-center gap-1 border border-border/30 bg-gray-50 px-2 py-1 text-xs font-medium text-surface sm:flex">
				<CalendarBlankIcon size={11} />
				<span>Last 10 days</span>
			</div>
		</div>
	</div>

	<div class="flex flex-col bg-gray-50 p-3 sm:p-5 md:flex-row md:gap-4">
		<!-- Left: the email and its timeline -->
		<div class="flex min-w-0 flex-1 flex-col gap-3">
			<!-- Summary card -->
			<div class="flex flex-col gap-1.5 border border-border/30 bg-white p-4">
				<div class="flex items-center justify-between gap-3">
					<span class="truncate text-sm font-semibold text-surface">Your receipt for March</span>
					<span class="shrink-0 border px-1.5 py-0.5 text-[11px] font-medium {badge.good}">Delivered</span>
				</div>
				<div class="grid grid-cols-[48px_1fr] gap-x-2 gap-y-0.5 text-xs">
					<span class="text-muted">From</span><span class="truncate text-surface">Acme &lt;billing@acme.com&gt;</span>
					<span class="text-muted">To</span><span class="truncate text-surface">clara@example.com</span>
					<span class="text-muted">ID</span><span class="truncate font-code text-[11px] text-muted">7582751837467401763</span>
				</div>
			</div>

			<!-- Timeline -->
			<div class="flex flex-col border border-border/30 bg-white">
				<div class="flex items-center justify-between border-b border-border/30 px-4 py-2 text-xs">
					<span class="font-medium text-surface">Timeline</span>
					<span class="flex items-center gap-1 text-muted"><ArrowClockwiseIcon size={11} />Refresh events</span>
				</div>
				<ol class="m-0 flex list-none flex-col p-0">
					{#each timeline as event (event.type)}
						<li class="relative flex items-center gap-3 px-4 py-2.5 {event.type === selected ? 'bg-primary/[0.04]' : ''}">
							{#if event.type === selected}<span class="absolute inset-y-0 left-0 w-[2px] bg-primary" aria-hidden="true"></span>{/if}
							<span class="flex size-2 shrink-0" aria-hidden="true">
								<span class="size-2 {dot[event.tone]}"></span>
								
							</span>
							<span class="w-[74px] shrink-0 border px-1.5 py-0.5 text-center text-[11px] font-medium {badge[event.tone]}">{event.type}</span>
							<span class="min-w-0 flex-1 truncate text-xs text-muted">{event.note}</span>
							<span class="shrink-0 font-code text-[11px] text-muted">{event.time}</span>
						</li>
					{/each}
				</ol>
			</div>
		</div>

		<!-- Right: the selected event's details -->
		<div class="mt-3 hidden w-full flex-col border border-border/30 bg-white sm:flex md:mt-0 md:w-[260px] md:shrink-0">
			<div class="flex items-center justify-between border-b border-border/30 px-4 py-2 text-xs">
				<span class="font-medium text-surface">Event details</span>
				<span class="border px-1.5 py-0.5 text-[11px] font-medium {badge.good}">{selected}</span>
			</div>
			<dl class="m-0 flex flex-col px-4 py-1">
				<div class="flex items-center justify-between gap-3 border-b border-border/20 py-2 text-xs">
					<dt class="whitespace-nowrap text-muted">Time (UTC)</dt>
					<dd class="m-0 font-code text-[11px] whitespace-nowrap text-surface">2026-03-12 09:41:04</dd>
				</div>
				{#each details as row (row.term)}
					<div class="flex items-center justify-between gap-3 border-b border-border/20 py-2 text-xs last:border-b-0">
						<dt class="text-muted">{row.term}</dt>
						<dd class="m-0 truncate text-surface {row.term === 'Sending IP' || row.term === 'Metadata' ? 'font-code text-[11px]' : ''}">{row.value}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</div>
</div>
