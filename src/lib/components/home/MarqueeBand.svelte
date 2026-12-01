<script lang="ts">

	const text = 'Nobody files a ticket to change a button color.';
	// Two identical halves; the track slides by exactly one half so the loop is seamless
	const halves = [0, 1];
</script>

<style>
	@keyframes marquee-slide {
		from {
			transform: translateX(0);
		}
		to {
			transform: translateX(-50%);
		}
	}

	/* Optically centred in the band: few letters descend, so the line read high; 0.08em balances
	   the space above the ascenders and below the baseline. Mono is for code only (redesign). */
	.marquee-text {
		translate: 0 0.08em;
	}
	.marquee-track {
		animation: marquee-slide 17s linear infinite;
		will-change: transform;
	}

	@media (prefers-reduced-motion: reduce) {
		.marquee-track {
			animation: none;
		}
	}
</style>

<section class="relative -mx-6 flex h-[170px] items-center overflow-hidden bg-primary-soft md:h-[220px]" aria-label={text}>
	<div class="marquee-track flex w-max" aria-hidden="true">
		{#each halves as half (half)}
			<p
				class="marquee-text m-0 shrink-0 pr-[0.6em] pb-1 font-heading text-[3rem] leading-none tracking-[-0.03em] whitespace-nowrap text-primary-outline md:text-[5rem]"
			>
				{text}
			</p>
		{/each}
	</div>

</section>
