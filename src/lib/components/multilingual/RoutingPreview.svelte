<script lang="ts">
	import { onMount } from 'svelte';
	import LangBadge from './LangBadge.svelte';

	/*
	 * One scheduled campaign routed to three inboxes, each in its contact's language. A comet runs along
	 * each route in turn and the inbox it reaches lights up (7.5s loop, 2.5s a route). The routes are drawn
	 * in real pixels measured from the layout: a stretched viewBox with non-scaling strokes measured the dash
	 * in one space and drew it in another, so the comet stopped short of the cards.
	 */
	const inboxes = [
		{ initials: 'TW', name: 'Tom Walker', code: 'en', subject: "What's new in Lettr: multilingual campaigns", sender: 'Lettr <news@lettr.com>' },
		{ initials: 'LB', name: 'Lena Berger', code: 'de', subject: 'Neu in Lettr: mehrsprachige Kampagnen', sender: 'Lettr <hallo@lettr.com>' },
		{ initials: 'CL', name: 'Camille Laurent', code: 'fr', subject: 'Nouveautés Lettr : campagnes multilingues', sender: 'Lettr <news@lettr.com>' }
	];

	let routesEl: HTMLElement | undefined = $state();
	let inboxEls: HTMLElement[] = $state([]);
	let routeBox = $state({ width: 120, height: 240, targets: [32, 120, 208] });

	function measure() {
		if (!routesEl) return;
		const box = routesEl.getBoundingClientRect();
		if (!box.width || !box.height) return;
		routeBox = {
			width: box.width,
			height: box.height,
			targets: inboxEls.map((el) => {
				const rect = el.getBoundingClientRect();
				return rect.top + rect.height / 2 - box.top;
			})
		};
	}

	const routePaths = $derived(
		routeBox.targets.map((y) => {
			const { width, height } = routeBox;
			return `M 0 ${height / 2} C ${width / 2} ${height / 2}, ${width / 2} ${y}, ${width} ${y}`;
		})
	);

	onMount(() => {
		// Observing fires once straight away, so no separate first measure.
		const observer = new ResizeObserver(measure);
		if (routesEl) observer.observe(routesEl);
		inboxEls.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	});
</script>

<div class="grid grid-cols-[minmax(0,1fr)] items-stretch gap-3 lg:grid-cols-[minmax(0,272px)_minmax(48px,1fr)_minmax(0,400px)] lg:gap-0">
	<div class="flex flex-col justify-center bg-white p-5">
		<span class="mb-5 text-xs text-primary">Scheduled</span>
		<p class="m-0 font-heading text-lg text-surface">September product update</p>
		<p class="m-0 mt-1 text-sm text-subtle">5,055 recipients</p>
		<div class="mt-6 flex flex-wrap items-center gap-1.5 border-t border-hairline pt-5">
			<LangBadge code="en" />
			<LangBadge code="de" />
			<LangBadge code="fr" />
			<span class="ml-1 text-xs text-subtle">English is primary</span>
		</div>
	</div>

	<div bind:this={routesEl} class="relative hidden lg:block" aria-hidden="true">
		<svg class="absolute inset-0 h-full w-full" viewBox="0 0 {routeBox.width} {routeBox.height}" fill="none">
			{#each routePaths as d, i (i)}
				<path {d} stroke="rgb(255 255 255 / 0.2)" stroke-width="1" />
			{/each}
			{#each routePaths as d, i (i)}
				<path {d} class="comet stroke-primary" style="--d:{i * 2.5}s" stroke-width="2" pathLength="1" />
			{/each}
		</svg>
		<span class="absolute top-1/2 left-0 size-2 -translate-x-1/2 -translate-y-1/2 bg-primary"></span>
	</div>

	<div class="flex flex-col items-center gap-2 lg:hidden" aria-hidden="true">
		<span class="h-5 w-px bg-white/25"></span>
		<span class="text-xs text-white/70">Routed by each contact's language</span>
		<span class="h-5 w-px bg-white/25"></span>
	</div>

	<div class="flex flex-col justify-between gap-3">
		{#each inboxes as inbox, i (inbox.code)}
			<div bind:this={inboxEls[i]} class="inbox border-2 bg-white p-5" style="--d:{i * 2.5}s">
				<div class="flex items-start gap-3">
					<span class="flex size-9 shrink-0 items-center justify-center bg-surface font-heading text-xs text-white">{inbox.initials}</span>
					<div class="min-w-0 flex-1">
						<div class="flex items-center justify-between gap-2">
							<span class="truncate text-sm text-surface">{inbox.name}</span>
							<span class="badge shrink-0"><LangBadge code={inbox.code} /></span>
						</div>
						<p class="m-0 mt-1.5 truncate text-sm text-surface">{inbox.subject}</p>
						<p class="m-0 mt-1 truncate text-xs text-subtle">{inbox.sender}</p>
					</div>
				</div>
			</div>
		{/each}
	</div>
</div>

<style>
	/*
	 * With pathLength="1" the dash is 0.18 long and the gap 2, so the pattern never repeats inside the path.
	 * The offset runs from 0.18 (dash just before the start) to -1 (just past the end): one dash at a time.
	 */
	.comet {
		stroke-dasharray: 0.18 2;
		stroke-dashoffset: 0.18;
		opacity: 0;
		animation: travel 7.5s cubic-bezier(0.4, 0, 0.2, 1) var(--d, 0s) infinite backwards;
	}
	@keyframes travel {
		0% {
			stroke-dashoffset: 0.18;
			opacity: 1;
		}
		16% {
			stroke-dashoffset: -1;
			opacity: 1;
		}
		17%,
		100% {
			stroke-dashoffset: -1;
			opacity: 0;
		}
	}
	.inbox {
		border-color: transparent;
		animation: light 7.5s ease-out var(--d, 0s) infinite;
	}
	@keyframes light {
		0%,
		14%,
		40%,
		100% {
			border-color: transparent;
		}
		17%,
		30% {
			border-color: var(--color-primary);
		}
	}
	.inbox .badge :global(span) {
		animation: badge 7.5s ease-out var(--d, 0s) infinite;
	}
	@keyframes badge {
		0%,
		14%,
		40%,
		100% {
			background-color: transparent;
			color: var(--color-surface);
		}
		17%,
		30% {
			background-color: var(--color-primary);
			border-color: var(--color-primary);
			color: white;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.comet,
		.inbox,
		.inbox .badge :global(span) {
			animation: none;
		}
	}
</style>
