<script lang="ts">
	import CalendarBlankIcon from 'phosphor-svelte/lib/CalendarBlankIcon';
	import CaretDownIcon from 'phosphor-svelte/lib/CaretDownIcon';
	import FunnelSimpleIcon from 'phosphor-svelte/lib/FunnelSimpleIcon';

	/*
	 * The analytics page's hero: the Analytics dashboard as learn/analytics/reading-the-dashboard describes
	 * it. The four default metrics (Targeted, Accepted, Bounces, Unique Opens), last 30 days by day, and a
	 * breakdown by tag (template sends are tagged with their slug). Numbers are made up.
	 */
	const days = 30;
	// A weekday rhythm with a slow climb, so the chart reads like real sending.
	const targeted = Array.from({ length: days }, (_, i) => {
		const weekday = (i + 2) % 7;
		const weekend = weekday === 5 || weekday === 6;
		return Math.round((weekend ? 980 : 1780) + i * 16 + ((i * 37) % 11) * 18);
	});
	const opens = targeted.map((v, i) => Math.round(v * (0.42 + ((i * 13) % 7) * 0.012)));

	const max = 2600;
	const w = 600;
	const h = 180;
	const x = (i: number) => (i / (days - 1)) * w;
	const y = (v: number) => h - (v / max) * h;
	const line = (values: number[]) => values.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
	const area = (values: number[]) => `${line(values)} L${w},${h} L0,${h} Z`;

	const tiles = [
		{ label: 'Targeted', value: '48,210', swatch: 'bg-primary' },
		{ label: 'Accepted', value: '47,962', swatch: 'bg-live' },
		{ label: 'Bounces', value: '248', swatch: 'bg-[#f59e0b]' },
		{ label: 'Unique Opens', value: '21,604', swatch: 'bg-[#6366f1]' }
	];

	const tags = [
		{ tag: 'receipt', targeted: '18,402', opens: '9,940' },
		{ tag: 'welcome', targeted: '12,118', opens: '6,610' },
		{ tag: 'password-reset', targeted: '9,876', opens: '3,120' },
		{ tag: 'trial-ending', targeted: '7,814', opens: '1,934' }
	];

	const ticks = ['Mar 1', 'Mar 8', 'Mar 15', 'Mar 22', 'Mar 30'];
</script>

<div data-markdown="skip" class="w-full overflow-hidden border border-border/40 bg-white">
	<!-- Top bar -->
	<div class="flex items-center justify-between gap-3 border-b border-border/30 px-3 py-2">
		<div class="flex items-center gap-3">
			<span class="text-sm font-medium text-surface">Analytics</span>
			<span class="hidden items-center gap-1 border border-dashed border-border/60 px-2 py-1 text-xs text-muted sm:flex">
				<FunnelSimpleIcon size={11} />Add filter
			</span>
		</div>
		<div class="flex items-center gap-1.5 sm:gap-2">
			<div class="hidden items-center gap-1 border border-border/30 bg-gray-50 px-2 py-1 text-xs font-medium text-surface sm:flex">
				<span>Day</span>
				<CaretDownIcon size={10} />
			</div>
			<div class="flex items-center gap-1 border border-border/30 bg-gray-50 px-2 py-1 text-xs font-medium text-surface">
				<CalendarBlankIcon size={11} />
				<span>Last 30 Days</span>
			</div>
		</div>
	</div>

	<div class="flex flex-col gap-3 bg-gray-50 p-3 sm:p-5">
		<!-- Metric tiles -->
		<div class="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
			{#each tiles as tile (tile.label)}
				<div class="flex flex-col gap-1 border border-border/30 bg-white px-4 py-3">
					<span class="flex items-center gap-1.5 text-xs text-muted"><span class="size-2 {tile.swatch}"></span>{tile.label}</span>
					<span class="text-[22px] leading-tight font-semibold tracking-tight text-surface">{tile.value}</span>
				</div>
			{/each}
		</div>

		<div class="flex flex-col gap-3 lg:flex-row">
			<!-- Chart -->
			<div class="flex min-w-0 flex-1 flex-col gap-3 border border-border/30 bg-white p-4">
				<div class="flex items-center justify-between text-xs">
					<span class="font-medium text-surface">Targeted and Unique Opens</span>
					<span class="flex items-center gap-3 text-muted">
						<span class="flex items-center gap-1"><span class="h-0.5 w-3 bg-primary"></span>Targeted</span>
						<span class="flex items-center gap-1"><span class="h-0.5 w-3 bg-[#6366f1]"></span>Unique Opens</span>
					</span>
				</div>
				<div class="relative h-[150px] sm:h-[190px]">
					<svg viewBox="0 0 {w} {h}" preserveAspectRatio="none" class="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
						{#each [0.25, 0.5, 0.75] as g (g)}
							<line x1="0" x2={w} y1={h * g} y2={h * g} stroke="#eef0f3" stroke-width="1" vector-effect="non-scaling-stroke" />
						{/each}
						<line x1="0" x2={w} y1={h} y2={h} stroke="#e5e7eb" stroke-width="1" vector-effect="non-scaling-stroke" />
						<path d={area(targeted)} fill="var(--color-primary)" fill-opacity="0.07" />
						<path d={line(targeted)} fill="none" stroke="var(--color-primary)" stroke-width="2" vector-effect="non-scaling-stroke" />
						<path d={area(opens)} fill="#6366f1" fill-opacity="0.08" />
						<path d={line(opens)} fill="none" stroke="#6366f1" stroke-width="2" vector-effect="non-scaling-stroke" />
						<line x1={x(22)} x2={x(22)} y1="0" y2={h} stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" />
					</svg>
					<!-- Hover tooltip on one day, as the dashboard shows it -->
					<div class="absolute top-2 hidden flex-col gap-0.5 border border-border/40 bg-white px-2.5 py-1.5 text-[11px] shadow-[0_4px_12px_rgba(17,24,39,0.08)] sm:flex" style:left="calc({(22 / (days - 1)) * 100}% + 8px)">
						<span class="font-medium text-surface">Mar 23</span>
						<span class="flex items-center gap-1.5 text-muted"><span class="size-1.5 bg-primary"></span>Targeted <span class="ml-auto pl-3 font-code text-surface">{targeted[22].toLocaleString('en-US')}</span></span>
						<span class="flex items-center gap-1.5 text-muted"><span class="size-1.5 bg-[#6366f1]"></span>Unique Opens <span class="ml-auto pl-3 font-code text-surface">{opens[22].toLocaleString('en-US')}</span></span>
					</div>
				</div>
				<div class="flex justify-between text-[11px] text-muted">
					{#each ticks as tick (tick)}<span>{tick}</span>{/each}
				</div>
			</div>

			<!-- Breakdown by tag -->
			<div class="hidden flex-col border border-border/30 bg-white sm:flex lg:w-[300px] lg:shrink-0">
				<div class="flex items-center justify-between border-b border-border/30 px-4 py-2.5 text-xs">
					<span class="font-medium text-surface">Break Down By</span>
					<span class="flex items-center gap-1 border border-border/30 bg-gray-50 px-2 py-0.5 font-medium text-surface">Tag <CaretDownIcon size={10} /></span>
				</div>
				<table class="w-full border-collapse text-left text-xs">
					<thead>
						<tr class="text-muted">
							<th class="px-4 py-2 font-normal">Tag</th>
							<th class="py-2 pr-3 text-right font-normal">Targeted</th>
							<th class="py-2 pr-4 text-right font-normal">Opens</th>
						</tr>
					</thead>
					<tbody>
						{#each tags as row (row.tag)}
							<tr class="border-t border-border/20">
								<td class="px-4 py-2.5 font-code text-[11px] text-surface">{row.tag}</td>
								<td class="py-2.5 pr-3 text-right text-surface">{row.targeted}</td>
								<td class="py-2.5 pr-4 text-right text-muted">{row.opens}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	</div>
</div>
