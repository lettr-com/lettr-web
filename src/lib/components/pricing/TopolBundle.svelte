<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import { capturePosthogEvent } from '$lib/analytics/posthog';

	/*
	 * The Topol bundle banner (redesign, Dec 2026). It mirrors the Lettr banner on topol.io
	 * (web/components/topolweb-ui/v2/compare/LettrPlug.vue) in Topol's brand: Topol blue 500 ground,
	 * Topol's square pattern faint across it, blue 100 body text, Topol's white button, and the Topol
	 * mark drawn huge and cropped at the bottom-right where Lettr's banner has its envelope.
	 * The pattern is Topol's own asset (web/public/img/v2/cta-card-pattern.svg).
	 */
	const href = 'https://topol.io/plugin';

	function track() {
		void capturePosthogEvent('cta_clicked', {
			placement: 'pricing_bundle',
			label: 'Explore Topol Plugin',
			href,
			destination_type: 'external'
		});
	}

	// The Topol mark's rectangles in its 18 by 18 grid, from /images/logos/topol-icon.svg.
	const mark = [
		[13.2, 14.74, 4.4, 2.86],
		[13.2, 0, 4.4, 2.86],
		[4.4, 11, 8.8, 3.74],
		[4.4, 2.86, 8.8, 3.74],
		[0, 14.74, 4.4, 2.86],
		[0, 0, 4.4, 2.86],
		[0, 6.6, 4.4, 4.4],
		[13.2, 6.6, 4.4, 4.4]
	];
</script>

<section
	aria-labelledby="bundle-heading"
	class="relative flex flex-col overflow-hidden bg-[#0048ff] px-6 pt-10 pb-[240px] md:min-h-[360px] md:justify-center md:px-14 md:py-14"
>
	<img
		src="/pricing/topol-pattern.svg"
		alt=""
		aria-hidden="true"
		class="pointer-events-none absolute top-1/2 left-1/2 h-[1963px] w-[4085px] max-w-none -translate-1/2 rotate-180 opacity-[0.07]"
	/>

	<div class="relative z-10 flex flex-col items-start gap-6">
		<h2 id="bundle-heading" class="type-h2 m-0 max-w-[504px] text-white">
			Need an editor too?<br />
			Bundle it with Topol.
		</h2>
		<p class="m-0 max-w-[480px] text-base leading-[1.6] text-[#d9e4ff] md:max-w-[400px] lg:max-w-[480px]">
			Topol Plugin is a drag-and-drop email editor you embed in your own app. Your users design emails
			in your product, and Lettr sends them.
		</p>
		<Button
			size="lg"
			variant="secondary"
			{href}
			target="_blank"
			rel="noopener noreferrer"
			onclick={track}
			class="mt-2 text-[#20242c]! hover:bg-fade-[#d9e4ff]!"
		>
			Explore Topol Plugin
			<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
				<path d="M9 3h4v4M13 3 7.5 8.5M11.5 9.5V13h-8.5V4.5H6.5" stroke="currentColor" stroke-width="1.5" />
			</svg>
		</Button>
	</div>

	<svg
		viewBox="0 0 17.6 17.6"
		aria-hidden="true"
		class="pointer-events-none absolute -right-10 -bottom-16 size-[280px] md:-right-16 md:-bottom-16 lg:right-14 lg:-bottom-16 lg:size-[400px]"
	>
		{#each mark as [x, y, w, h], i (i)}
			<rect {x} {y} width={w} height={h} fill="#4076ff" />
		{/each}
	</svg>
</section>
