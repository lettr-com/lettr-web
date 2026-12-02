<script lang="ts">
	import Art from './Art.svelte';
	import BounceLog from './BounceLog.svelte';
	import DitherSide from './DitherSide.svelte';

	// The dark, full-bleed record band (redesign, Dec 2026): the message log, filtered to the bounce
	// and opened to show what happened and what Lettr did, beside the inbox tray on plum with the
	// site's one dither on its edge. The page's one tall section (128/80).
	const link = { label: 'How sending works', href: '/email-api/' };
</script>

<section id="record" aria-labelledby="record-heading" class="section-y-lg bleed bg-plum">
	<div class="mx-auto flex max-w-page flex-col gap-10 px-6">
		<div class="flex max-w-content flex-col gap-3 md:gap-4">
			<h2 id="record-heading" class="type-h2 m-0 text-white">Sent isn't delivered.<br /> <span class="text-muted-plum">See what happened.</span></h2>
			<p class="type-lead m-0 text-white/70">
				Every message keeps its record: when it was accepted,<br class="max-md:hidden" />
				delivered, opened or bounced, and why.
			</p>
		</div>
		<div class="grid gap-2 md:grid-cols-12">
			<div class="min-w-0 md:col-span-7">
				<BounceLog />
			</div>
			<div class="relative overflow-hidden bg-plum-raised max-md:aspect-[4/3] md:col-span-5">
				<Art name="record" ground="transparent" ratio="1 / 1" mode="scale" class="absolute inset-0 [&_img]:object-contain [&_img]:object-center" />
				<div class="absolute inset-y-0 right-0">
					<DitherSide color="#ec104b" width={30} />
				</div>
			</div>
		</div>
		<a href={link.href} class="w-fit text-sm text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
			{link.label}
		</a>
	</div>
</section>
