<script lang="ts">
	import ShieldCheckIcon from 'phosphor-svelte/lib/ShieldCheckIcon';
	import CheckIcon from 'phosphor-svelte/lib/CheckIcon';

	/*
	 * The data note, left-aligned in a card (redesign, Dec 2026). Wording follows the verified claim:
	 * account data is stored in the EU; delivery runs through a US-based partner, so the note does
	 * not say "EU-hosted" or promise that all data stays under EU jurisdiction.
	 */
	// twelve stars on a ring, the EU flag motif, drawn once
	const stars = Array.from({ length: 12 }, (_, i) => i * 30);
</script>

<div class="flex flex-col gap-6 bg-white p-6 sm:flex-row sm:items-start md:p-8">
	<span class="flex size-14 shrink-0 items-center justify-center bg-primary-soft" aria-hidden="true">
		<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
			{#each stars as angle (angle)}
				<path
					transform="translate(20 20) rotate({angle}) translate(0 -13)"
					d="M0 -3.2L0.95 -0.98L3.3 -0.78L1.5 0.74L2.05 3.05L0 1.8L-2.05 3.05L-1.5 0.74L-3.3 -0.78L-0.95 -0.98Z"
					fill="#ec104b"
				/>
			{/each}
		</svg>
	</span>
	<div class="flex flex-col gap-4">
		<h2 class="type-h5 m-0 text-surface">Account data stored in the EU, on every plan.</h2>
		<p class="m-0 max-w-[560px] text-base leading-[1.6] text-subtle">
			Including the free tier. No enterprise upgrade is needed for where your account data lives.
		</p>
		<ul class="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-sm text-surface">
			<li class="flex items-center gap-2">
				<ShieldCheckIcon size={18} weight="bold" class="text-primary" aria-hidden="true" />
				GDPR compliant by default
			</li>
			<li class="flex items-center gap-2">
				<CheckIcon size={18} weight="bold" class="text-primary" aria-hidden="true" />
				Same on every plan
			</li>
		</ul>
	</div>
</div>
