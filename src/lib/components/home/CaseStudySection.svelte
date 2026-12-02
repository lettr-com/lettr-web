<script lang="ts">
	import Button from '$lib/components/Button.svelte';

	/*
	 * The Zaptime case study (redesign, Dec 2026; Zaptime approved the logo and figures). The heading
	 * leads the card; the summary follows the published post, and the mark is Zaptime's logo in the
	 * illustration dither (32 cells, static/home/art/zaptime-dither.png, drawn at 4x and 5x by
	 * tools/blog-images/home-art.mjs).
	 */
	const href = '/blog/zaptime-cut-deliverability-tickets-to-zero/';
</script>

<section aria-labelledby="case-heading" class="section-y">
	<div class="grid gap-2 md:grid-cols-12">
		<div class="flex flex-col gap-10 bg-white p-6 md:col-span-7 md:p-8">
			<div class="flex flex-col gap-3 md:gap-4">
				<h2 id="case-heading" class="type-h2 m-0 text-surface">Dozens of tickets.<br /> Now zero.</h2>
				<p class="type-lead m-0 max-w-[44ch] text-pretty text-muted-light">
					Clients of Zaptime's customers weren't getting their booking confirmations, and Amazon SES couldn't say why. The
					switch to Lettr took a single day of engineering.
				</p>
			</div>
			<Button {href} size="lg" class="mt-auto self-start">Read the case study</Button>
		</div>

		<a {href} class="group flex min-h-60 items-center justify-center bg-surface md:col-span-5" aria-label="Read the Zaptime case study">
			<img
				src="/home/art/zaptime-dither.png"
				alt=""
				width="32"
				height="32"
				class="size-32 [image-rendering:pixelated] transition-transform duration-300 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 md:size-40"
			/>
		</a>
	</div>
</section>
