<script lang="ts">
	import VolumeRange from './VolumeRange.svelte';
	import type { PlanKey, PlanZone } from '$lib/data/pricing';

	/*
	 * The pricing slider in the homepage's pricing style (redesign, Dec 2026): a meter card with the
	 * question on the left and the volume on the right above the dithered bar, and beside it a
	 * readout card ("Your plan", the plan and price at card-title size, one detail line), on the
	 * 8px gutter.
	 */
	interface Props {
		/** The question above the bar. */
		question: string;
		/** Slider stop labels, in order. */
		labels: string[];
		/** The volume for the current stop. */
		volume: string;
		/** Plan name before the price, when the plan has one. */
		planName?: string;
		price: string;
		/** Whether the price reads as a monthly amount. */
		showPeriod?: boolean;
		/** One line under the readout (what the plan includes at this volume). */
		detail?: string;
		accent: 'primary' | 'green';
		value: number;
		valueText: string;
		/** Plan names above the track. */
		zones?: PlanZone[];
		/** Plan of the current stop, whose zone label is highlighted. */
		activePlan?: PlanKey;
		/** Keeps the zone row's height without zones, so this card matches the one in the other tab. */
		holdZoneRow?: boolean;
	}

	let {
		question,
		labels,
		volume,
		planName,
		price,
		showPeriod = true,
		detail,
		accent,
		value = $bindable(),
		valueText,
		zones = [],
		activePlan,
		holdZoneRow = false
	}: Props = $props();

	const readout = $derived(`${planName ? `${planName} · ` : ''}${price}${showPeriod ? ' a month' : ''}`);
</script>

<div data-markdown="skip" class="grid gap-2 md:grid-cols-12">
	<div class="flex min-w-0 flex-col justify-center gap-4 bg-white p-6 md:col-span-7 md:p-8">
		<div class="flex items-baseline justify-between gap-4">
			<label for="volume-range" class="text-base text-surface">{question}</label>
			<span class="shrink-0 font-heading text-base text-surface" aria-live="polite">{volume}</span>
		</div>
		<VolumeRange id="volume-range" {labels} bind:value {valueText} {accent} {zones} {activePlan} {holdZoneRow} />
	</div>

	<div class="flex flex-col bg-white p-6 md:col-span-5 md:p-8">
		<p class="m-0 text-sm text-subtle">Your plan</p>
		<p class="type-h3 m-0 mt-2 text-surface" aria-live="polite">{readout}</p>
		{#if detail}
			<p class="m-0 mt-6 flex items-center gap-3 border-t border-hairline pt-6 text-sm text-surface">
				<span class="size-2 shrink-0 {accent === 'primary' ? 'bg-primary' : 'bg-green'}" aria-hidden="true"></span>
				{detail}
			</p>
		{/if}
	</div>
</div>
